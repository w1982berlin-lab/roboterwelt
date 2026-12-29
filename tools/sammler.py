"""RoboterWelt News-Sammler

Holt aktuelle Roboter-Meldungen aus öffentlichen RSS-/Atom-Feeds und Google News
(kein API-Key nötig), sucht pro Roboter gezielt Nachrichten, ordnet Meldungen
– wenn möglich – einem Roboter aus data/robots.js zu (damit sie auf der Karte am
richtigen Ort erscheinen) und holt öffentliche Kurzinfos aus Wikipedia.

Schreibt:
  data/news.js   -> window.ROBOT_NEWS = [...]   + window.ROBOT_NEWS_STAND
  data/infos.js  -> window.ROBOT_INFOS = {...}  + window.ROBOT_INFOS_STAND

Start:  python tools/sammler.py            (Wikipedia-Infos werden 7 Tage zwischengespeichert)
        python tools/sammler.py --frisch   (Wikipedia-Infos neu holen)
Nur Python-Standardbibliothek, keine Installation nötig.
"""
import html
import json
import re
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ROBOTS_JS = ROOT / "data" / "robots.js"
NEWS_JS = ROOT / "data" / "news.js"
INFOS_JS = ROOT / "data" / "infos.js"

MAX_ITEMS = 600          # so viele Meldungen behalten
MIN_GENERAL = 100        # davon mindestens so viele allgemeine Meldungen (ohne Roboter-Zuordnung)
MAX_AGE_DAYS = 365       # ältere Meldungen fliegen raus
MAX_PER_ROBOT = 8        # neueste Treffer pro Roboter aus der Roboter-Suche
INFO_CACHE_DAYS = 7      # Wikipedia-Infos so lange wiederverwenden
UA = "RoboterWelt-Sammler/1.0 (privates Lernprojekt)"
# Manche Seiten liefern nur an Browser aus
BROWSER_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"

# Stichwortfilter für Feeds, die nicht nur über Robotik berichten ("Robotaxi" zählt nicht)
# Keine echten Nachrichten (Börsen-/Firmenprofilseiten, Gebrauchtmaschinen-Anzeigen, Produktlisten)
JUNK = re.compile(r"\[Used\]|Stock Price, News, Quote|Funding Rounds & List of Investors|^Introducing \S+$"
                  r"|Company Profile|^\S+( \S+)? - Crunchbase", re.I)
ROBOT_WORDS = re.compile(r"robot(?!axi)|humanoid|cobot|exoskelett|exoskeleton|androide?\b", re.I)


def gnews(query, lang):
    if lang == "de":
        params = {"q": query, "hl": "de", "gl": "DE", "ceid": "DE:de"}
    else:
        params = {"q": query, "hl": "en-US", "gl": "US", "ceid": "US:en"}
    return "https://news.google.com/rss/search?" + urllib.parse.urlencode(params)


# (Anzeigename, URL, Sprache, nach Stichwort filtern?)
FEEDS = [
    ("IEEE Spectrum", "https://spectrum.ieee.org/feeds/topic/robotics.rss", "en", False),
    ("Robohub", "https://robohub.org/feed", "en", False),
    ("New Atlas", "https://newatlas.com/robotics/index.rss", "en", False),
    ("ScienceDaily", "https://www.sciencedaily.com/rss/computers_math/robotics.xml", "en", False),
    ("TechCrunch", "https://techcrunch.com/tag/robotics/feed/", "en", False),
    ("Interesting Engineering", "https://interestingengineering.com/feed", "en", True),
    ("heise Thema Roboter", "https://www.heise.de/thema/Roboter.xml", "de", False),
    ("heise online", "https://www.heise.de/rss/heise-atom.xml", "de", True),
    ("Golem", "https://rss.golem.de/rss.php?feed=ATOM1.0", "de", True),
    # therobotreport.com blockt direkte Abrufe (Cloudflare 403) -> über Google News
    ("The Robot Report", gnews("site:therobotreport.com", "en"), "en", False),
    ("Google News", gnews("humanoider Roboter OR Robotik", "de"), "de", False),
    ("Google News", gnews("humanoid robot", "en"), "en", False),
    ("Google News", gnews("robotics industry OR robot startup", "en"), "en", False),
]

# ----------------------------------------------------------------------------
# Regeln pro Roboter
#   q / q_de : Google-News-Abfrage (englisch / deutsch)
#   strict   : Liste (Muster, Kontext) – Titel muss Muster UND (falls gesetzt) Kontext enthalten
#   fb       : Hersteller-Rückfall (Muster, Kontext) – nur beim "Hauptroboter" eines Herstellers
#   wiki     : Wikipedia-Kandidaten in Reihenfolge (Roboter zuerst, dann Hersteller)
#   kw       : Prüfwörter – Wikipedia-Treffer muss eines davon in Titel/Text enthalten
# Alle Muster ohne Groß-/Kleinschreibung.
# ----------------------------------------------------------------------------
RCTX = r"robot(?!axi)|roboter|humanoid|androi"
BD = [("de", "Boston Dynamics"), ("en", "Boston Dynamics")]
UNITREE = [("de", "Unitree Robotics"), ("en", "Unitree Robotics")]

ROBOT_RULES = {
    "tesla-optimus": dict(
        q='"Tesla Optimus"', q_de="Tesla Optimus Roboter",
        strict=[(r"^(?!.*(Robosen|Optimus Prime|Transformers)).*\bOptimus\b", r"Tesla|Musk|humanoid|robot|roboter")],
        fb=(r"\bTesla\b", RCTX),
        wiki=[("de", "Tesla Bot"), ("en", "Optimus (robot)"), ("de", "Tesla, Inc."), ("en", "Tesla, Inc.")],
        kw=["Optimus", "Tesla"]),
    "figure-03": dict(
        q='"Figure AI" humanoid', q_de='"Figure AI" Roboter',
        strict=[(r"Figure AI|\bFigure 0[1-3]\b|\bFigure's (humanoid|robot)", None)],
        wiki=[("de", "Figure AI"), ("en", "Figure AI")], kw=["Figure"]),
    "boston-dynamics-atlas": dict(
        q='"Boston Dynamics" Atlas', q_de='"Boston Dynamics" Atlas Roboter',
        strict=[(r"\bAtlas\b", r"Boston Dynamics|Hyundai|humanoid|robot|roboter")],
        fb=(r"Boston Dynamics", None),
        wiki=[("de", "Atlas (Roboter)"), ("en", "Atlas (robot)")] + BD, kw=["Atlas", "Boston Dynamics"]),
    "agility-digit": dict(
        q='"Agility Robotics" Digit', q_de='"Agility Robotics"',
        strict=[(r"Agility Robotics", None), (r"\bDigit\b", r"Agility|humanoid|robot|roboter")],
        wiki=[("en", "Digit (robot)"), ("de", "Agility Robotics"), ("en", "Agility Robotics")],
        kw=["Digit", "Agility"]),
    "1x-neo": dict(
        q='"1X" NEO humanoid', q_de='"1X" NEO Roboter',
        strict=[(r"\b1X\b", r"\bNEO\b|humanoid|robot|roboter|Technologies"),
                (r"\bNEO\b", r"\b1X\b|humanoid|roboter|home robot|household robot")],
        wiki=[("de", "1X Technologies"), ("en", "1X Technologies")], kw=["1X"]),
    "apptronik-apollo": dict(
        q='"Apptronik"', q_de='"Apptronik" Roboter',
        strict=[(r"Apptronik", None)],
        wiki=[("de", "Apptronik"), ("en", "Apptronik")], kw=["Apptronik"]),
    "unitree-g1": dict(
        q='"Unitree G1"', q_de='"Unitree G1"',
        strict=[(r"\bG1\b", r"Unitree")], fb=(r"Unitree", None),
        wiki=UNITREE, kw=["Unitree"]),
    "unitree-h2": dict(
        q='"Unitree H2"', strict=[(r"\bH2(-X)?\b", r"Unitree")], wiki=UNITREE, kw=["Unitree"]),
    "unitree-h1": dict(
        q='"Unitree H1"', strict=[(r"\bH1(-2)?\b(?!\s*(20\d\d|shipments|results|revenue|sales))", r"Unitree")], wiki=UNITREE, kw=["Unitree"]),
    "unitree-r1": dict(
        q='"Unitree R1"', strict=[(r"\bR1\b", r"Unitree")], wiki=UNITREE, kw=["Unitree"]),
    "ubtech-walker-s": dict(
        q='"UBTech" Walker humanoid', q_de="UBTech Walker Roboter",
        strict=[(r"UBTech|优必选", None), (r"\bWalker S\d?\b", None)],
        wiki=[("de", "UBTech"), ("de", "UBTech Robotics"), ("en", "UBTech Robotics"), ("en", "UBTECH Robotics"),
              ("en", "Ubtech Robotics")],
        kw=["UBTech", "Walker"]),
    "fourier-gr3": dict(
        q='"Fourier" humanoid robot', q_de="Fourier humanoider Roboter",
        strict=[(r"\bFourier\b", r"robot|roboter|humanoid|\bGR-?\d"), (r"\bGR-?3\b", r"humanoid|robot|roboter")],
        wiki=[("de", "Fourier Intelligence"), ("en", "Fourier (company)"), ("en", "Fourier Intelligence")],
        kw=["Fourier"]),
    "agibot-a-serie": dict(
        q='"AgiBot"', q_de='"AgiBot" Roboter',
        strict=[(r"AgiBot|Zhiyuan Robot|智元", None)],
        wiki=[("de", "AgiBot"), ("en", "AgiBot")], kw=["AgiBot", "Zhiyuan"]),
    "xpeng-iron": dict(
        q='"XPeng" IRON humanoid robot', q_de="XPeng IRON Roboter",
        strict=[(r"\bIRON\b", r"XPeng|小鹏")], fb=(r"XPeng|小鹏", RCTX),
        wiki=[("de", "XPeng"), ("de", "Xpeng"), ("en", "XPeng")], kw=["XPeng", "Xpeng"]),
    "sanctuary-phoenix": dict(
        q='"Sanctuary AI"', q_de='"Sanctuary AI" Roboter',
        strict=[(r"Sanctuary AI|Sanctuary's", None)],
        wiki=[("de", "Sanctuary AI"), ("en", "Sanctuary AI")], kw=["Sanctuary"]),
    "engineered-arts-ameca": dict(
        q='"Ameca" robot OR "Engineered Arts"', q_de="Ameca Roboter",
        strict=[(r"\bAmeca\b|Engineered Arts", None)],
        wiki=[("de", "Ameca (Roboter)"), ("en", "Ameca (robot)"), ("de", "Engineered Arts"), ("en", "Engineered Arts")],
        kw=["Ameca", "Engineered Arts"]),
    "galbot-g1": dict(
        q='"Galbot"', q_de='"Galbot" Roboter',
        strict=[(r"Galbot|银河通用", None)],
        wiki=[("de", "Galbot"), ("en", "Galbot")], kw=["Galbot"]),
    "kepler-k2": dict(
        q='"Kepler" humanoid robot', q_de="Kepler humanoider Roboter",
        strict=[(r"\bKepler\b", r"humanoid|robot|roboter|\bK2\b|Forerunner")],
        wiki=[("en", "Kepler Robotics"), ("en", "Kepler Exploration Robot")], kw=["Kepler"]),
    "neura-4ne1": dict(
        q='"NEURA Robotics"', q_de='"Neura Robotics"',
        strict=[(r"\bNEURA\b|\b4NE-?1\b", None)],
        wiki=[("de", "Neura Robotics"), ("en", "Neura Robotics")], kw=["Neura", "4NE1"]),
    "mentee-menteebot": dict(
        q='"Mentee Robotics" OR "MenteeBot"',
        strict=[(r"\bMentee", None)],
        wiki=[("de", "Mentee Robotics"), ("en", "Mentee Robotics"), ("de", "Mobileye"), ("en", "Mobileye")],
        kw=["Mentee", "Mobileye"]),
    "booster-t2": dict(
        q='"Booster Robotics"', q_de='"Booster Robotics" Roboter',
        strict=[(r"\bBooster T\d\b", None), (r"^(?!.*\bK1\b).*Booster Robotics", None)],
        wiki=[("de", "Booster Robotics"), ("en", "Booster Robotics")], kw=["Booster"]),
    "engineai-t800": dict(
        q='"EngineAI" robot', q_de='"EngineAI" Roboter',
        strict=[(r"\bEngine ?AI\b", r"EngineAI|robot|roboter|humanoid|\bT800\b"),
                (r"\bT800\b", r"humanoid|robot|roboter")],
        wiki=[("de", "EngineAI"), ("en", "EngineAI")], kw=["EngineAI", "Engine AI"]),
    "xiaomi-cyberone": dict(
        q='"Xiaomi" CyberOne OR "Xiaomi humanoid"', q_de="Xiaomi humanoider Roboter",
        strict=[(r"CyberOne", None), (r"Xiaomi", r"humanoid")],
        wiki=[("de", "CyberOne"), ("en", "CyberOne"), ("en", "Xiaomi CyberOne"), ("de", "Xiaomi"), ("en", "Xiaomi")],
        kw=["CyberOne", "Xiaomi"]),
    "boston-dynamics-spot": dict(
        q='"Boston Dynamics" Spot robot', q_de='"Boston Dynamics" Spot Roboterhund',
        strict=[(r"\bSpot\b", r"Boston Dynamics|robot ?dog|roboterhund|quadruped|vierbeiner")],
        wiki=[("de", "Spot (Roboter)"), ("en", "Spot (robot)")] + BD, kw=["Spot", "Boston Dynamics"]),
    "unitree-b2": dict(
        q='"Unitree B2"', strict=[(r"\bB2(-W)?\b", r"Unitree")], wiki=UNITREE, kw=["Unitree"]),
    "unitree-go2": dict(
        q='"Unitree Go2"', q_de='"Unitree Go2" Roboterhund',
        strict=[(r"\bGo2(-W)?\b", r"Unitree|robot|roboter|dog|hund")], wiki=UNITREE, kw=["Unitree"]),
    "anybotics-anymal": dict(
        q='"ANYbotics" OR "ANYmal"', q_de='"ANYbotics" OR "ANYmal"',
        strict=[(r"ANYbotics|ANYmal", None)],
        wiki=[("en", "ANYmal"), ("de", "ANYbotics"), ("en", "ANYbotics")], kw=["ANYmal", "ANYbotics"]),
    "boston-dynamics-stretch": dict(
        q='"Boston Dynamics" Stretch robot', q_de='"Boston Dynamics" Stretch',
        strict=[(r"\bStretch\b", r"Boston Dynamics"), (r"\bStretch robot", None)],
        wiki=[("en", "Stretch (robot)")] + BD, kw=["Stretch", "Boston Dynamics"]),
    "universal-robots-gen7": dict(
        q='"Universal Robots" cobot', q_de='"Universal Robots" Cobot',
        strict=[(r"Universal Robots", None)],
        wiki=[("de", "Universal Robots"), ("en", "Universal Robots")], kw=["Universal Robots"]),
    "fanuc-crx": dict(
        q='"FANUC" robot', q_de='"FANUC" Roboter',
        strict=[(r"\bFANUC\b", None)],
        wiki=[("de", "Fanuc"), ("en", "FANUC")], kw=["Fanuc"]),
    "kuka-lbr-iisy": dict(
        q='"KUKA" robot', q_de='"KUKA" Roboter',
        strict=[(r"\bKUKA\b", None)],
        wiki=[("de", "Kuka AG"), ("de", "KUKA AG"), ("en", "KUKA")], kw=["Kuka"]),
    "roborock-saros-z70": dict(
        q='"Roborock" Saros', q_de='"Roborock" Saugroboter',
        strict=[(r"Roborock", None)],
        wiki=[("de", "Roborock"), ("en", "Roborock")], kw=["Roborock"]),
    "intuitive-da-vinci-5": dict(
        q='"da Vinci" surgical robot OR "Intuitive Surgical"', q_de='"Da Vinci" OP-Roboter',
        strict=[(r"Intuitive Surgical", None),
                (r"\bda[ -]Vinci\b", r"surg|chirurg|operation|\bOP\b|robot|roboter|Intuitive")],
        wiki=[("de", "Da-Vinci-Operationssystem"), ("en", "Da Vinci Surgical System"),
              ("de", "Intuitive Surgical"), ("en", "Intuitive Surgical")],
        kw=["Vinci", "Intuitive"]),
    "booster-k1": dict(
        q='"Booster K1" robot', strict=[(r"\bBooster K1\b", None), (r"\bK1\b", r"Booster")],
        wiki=[("de", "Booster Robotics"), ("en", "Booster Robotics")], kw=["Booster"]),
    "robosen-optimus-prime": dict(
        q='"Robosen" robot', strict=[(r"Robosen", None), (r"Optimus Prime", r"robot|roboter|transform")],
        wiki=[("en", "Robosen"), ("en", "Robosen Robotics")], kw=["Robosen"]),
    "honor-lightning": dict(
        q='"Honor" humanoid robot', q_de='Honor humanoider Roboter',
        strict=[(r"\bHonor\b", r"humanoid|robot|roboter|marathon|Lightning|Blitz")],
        wiki=[("en", "Honor (brand)"), ("de", "Honor (Marke)")], kw=["Honor"]),
    "robotis-turtlebot3": dict(
        q='"TurtleBot3" OR "TurtleBot 3"', strict=[(r"TurtleBot", None)],
        wiki=[("en", "TurtleBot"), ("de", "TurtleBot")], kw=["TurtleBot"]),
    "sony-aibo": dict(
        q='"Sony aibo" robot dog', q_de='Sony aibo Roboterhund',
        strict=[(r"\baibo\b", None)],
        wiki=[("de", "Aibo"), ("en", "AIBO")], kw=["aibo", "AIBO"]),
    # ---- Geschichte: Roboter seit 2000 ----
    "honda-asimo": dict(
        q='Honda ASIMO robot', strict=[('\\bASIMO\\b', 'Honda|robot|Roboter')],
        wiki=[('de', 'ASIMO'), ('en', 'ASIMO')], kw=['ASIMO']),
    "sony-qrio": dict(
        q='Sony QRIO robot', strict=[('\\bQRIO\\b', 'Sony|robot|Roboter')],
        wiki=[('de', 'QRIO'), ('en', 'QRIO')], kw=['QRIO']),
    "aist-hrp": dict(
        q='AIST "HRP-5P" OR "HRP-4C" robot', strict=[('\\bHRP-\\d', None)],
        wiki=[('en', 'Humanoid Robotics Project'), ('en', 'HRP-4C')], kw=['HRP', 'Humanoid Robotics Project']),
    "kaist-hubo": dict(
        q='KAIST HUBO robot', strict=[('\\bHUBO\\b', 'KAIST|robot|Roboter|DARPA')],
        wiki=[('de', 'HUBO'), ('en', 'HUBO')], kw=['HUBO']),
    "toyota-partner-robot": dict(
        q='"Toyota Partner Robot"', strict=[('Toyota.*Partner Robot|Partner Robot.*Toyota', None)],
        wiki=[('en', 'Toyota Partner Robot'), ('en', 'Toyota Partner Robots')], kw=['Partner Robot']),
    "toyota-t-hr3": dict(
        q='Toyota "T-HR3"', strict=[('T-HR3', None)],
        wiki=[('en', 'T-HR3')], kw=['T-HR3']),
    "nasa-robonaut-2": dict(
        q='NASA Robonaut', strict=[('\\bRobonaut', None)],
        wiki=[('de', 'Robonaut'), ('en', 'Robonaut')], kw=['Robonaut']),
    "nasa-valkyrie": dict(
        q='NASA Valkyrie humanoid robot', strict=[('\\bValkyrie\\b', 'NASA|humanoid')],
        wiki=[('en', 'Valkyrie (robot)')], kw=['Valkyrie']),
    "aldebaran-nao": dict(
        q='Aldebaran NAO robot', strict=[('\\bNAO\\b', 'robot|Roboter|Aldebaran|RoboCup'), ('\\bAldebaran\\b', 'robot|Roboter')],
        wiki=[('de', 'Nao (Roboter)'), ('en', 'Nao (robot)')], kw=['Nao']),
    "hanson-sophia": dict(
        q='"Hanson Robotics" Sophia', strict=[('\\bSophia\\b', 'robot|Roboter|Hanson'), ('Hanson Robotics', None)],
        wiki=[('de', 'Sophia (Roboter)'), ('en', 'Sophia (robot)')], kw=['Sophia']),
    "iit-icub": dict(
        q='iCub robot IIT', strict=[('\\biCub\\b|\\bironCub\\b', None)],
        wiki=[('de', 'ICub'), ('en', 'ICub')], kw=['iCub']),
    "schaft-s-one": dict(
        q='SCHAFT robot DARPA Google', strict=[('\\bSCHAFT\\b', 'robot|Roboter|Google|SoftBank|DARPA')],
        wiki=[('en', 'Schaft (company)'), ('en', 'SCHAFT Inc.')], kw=['Schaft']),
    "boston-dynamics-petman": dict(
        q='"Boston Dynamics" PETMAN', strict=[('\\bPETMAN\\b', None)],
        wiki=[('en', 'PETMAN')], kw=['PETMAN']),
    "agility-cassie": dict(
        q='"Agility Robotics" Cassie robot', strict=[('\\bCassie\\b', 'robot|Roboter|Agility|biped')],
        wiki=[('en', 'Cassie (robot)')], kw=['Cassie']),
    "kondo-khr": dict(
        q='Kondo "KHR-3HV"', strict=[('\\bKHR-\\d|Kondo Kagaku', None)],
        wiki=[], kw=['Kondo', 'KHR']),
    "robotis-darwin-op": dict(
        q='ROBOTIS "OP3" OR "DARwIn-OP" robot', strict=[('DARwIn-OP|Robotis OP\\d', None)],
        wiki=[('en', 'DARwIn-OP')], kw=['DARwIn-OP']),
    "boston-dynamics-bigdog": dict(
        q='"Boston Dynamics" BigDog', strict=[('\\bBig ?Dog\\b', 'Boston Dynamics|robot|Roboter')],
        wiki=[('de', 'BigDog'), ('en', 'BigDog')], kw=['BigDog']),
    "mit-mini-cheetah": dict(
        q='MIT "Mini Cheetah" robot', strict=[('Mini[- ]Cheetah', None), ('\\bCheetah\\b', 'MIT.*robot|robot.*MIT')],
        wiki=[('en', 'Cheetah (robot)'), ('en', 'MIT Cheetah')], kw=['Cheetah']),
    "unitree-a1": dict(
        q='Unitree A1 robot dog', strict=[('Unitree.*\\bA1\\b', None)],
        wiki=[], kw=['Unitree A1']),
    "ghost-robotics-vision-60": dict(
        q='"Ghost Robotics" Vision 60', strict=[('Ghost Robotics|Vision 60', None)],
        wiki=[('en', 'Ghost Robotics')], kw=['Ghost Robotics']),
    "xiaomi-cyberdog": dict(
        q='Xiaomi CyberDog', strict=[('\\bCyber ?Dog\\b', None)],
        wiki=[], kw=['CyberDog']),
    "rethink-baxter": dict(
        q='"Rethink Robotics" Baxter', strict=[('\\bBaxter\\b', 'Rethink|cobot|robot|Roboter')],
        wiki=[('en', 'Baxter (robot)'), ('en', 'Rethink Robotics'), ('de', 'Rethink Robotics')], kw=['Baxter', 'Rethink']),
    "rethink-sawyer": dict(
        q='"Rethink Robotics" Sawyer', strict=[('\\bSawyer\\b', 'Rethink|cobot|Roboter'), ('Rethink Robotics', None)],
        wiki=[('de', 'Rethink Robotics'), ('en', 'Rethink Robotics')], kw=['Rethink']),
    "kuka-lbr-iiwa": dict(
        q='KUKA "LBR iiwa"', strict=[('\\biiwa\\b', None)],
        wiki=[('de', 'KUKA'), ('en', 'KUKA')], kw=['KUKA']),
    "abb-yumi": dict(
        q='ABB YuMi robot', strict=[('\\bYuMi\\b', 'ABB|robot|Roboter|cobot')],
        wiki=[('de', 'YuMi'), ('en', 'ABB YuMi')], kw=['YuMi']),
    "amazon-kiva": dict(
        q='Amazon Proteus warehouse robot', strict=[('\\bProteus\\b', 'Amazon'), ('Kiva Systems', None), ('Amazon Robotics', None)],
        wiki=[('en', 'Amazon Robotics'), ('de', 'Amazon Robotics')], kw=['Amazon Robotics']),
    "boston-dynamics-handle": dict(
        q='"Boston Dynamics" Handle robot', strict=[(r"Boston Dynamics.{0,3} Handle\b(?! with)|\bHandle robot\b", None)],
        wiki=[('en', 'Handle (robot)')], kw=['Handle']),
    "irobot-packbot": dict(
        q='PackBot robot', strict=[('\\bPackBot', None)],
        wiki=[('de', 'PackBot'), ('en', 'PackBot')], kw=['PackBot']),
    "irobot-roomba": dict(
        q='iRobot Roomba', strict=[('\\bRoomba\\b|\\biRobot\\b', None)],
        wiki=[('de', 'Roomba'), ('en', 'Roomba')], kw=['Roomba']),
    "willow-garage-pr2": dict(
        q='"Willow Garage" PR2 robot', strict=[('Willow Garage|\\bPR2\\b.*robot|robot.*\\bPR2\\b', None)],
        wiki=[('en', 'Willow Garage'), ('de', 'Willow Garage')], kw=['Willow Garage']),
    "starship-delivery": dict(
        q='"Starship Technologies" delivery robot', strict=[('Starship Technologies', None), ('\\bStarship\\b', 'delivery robot|Lieferroboter|sidewalk')],
        wiki=[('de', 'Starship Technologies'), ('en', 'Starship Technologies')], kw=['Starship Technologies']),
    "lego-mindstorms": dict(
        q='LEGO Mindstorms', strict=[('\\bMindstorms\\b', None)],
        wiki=[('de', 'Lego Mindstorms'), ('en', 'Lego Mindstorms')], kw=['Mindstorms']),
    "anki-cozmo": dict(
        q='Anki Cozmo robot', strict=[('\\bCozmo\\b', 'Anki|robot|Roboter|Digital Dream Labs')],
        wiki=[('en', 'Cozmo'), ('en', 'Anki (American company)')], kw=['Cozmo', 'Anki']),
    "jibo": dict(
        q='Jibo social robot', strict=[('\\bJibo\\b', None)],
        wiki=[('en', 'Jibo')], kw=['Jibo']),
    "omron-forpheus": dict(
        q='Omron FORPHEUS table tennis robot', strict=[('\\bFORPHEUS\\b', None)],
        wiki=[('en', 'FORPHEUS'), ('de', 'Omron'), ('en', 'Omron')], kw=['Forpheus', 'Omron']),
    "suidobashi-kuratas": dict(
        q='Suidobashi Kuratas robot', strict=[('\\bKuratas\\b|Suidobashi Heavy', None)],
        wiki=[('en', 'Kuratas')], kw=['Kuratas']),
    "megabots-eagle-prime": dict(
        q='MegaBots "Eagle Prime"', strict=[('\\bMegaBots\\b', 'robot|Roboter|Eagle|Kuratas'), ('Eagle Prime', None)],
        wiki=[('en', 'MegaBots')], kw=['MegaBots']),
    "battlebots-tombstone": dict(
        q='BattleBots Tombstone robot', strict=[('\\bTombstone\\b', 'BattleBots|combat robot')],
        wiki=[('en', 'BattleBots')], kw=['BattleBots']),
    "paro": dict(
        q='PARO therapeutic robot seal', strict=[('\\bPARO\\b', 'seal|Robbe|robot|therap')],
        wiki=[('en', 'Paro (robot)'), ('de', 'Paro (Roboter)')], kw=['Paro']),
    "cyberdyne-hal": dict(
        q='Cyberdyne HAL exoskeleton', strict=[('\\bCyberdyne\\b', 'HAL|exo|Exo|robot|Robot'), ('\\bHAL\\b', 'exoskelet')],
        wiki=[('en', 'Hybrid Assistive Limb'), ('en', 'Cyberdyne Inc.')], kw=['Hybrid Assistive Limb', 'Cyberdyne']),
    "ekso-bionics-ekso": dict(
        q='"Ekso Bionics"', strict=[('\\bEkso(NR| Bionics)?\\b', None)],
        wiki=[('en', 'Ekso Bionics')], kw=['Ekso']),
    "hocoma-lokomat": dict(
        q='Hocoma Lokomat', strict=[('\\bLokomat\\b|\\bHocoma\\b', None)],
        wiki=[('de', 'Lokomat'), ('en', 'Hocoma'), ('de', 'Hocoma')], kw=['Lokomat', 'Hocoma']),
    "diligent-moxi": dict(
        q='"Diligent Robotics" Moxi', strict=[('Diligent Robotics', None), ('\\bMoxi\\b', 'hospital|robot|nurse')],
        wiki=[('en', 'Diligent Robotics')], kw=['Diligent']),
}


def load_robots():
    """Liest id, name, hersteller, stadt, land, lat, lon aus data/robots.js (ohne JS-Engine)."""
    if not ROBOTS_JS.exists():
        return []
    text = ROBOTS_JS.read_text(encoding="utf-8")
    start = text.find("window.ROBOTS")
    end = text.find("window.ROBOT_EVENTS")
    block = text[start:end if end > start else None]
    chunks = re.split(r'\bid\s*:\s*"', block)[1:]
    robots = []
    for ch in chunks:
        def s(key):
            m = re.search(r'\b' + key + r'\s*:\s*"([^"]*)"', ch)
            return m.group(1) if m else None

        def n(key):
            m = re.search(r'\b' + key + r'\s*:\s*(-?\d+(?:\.\d+)?)', ch)
            return float(m.group(1)) if m else None

        rid = ch.split('"', 1)[0]
        robots.append({"id": rid, "name": s("name"), "hersteller": s("hersteller"),
                       "stadt": s("stadt"), "land": s("land"), "lat": n("lat"), "lon": n("lon")})
    return robots


GENERIC = {"robot", "robotics", "the", "and", "neo", "one", "pro", "max", "mini", "plus", "series", "gen",
           "serie", "neue", "new"}


def short_hersteller(r):
    h = r.get("hersteller") or ""
    return re.split(r"\s*[(/]", h)[0].strip()


def auto_rule(r):
    """Regel für Roboter ohne Eintrag in ROBOT_RULES (z.B. neu in robots.js ergänzt)."""
    herst = short_hersteller(r)
    model = re.split(r"[ (/,]", r.get("name") or "")[0]
    if model.lower() in GENERIC or len(model) < 2:
        model = ""
    q = f'"{herst}" {model} robot'.strip() if herst else f'"{model}" robot'
    if model:
        first = herst.split()[0] if herst else ""
        strict = [(r"\b" + re.escape(model) + r"\b", re.escape(first) if len(first) >= 3 else RCTX)]
    else:
        strict = [(re.escape(herst), RCTX)]
    return dict(q=q, strict=strict, wiki=[("de", herst), ("en", herst)] if herst else [],
                kw=[w for w in (model, herst) if w])


def compile_rules(robots):
    """Pro Roboter: kompilierte Regeln (in Reihenfolge von robots.js)."""
    out = []
    for r in robots:
        rule = dict(ROBOT_RULES.get(r["id"]) or auto_rule(r))
        rule["strict_c"] = [(re.compile(p, re.I), re.compile(c, re.I) if c else None) for p, c in rule["strict"]]
        fb = rule.get("fb")
        rule["fb_c"] = (re.compile(fb[0], re.I), re.compile(fb[1], re.I) if fb[1] else None) if fb else None
        out.append((r, rule))
    return out


def hit(pairs, title):
    return any(p.search(title) and (c is None or c.search(title)) for p, c in pairs)


def match_robot(title, rules):
    """Erst modellgenaue Regeln, dann Hersteller-Rückfall auf den Hauptroboter."""
    for r, rule in rules:
        if hit(rule["strict_c"], title):
            return r
    for r, rule in rules:
        if rule["fb_c"] and hit([rule["fb_c"]], title):
            return r
    return None


def set_robot(it, r):
    it["robotId"] = r["id"]
    if r.get("lat") is not None:
        it["lat"], it["lon"] = r["lat"], r["lon"]
        it["ort"] = ", ".join(x for x in (r.get("stadt"), r.get("land")) if x)


def clear_robot(it):
    for k in ("robotId", "lat", "lon", "ort"):
        it.pop(k, None)


# ----------------------------------------------------------------------------
# Abrufen und Feeds lesen (RSS 2.0 und Atom)
# ----------------------------------------------------------------------------
def fetch(url, ua=UA, timeout=15):
    req = urllib.request.Request(url, headers={"User-Agent": ua, "Accept": "*/*"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def local(tag):
    return tag.rsplit("}", 1)[-1] if isinstance(tag, str) else ""


def child(el, name):
    for c in el:
        if local(c.tag) == name:
            return c
    return None


def child_text(el, *names):
    for name in names:
        c = child(el, name)
        if c is not None and (c.text or "").strip():
            return c.text.strip()
    return None


def parse_date(s):
    if not s:
        return None
    s = s.strip()
    try:
        return parsedate_to_datetime(s)
    except (TypeError, ValueError, IndexError):
        pass
    try:
        dt = datetime.fromisoformat(s.replace("Z", "+00:00"))
        return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)
    except ValueError:
        return None


def clean_title(t):
    t = html.unescape(html.unescape(t or ""))
    t = re.sub(r"<[^>]+>", "", t)
    return re.sub(r"\s+", " ", t).strip()


def parse_feed(raw, feed_name, lang, default_quelle=None):
    """Liefert Meldungen aus RSS- oder Atom-XML."""
    root = ET.fromstring(raw)
    entries = [e for e in root.iter() if local(e.tag) in ("item", "entry")]
    items = []
    for e in entries:
        title = clean_title(child_text(e, "title"))
        link = ""
        if local(e.tag) == "entry":  # Atom
            for c in e:
                if local(c.tag) == "link" and c.get("rel", "alternate") == "alternate" and c.get("href"):
                    link = c.get("href").strip()
                    break
        else:
            link = (child_text(e, "link") or "").strip()
        dt = parse_date(child_text(e, "pubDate", "published", "updated", "date"))
        src = child(e, "source")
        quelle = (src.text or "").strip() if src is not None and src.text else ""
        quelle = quelle or default_quelle or feed_name
        # Google News hängt " - Quelle" an den Titel
        if title.endswith(" - " + quelle):
            title = title[: -len(" - " + quelle)].strip()
        if not title or not link.startswith(("http://", "https://")) or JUNK.search(title) or len(title) < 20:
            continue
        items.append({"titel": title, "link": link, "quelle": quelle,
                      "datum": (dt or datetime.now(timezone.utc)).astimezone(timezone.utc).strftime("%Y-%m-%d"),
                      "sprache": lang, "feed": feed_name})
    return items


def load_feed(spec):
    name, url, lang, filt = spec
    raw = None
    try:
        raw = fetch(url)
    except Exception as e:
        if getattr(e, "code", None) == 403:   # manche Server mögen nur Browser
            raw = fetch(url, ua=BROWSER_UA)
        else:
            raise
    items = parse_feed(raw, name, lang, default_quelle=name)
    total = len(items)
    if filt:
        items = [it for it in items if ROBOT_WORDS.search(it["titel"])]
    return items, total


# ----------------------------------------------------------------------------
# Wikipedia
# ----------------------------------------------------------------------------
def wiki_api(lang, params):
    """Wikipedia-API; bei "zu viele Anfragen" (429) kurz warten und erneut versuchen."""
    p = {"format": "json", "formatversion": "2"}
    p.update(params)
    url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode(p)
    for attempt in range(4):
        try:
            return json.loads(fetch(url))
        except Exception as e:
            if getattr(e, "code", None) == 429 and attempt < 3:
                time.sleep(2 + 3 * attempt)
                continue
            raise


def wiki_pages(lang, titles):
    """Holt Kurzfassung, Bild, URL für viele Titel (20 pro Anfrage). -> {angefragter Titel: Seite}"""
    result = {}
    titles = list(dict.fromkeys(titles))
    for i in range(0, len(titles), 20):
        chunk = titles[i:i + 20]
        j = wiki_api(lang, {
            "action": "query", "redirects": "1", "titles": "|".join(chunk),
            "prop": "extracts|pageimages|pageprops|info", "inprop": "url",
            "exintro": "1", "explaintext": "1", "exsentences": "3", "exlimit": "20",
            "piprop": "thumbnail", "pithumbsize": "400", "pilimit": "20", "ppprop": "disambiguation"})
        q = j.get("query", {})
        alias = {}
        for lst in ("normalized", "redirects"):
            for x in q.get(lst) or []:
                alias[x["from"]] = x["to"]
        pages = {p["title"]: p for p in q.get("pages", [])}
        for t in chunk:
            final = t
            for _ in range(3):
                final = alias.get(final, final)
            p = pages.get(final)
            if p and not p.get("missing") and not p.get("invalid"):
                result[t] = p
        time.sleep(0.5)
    return result


def clean_extract(text):
    text = re.sub(r"\s*\[[^\]]*\]", "", text or "")                       # Lautschrift [ˈ...]
    text = re.sub(r"\s*\([^()]*[\u0590-\u06ff\u0400-\u04ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af][^()]*\)", "", text)  # (chinesisch/japanisch ...)
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) > 700:
        cut = text[:700].rsplit(". ", 1)[0]
        text = cut + "." if len(cut) > 200 else text[:700].rstrip() + " …"
    return text


WIKI_ROBOT_WORDS = re.compile(r"robot|roboter|humanoid|automatisier|automation|cobot|chirurg|surgical", re.I)


def page_ok(page, kws, need_robot_words):
    if not page or "disambiguation" in (page.get("pageprops") or {}):
        return False
    extract = page.get("extract") or ""
    if len(extract) < 40:
        return False
    hay_title = page.get("title", "").lower()
    if not any(k.lower() in hay_title for k in kws):
        # Titel passt nicht -> nur akzeptieren, wenn ein Prüfwort am Anfang des Textes steht
        if not any(k.lower() in extract[:200].lower() for k in kws):
            return False
    if need_robot_words and not WIKI_ROBOT_WORDS.search(extract):
        return False
    return True


def wiki_entry(page, lang):
    thumb = (page.get("thumbnail") or {}).get("source")
    return {"titel": page["title"], "text": clean_extract(page.get("extract")),
            "url": page.get("fullurl") or f"https://{lang}.wikipedia.org/wiki/" + urllib.parse.quote(
                page["title"].replace(" ", "_")),
            "sprache": lang, "bild": thumb or None}


def load_info_cache():
    if not INFOS_JS.exists():
        return {}
    text = INFOS_JS.read_text(encoding="utf-8")
    m_stand = re.search(r'ROBOT_INFOS_STAND\s*=\s*"([^"]+)"', text)
    m = re.search(r"window\.ROBOT_INFOS\s*=\s*(\{.*?\})\s*;\s*\n", text, re.S)
    if not m or not m_stand:
        return {}
    try:
        stand = datetime.strptime(m_stand.group(1), "%Y-%m-%d %H:%M")
        if datetime.now() - stand > timedelta(days=INFO_CACHE_DAYS):
            return {}
        return json.loads(m.group(1))
    except (ValueError, json.JSONDecodeError):
        return {}


def collect_wiki(rules, fresh):
    """-> (ergebnisse, geprueft) – geprueft = Roboter, für die sicher keine passende Seite existiert."""
    cache = {} if fresh else load_info_cache()
    out, todo, checked = {}, [], set()
    for r, rule in rules:
        c = cache.get(r["id"]) or {}
        if c.get("wiki"):
            out[r["id"]] = c["wiki"]
        elif c.get("wikiGeprueft"):     # schon vollständig gesucht, nichts Passendes gefunden
            out[r["id"]] = None
            checked.add(r["id"])
        else:
            todo.append((r, rule))
    if not todo:
        print(f"  ✓ Wikipedia: alle {len(out)} Einträge aus dem Zwischenspeicher (jünger als {INFO_CACHE_DAYS} Tage)")
        return out, checked
    if out:
        print(f"  · Wikipedia: {len(out)} aus dem Zwischenspeicher, {len(todo)} werden neu gesucht")

    # 1) Vorgegebene Kandidaten gesammelt abfragen (wenige Anfragen für alle Roboter)
    by_lang = {"de": [], "en": []}
    for r, rule in todo:
        for lang, t in rule.get("wiki", []):
            by_lang.setdefault(lang, []).append(t)
    pages, batch_error = {}, False
    for lang, titles in by_lang.items():
        if not titles:
            continue
        try:
            for t, p in wiki_pages(lang, titles).items():
                pages[(lang, t)] = p
        except Exception as e:
            batch_error = True
            print(f"  ✗ Wikipedia ({lang}): {e}")

    missing = []
    for r, rule in todo:
        kws = rule.get("kw") or [short_hersteller(r)]
        found = None
        for lang, t in rule.get("wiki", []):
            p = pages.get((lang, t))
            if page_ok(p, kws, need_robot_words=False):
                found = wiki_entry(p, lang)
                break
        if found:
            out[r["id"]] = found
        elif r["id"] in ROBOT_RULES:
            # Vorgegebene Kandidaten geprüft, keine passende Seite (z.B. Start-up ohne Wikipedia-Artikel)
            out[r["id"]] = None
            if not batch_error:
                checked.add(r["id"])
        else:
            missing.append((r, rule))

    # 2) Rückfall für neue Roboter ohne vorgegebene Kandidaten: Volltextsuche nach dem Hersteller
    #    (erst DE, dann EN) – nur eindeutige Treffer
    for r, rule in missing:
        herst = short_hersteller(r)
        kws = rule.get("kw") or [herst]
        found, error = None, batch_error
        for lang, query in (("de", f"{herst} Roboter"), ("en", f"{herst} robotics")):
            try:
                j = wiki_api(lang, {"action": "query", "list": "search", "srsearch": query, "srlimit": "5"})
                cands = [x["title"] for x in j.get("query", {}).get("search", [])
                         if any(k.lower() in x["title"].lower() for k in kws)]
                time.sleep(1)
                if not cands:
                    continue
                got = wiki_pages(lang, cands[:3])
                for t in cands[:3]:
                    if page_ok(got.get(t), kws, need_robot_words=True):
                        found = wiki_entry(got[t], lang)
                        break
            except Exception as e:
                error = True
                print(f"  ✗ Wikipedia-Suche {lang} '{query}': {e}")
            if found:
                break
        out[r["id"]] = found
        if not found and not error:
            checked.add(r["id"])
    n_ok = sum(1 for r, _ in rules if out.get(r["id"]))
    print(f"  ✓ Wikipedia: {n_ok} von {len(rules)} Robotern mit passender Seite")
    return out, checked


# ----------------------------------------------------------------------------
# Hauptprogramm
# ----------------------------------------------------------------------------
def load_existing():
    if not NEWS_JS.exists():
        return []
    text = NEWS_JS.read_text(encoding="utf-8")
    m = re.search(r"window\.ROBOT_NEWS\s*=\s*(\[.*\])\s*;", text, re.S)
    if not m:
        return []
    try:
        return json.loads(m.group(1))
    except json.JSONDecodeError:
        return []


def norm(t):
    return re.sub(r"\W+", " ", (t or "").lower()).strip()


DE_HINT = re.compile(r"\b(der|die|das|und|mit|für|ein|eine|nicht|auf|wird|sich|vom|zum|zur|ist)\b|[äöüß]", re.I)


def robot_search(rules):
    """Google News pro Roboter (EN + DE). Liefert {robotId: [Meldungen]} und Fehlerliste."""
    jobs = []
    for r, rule in rules:
        jobs.append((r, rule, "en", rule["q"]))
        jobs.append((r, rule, "de", rule.get("q_de") or rule["q"]))

    def run(job):
        r, rule, lang, q = job
        try:
            try:
                raw = fetch(gnews(q, lang))
            except Exception:
                time.sleep(2)            # einmal neu versuchen (Google bremst manchmal kurz)
                raw = fetch(gnews(q, lang))
            items = parse_feed(raw, "Roboter-Suche", lang)
            # Titel muss wirklich zu DIESEM Roboter passen (nicht zu einem anderen Modell desselben Herstellers)
            ok = [it for it in items if (m := match_robot(it["titel"], rules)) and m["id"] == r["id"]]
            return r["id"], ok, None
        except Exception as e:
            return r["id"], [], f"{r['id']} ({lang}): {e}"
        finally:
            time.sleep(0.5)  # kleine Pause – Google freundlich behandeln

    per_robot, errors = {}, []
    with ThreadPoolExecutor(max_workers=3) as ex:
        for rid, items, err in ex.map(run, jobs):
            per_robot.setdefault(rid, []).extend(items)
            if err:
                errors.append(err)
    return per_robot, errors


def main():
    t0 = time.time()
    fresh_wiki = "--frisch" in sys.argv
    robots = load_robots()
    rules = compile_rules(robots)
    by_id = {r["id"]: r for r in robots}
    cutoff = (datetime.now(timezone.utc) - timedelta(days=MAX_AGE_DAYS)).strftime("%Y-%m-%d")
    print(f"Roboter in der Datenbank: {len(robots)}")

    # 1) Allgemeine Quellen (parallel)
    print("\n[1/3] Allgemeine Nachrichtenquellen")
    general = []
    with ThreadPoolExecutor(max_workers=8) as ex:
        futures = [(spec, ex.submit(load_feed, spec)) for spec in FEEDS]
        for spec, fut in futures:
            label = spec[0] + (f" ({spec[2].upper()})" if spec[0] == "Google News" else "")
            try:
                items, total = fut.result()
                extra = f" (von {total}, nach Roboter-Stichwort gefiltert)" if spec[3] else ""
                print(f"  ✓ {label}: {len(items)} Meldungen{extra}")
                general.extend(items)
            except Exception as e:  # ein kaputter Feed soll die anderen nicht stoppen
                print(f"  ✗ {label}: {e}")

    for it in general:
        r = match_robot(it["titel"], rules)
        if r:
            set_robot(it, r)

    # 2) Gezielte Suche pro Roboter
    print(f"\n[2/3] Nachrichten pro Roboter (Google News, {len(rules) * 2} Abfragen DE+EN)")
    per_robot, errors = robot_search(rules)
    targeted = []
    for r, _ in rules:
        seen_t, lst = set(), []
        for it in sorted(per_robot.get(r["id"], []), key=lambda x: x["datum"], reverse=True):
            k = norm(it["titel"])[:70]
            if it["datum"] < cutoff or k in seen_t:
                continue
            seen_t.add(k)
            set_robot(it, r)
            lst.append(it)
        targeted.extend(lst[:MAX_PER_ROBOT])
    found_robots = len({it["robotId"] for it in targeted})
    print(f"  ✓ {len(targeted)} passende Meldungen für {found_robots} von {len(rules)} Robotern")
    for e in errors[:5]:
        print(f"  ✗ {e}")
    if len(errors) > 5:
        print(f"  ✗ … und {len(errors) - 5} weitere Fehler")

    # Alte Meldungen übernehmen und mit den aktuellen Regeln neu zuordnen
    old = load_existing()
    for it in old:
        it.setdefault("sprache", "de" if DE_HINT.search(it.get("titel", "")) else "en")
        it.setdefault("feed", "Google News" if "news.google." in it.get("link", "") else it.get("quelle", "Archiv"))
        if it.get("feed") == "Roboter-Suche" and it.get("robotId") in by_id:
            set_robot(it, by_id[it["robotId"]])
            continue
        clear_robot(it)
        r = match_robot(it.get("titel", ""), rules)
        if r:
            set_robot(it, r)

    # Zusammenführen: Duplikate (gleicher Link / fast gleicher Titel) entfernen, robotId behalten
    merged, index = [], {}
    for it in targeted + general + old:
        if not it.get("titel") or not str(it.get("link", "")).startswith(("http://", "https://")):
            continue
        if JUNK.search(it["titel"]) or len(it["titel"]) < 20:
            continue
        if it.get("datum", "") < cutoff:
            continue
        if it.get("robotId") and it["robotId"] not in by_id:
            clear_robot(it)
        keys = [norm(it["titel"])[:70], it["link"]]
        prev = next((index[k] for k in keys if k in index), None)
        if prev is not None:
            if it.get("robotId") and not prev.get("robotId"):
                set_robot(prev, by_id[it["robotId"]])
            for k in keys:
                index.setdefault(k, prev)
            continue
        for k in keys:
            index[k] = it
        merged.append(it)
    # Obergrenze: Meldungen mit Roboter-Zuordnung zuerst behalten, Rest mit den neuesten allgemeinen auffüllen
    merged.sort(key=lambda x: x.get("datum", ""), reverse=True)
    others = [x for x in merged if not x.get("robotId")]
    with_robot = [x for x in merged if x.get("robotId")][:MAX_ITEMS - min(MIN_GENERAL, len(others))]
    others = others[:MAX_ITEMS - len(with_robot)]
    merged = sorted(with_robot + others, key=lambda x: x.get("datum", ""), reverse=True)

    stamp = datetime.now().strftime("%Y-%m-%d %H:%M")
    NEWS_JS.write_text(
        f"// Automatisch erzeugt von tools/sammler.py am {stamp} – nicht von Hand bearbeiten\n"
        f"window.ROBOT_NEWS = {json.dumps(merged, ensure_ascii=False, indent=1)};\n"
        f"window.ROBOT_NEWS_STAND = \"{stamp}\";\n",
        encoding="utf-8")

    # 3) Öffentliche Infos (Wikipedia)
    print("\n[3/3] Öffentliche Infos (Wikipedia)")
    wiki, checked = collect_wiki(rules, fresh_wiki)
    counts = {}
    for it in merged:
        if it.get("robotId"):
            counts[it["robotId"]] = counts.get(it["robotId"], 0) + 1
    infos = {}
    for r in robots:
        infos[r["id"]] = {"wiki": wiki.get(r["id"]), "news": counts.get(r["id"], 0)}
        if r["id"] in checked:
            infos[r["id"]]["wikiGeprueft"] = True   # nur für den Zwischenspeicher: gesucht, nichts gefunden
    INFOS_JS.write_text(
        f"// Automatisch erzeugt von tools/sammler.py am {stamp} – nicht von Hand bearbeiten\n"
        f"// Quelle der Texte: Wikipedia (CC BY-SA 4.0), Link je Eintrag im Feld \"url\"\n"
        f"window.ROBOT_INFOS = {json.dumps(infos, ensure_ascii=False, indent=1)};\n"
        f"window.ROBOT_INFOS_STAND = \"{stamp}\";\n",
        encoding="utf-8")

    matched = sum(1 for x in merged if x.get("robotId"))
    no_wiki = [r["id"] for r in robots if not wiki.get(r["id"])]
    print("\n================ Zusammenfassung ================")
    print(f"  Meldungen gespeichert: {len(merged)}  (davon {matched} einem Roboter zugeordnet)")
    print(f"  Sprachen: {sum(1 for x in merged if x.get('sprache') == 'de')} deutsch, "
          f"{sum(1 for x in merged if x.get('sprache') == 'en')} englisch")
    print(f"  Roboter mit Meldungen: {len(counts)} von {len(robots)}")
    print(f"  Roboter mit Wikipedia-Info: {len(robots) - len(no_wiki)} von {len(robots)}")
    if no_wiki:
        print(f"  Ohne Wikipedia-Info: {', '.join(no_wiki)}")
    print(f"  Dateien: {NEWS_JS.relative_to(ROOT)}, {INFOS_JS.relative_to(ROOT)}")
    print(f"  Laufzeit: {time.time() - t0:.0f} s")


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    main()
