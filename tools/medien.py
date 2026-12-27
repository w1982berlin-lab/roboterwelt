"""RoboterWelt Medien-Sammler

Stellt pro Roboter (ids aus data/robots.js) zusammen:
  - echte Fotos mit freier Lizenz von Wikimedia Commons (CC0, Public Domain, CC BY, CC BY-SA)
  - YouTube-Videos (bevorzugt offizielle Herstellerkanäle), jede ID per oEmbed geprüft
  - Kataloge: offizielle Produktseite und, falls vorhanden, Datenblatt/Broschüre (PDF)

Die Auswahl (welches Bild / welches Video / welche URL) ist unten in AUSWAHL von Hand
kuratiert und geprüft – falsche Roboter sind schlimmer als fehlende. Das Skript holt dazu
die aktuellen Metadaten (Lizenz, Autor, Vorschaubild, Videotitel, Kanal, Datum), prüft
alle URLs und schreibt data/medien.js  ->  window.ROBOT_MEDIA = {...}

Start:   python tools/medien.py                 (alles neu prüfen und medien.js schreiben)
         python tools/medien.py --suche ID      (Hilfe: YouTube-Kandidaten für einen Roboter anzeigen)
Nur Python-Standardbibliothek, kein API-Key nötig.

Hinweis: Wikimedia drosselt anonyme Abfragen stark. Das Skript fragt deshalb langsam
(1 Anfrage / 3 s) und übernimmt bei Fehlern die Bilddaten aus der vorhandenen medien.js.
"""
import html
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ROBOTS_JS = ROOT / "data" / "robots.js"
MEDIEN_JS = ROOT / "data" / "medien.js"

UA_WIKI = "RoboterWelt-Medien/1.0 (privates Lernprojekt; Python-urllib)"
UA_BROWSER = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
              "(KHTML, like Gecko) Chrome/130.0 Safari/537.36")
COMMONS_API = "https://commons.wikimedia.org/w/api.php"
MAX_BILDER = 3
MAX_VIDEOS = 3

# ---------------------------------------------------------------------------
# Kuratierte Auswahl
#   kanaele : offizielle YouTube-Kanalnamen des Herstellers (für "offiziell": true)
#   bilder  : (Commons-Dateiname, kurzer deutscher Titel) – nur geprüfte Motive
#   videos  : YouTube-IDs (offizielle Kanäle zuerst, sonst seriöse Medien)
#   katalog : (Titel, URL, "seite" | "pdf")
# ---------------------------------------------------------------------------
AUSWAHL = {
    "tesla-optimus": {
        "kanaele": ["Tesla"],
        "bilder": [
            ("File:Optimus bot at Tesla showroom - 20251118 - 01.jpg", "Optimus im Tesla-Showroom (Toronto, 2025)"),
            ("File:Latest Tesla Optimus Humanoid Robot.jpg", "Optimus beim Tesla-Event „We, Robot“ (2024)"),
            ("File:StockholmOptimus01.jpg", "Optimus-Ausstellungsstück in Stockholm (2024)"),
        ],
        "videos": ["cpraXaw7dyc", "DrNcXgoFv20", "ROBO6_v40MU"],
        "katalog": [
            ("Offizielle Seite: Tesla KI & Robotik", "https://www.tesla.com/AI", "seite"),
        ],
    },
    "figure-03": {
        "kanaele": ["Figure"],
        "bilder": [],
        "videos": ["Eu5mYMavctM", "tv90GFM9RAo", "4ZP943-gARQ"],
        "katalog": [
            ("Produktseite Figure 03", "https://www.figure.ai/figure", "seite"),
            ("Vorstellung „Introducing Figure 03“ (Hersteller)", "https://www.figure.ai/news/introducing-figure-03", "seite"),
        ],
    },
    "boston-dynamics-atlas": {
        "kanaele": ["Boston Dynamics"],
        "bilder": [
            ("File:Boston Dynamics Atlas (1).jpg", "Elektrischer Atlas im Hyundai Motorstudio Goyang (2026)"),
            ("File:Boston Dynamics Atlas (3).jpg", "Atlas (Produktversion), Ausstellung in Goyang"),
        ],
        "videos": ["rrUHZKlrxms", "29ECwExc-_M", "4whgw2gLBS8"],
        "katalog": [
            ("Produktseite Atlas", "https://bostondynamics.com/products/atlas/", "seite"),
            ("Datenblatt Atlas (PDF)", "https://bostondynamics.com/wp-content/uploads/2026/01/atlas-spec-sheet.pdf", "pdf"),
            ("Broschüre Atlas (PDF)", "https://bostondynamics.com/wp-content/uploads/2026/01/atlas-brochure.pdf", "pdf"),
        ],
    },
    "agility-digit": {
        "kanaele": ["Agility", "Agility Robotics"],
        "bilder": [],
        "videos": ["oyq9BOwK5XI", "AJpTpUqjgrY", "G4nhIW8DHxg"],
        "katalog": [
            ("Produktseite Digit 5", "https://www.agilityrobotics.com/solutions/digit-5", "seite"),
        ],
    },
    "1x-neo": {
        "kanaele": ["1X", "1X Technologies"],
        "bilder": [],
        "videos": ["LTYMWadOW7c", "uVcBa6NXAbk", "f3c4mQty_so"],
        "katalog": [
            ("Produktseite NEO", "https://www.1x.tech/neo", "seite"),
        ],
    },
    "apptronik-apollo": {
        "kanaele": ["Apptronik"],
        "bilder": [],
        "videos": ["iPyxwELiD9Q", "ikZeU3wKVjM", "pymvNott6nw"],
        "katalog": [
            ("Produktseite Apollo 2", "https://apptronik.com/apollo/apollo-2", "seite"),
        ],
    },
    "unitree-g1": {
        "kanaele": ["Unitree Robotics"],
        "bilder": [
            ("File:Unitree G1.jpg", "Unitree G1 auf der UAV Expo 2024"),
            ("File:Unitree G1 Humanoid Robot - Goodwood Festival of Speed (55631834179).jpg", "Unitree G1 beim Goodwood Festival of Speed"),
        ],
        "videos": ["GzX1qOIO1bE", "xwgaMdHzW40"],
        "katalog": [
            ("Produktseite G1", "https://www.unitree.com/g1", "seite"),
            ("Entwickler-Dokumentation G1", "https://support.unitree.com/home/en/G1_developer", "seite"),
        ],
    },
    "unitree-h2": {
        "kanaele": ["Unitree Robotics"],
        "bilder": [],
        "videos": ["eUdBIFkMh-M", "Y3zb4o47yqA"],
        "katalog": [
            ("Produktseite H2", "https://www.unitree.com/H2", "seite"),
            ("Produktseite H2-X", "https://www.unitree.com/H2-X", "seite"),
        ],
    },
    "unitree-h1": {
        "kanaele": ["Unitree Robotics"],
        "bilder": [],
        "videos": ["GtPs_ygfaEA", "hrjxmJWo3IY"],
        "katalog": [
            ("Produktseite H1", "https://www.unitree.com/h1", "seite"),
            ("Entwickler-Dokumentation H1", "https://support.unitree.com/home/en/H1_developer", "seite"),
        ],
    },
    "unitree-r1": {
        "kanaele": ["Unitree Robotics"],
        "bilder": [],
        "videos": ["v1Q4Su54iho", "mTMYfVD4zCw", "43bcvea4HAA"],
        "katalog": [
            ("Produktseite R1", "https://www.unitree.com/R1", "seite"),
        ],
    },
    "ubtech-walker-s": {
        "kanaele": ["UBTECH Robotics"],
        "bilder": [],
        "videos": ["OLpTkDL8pqE", "lKEU4cPfdQc", "mHP1WGlw5Wk"],
        "katalog": [
            ("Produktseite Walker S3", "https://www.ubtrobot.com/en/humanoid/products/walker-s3/", "seite"),
            ("Produktseite Walker S2 (Vorgänger)", "https://www.ubtrobot.com/en/humanoid/products/walker-s2", "seite"),
        ],
    },
    "fourier-gr3": {
        "kanaele": ["Fourier"],
        "bilder": [],
        "videos": ["bkzXjzlEKrU", "25ULRycszkA"],
        "katalog": [
            ("Herstellerseite Fourier", "https://www.fftai.com/", "seite"),
        ],
    },
    "agibot-a-serie": {
        "kanaele": ["AGIBOT", "AgiBot"],
        "bilder": [
            ("File:AGIBOT-X2- by JxFile MWC26.jpg", "AGIBOT X2 auf dem Mobile World Congress 2026"),
            ("File:AGIBot at Center Stage at 2026 Web Summit.jpg", "AGIBOT-Humanoide auf der Bühne des Web Summit 2026"),
        ],
        "videos": ["L-JmM5PXCjU", "WrSpfnEtzPA", "kBGNvPq0Iyg"],
        "katalog": [
            ("Produktseite AGIBOT A3", "https://www.agibot.com/products/A3", "seite"),
            ("Produktseite AGIBOT G2", "https://www.agibot.com/products/G2", "seite"),
            ("Produktseite AGIBOT X2", "https://www.agibot.com/products/X2", "seite"),
        ],
    },
    "xpeng-iron": {
        "kanaele": ["XPENG", "XPeng"],
        "bilder": [
            ("File:XPeng Iron at Auto Guangzhou 2025 20251123.jpg", "Neue IRON-Generation auf der Auto Guangzhou 2025"),
            ("File:XPeng, IAA Summit 2025, Munich (20250908-P1049577).jpg", "Erste IRON-Generation auf der IAA 2025 in München"),
        ],
        "videos": ["9EvW9B72vT8", "ssxdSVQN14I", "bEKH2eblWBk"],
        "katalog": [
            ("Produktseite IRON", "https://www.xpeng.com/technology/ai_robot_iron", "seite"),
        ],
    },
    "sanctuary-phoenix": {
        "kanaele": ["Sanctuary AI"],
        "bilder": [],
        "videos": ["-HizP4UQvug", "FH3zbUSMAAU", "woQc4wiBWIw"],
        "katalog": [
            ("Herstellerseite Sanctuary AI", "https://sanctuary.ai/", "seite"),
        ],
    },
    "engineered-arts-ameca": {
        "kanaele": ["Engineered Arts"],
        "bilder": [
            ("File:Ameca Generation 1.jpg", "Ameca (1. Generation) im Labor von Engineered Arts"),
        ],
        "videos": ["IPukuYb9xWw", "RiTfe-ckD_g", "xD7hAbBJst8"],
        "katalog": [
            ("Produktseite Ameca", "https://engineeredarts.com/robot/ameca/", "seite"),
        ],
    },
    "galbot-g1": {
        "kanaele": ["Galbot"],
        "bilder": [
            ("File:SZ 深圳 Shenzhen 寶安 BaoAn 景從路 Jingcong Road n 和匯路 HeHui Road shop 銀河太空艙 Galbot Store beverage booth HooLoo Coffee October 2025 R12S 03.jpg",
             "Galbot G1 im automatischen Galbot Store in Shenzhen (2025)"),
            ("File:SZ 深圳 Shenzhen 寶安 BaoAn 景從路 Jingcong Road n 和匯路 HeHui Road shop 銀河太空艙 Galbot Store beverage booth HooLoo Coffee October 2025 R12S 05.jpg",
             "Galbot G1 hinter der Verkaufstheke (Shenzhen)"),
            ("File:SZ 深圳 Shenzhen 寶安 BaoAn 景從路 Jingcong Road outdoor booth Galbot HOOLOO Coffee Beverage October 2025 R12S 01.jpg",
             "Galbot-Store-Kiosk mit G1 im Fenster (Shenzhen)"),
        ],
        "videos": ["SgmhntLZaEE", "1nopOx83KTs", "pDuXrn_hRKQ"],
        "katalog": [
            ("Herstellerseite Galbot", "https://www.galbot.com/", "seite"),
        ],
    },
    "kepler-k2": {
        "kanaele": ["Kepler Humanoid Robot"],
        "bilder": [],
        "videos": ["iWC8rSjDywU", "IAdq_1ULIRQ"],
        "katalog": [
            ("Herstellerseite Kepler", "https://www.gotokepler.com/", "seite"),
        ],
    },
    "neura-4ne1": {
        "kanaele": ["NEURA Robotics"],
        "bilder": [],
        "videos": ["EaRZLODHhng", "_76mR2pA0mA", "RpphFszxQbM"],
        "katalog": [
            ("Produktseite 4NE1", "https://neura-robotics.com/products/4ne1", "seite"),
            ("Datenblatt 4NE1 (PDF)", "https://neurarobotics.px.media/plk/cE/NEURA_Robotics_4NE1_Datasheet_Web.pdf", "pdf"),
        ],
    },
    "mentee-menteebot": {
        "kanaele": ["Menteebot by Mentee Robotics", "Mentee Robotics"],
        "bilder": [],
        "videos": ["XqFk1Bd5BKg", "sZPqfes6Gk8", "SBNnfKPz5AI"],
        "katalog": [
            ("Herstellerseite MenteeBot", "https://www.menteebot.com/", "seite"),
        ],
    },
    "booster-t2": {
        "kanaele": ["Booster Robotics"],
        "bilder": [],
        "videos": ["yyAgPHg4VS4", "exX7gsj8QNo", "zposNtrLlPY"],
        "katalog": [
            ("Produktseite Booster T2", "https://www.booster.tech/booster-t2/", "seite"),
            ("Entwickler-Dokumentation", "https://docs.booster.tech/", "seite"),
        ],
    },
    "engineai-t800": {
        "kanaele": ["Engineai Robot", "EngineAI"],
        "bilder": [],
        "videos": ["FGcQqyCaG5s", "1bTC_qfF7sA", "Ts7oiCRK5Qw"],
        "katalog": [
            ("Produktseite T800", "https://en.engineai.com.cn/product-t800.html", "seite"),
        ],
    },
    "xiaomi-cyberone": {
        "kanaele": ["Xiaomi"],
        "bilder": [],
        "videos": ["I28Q9czUx2Q", "CJhneBJIfOk", "Tfo_rMxcsm8"],
        "katalog": [
            ("Produktseite CyberOne (chinesisch)", "https://www.mi.com/cyberone", "seite"),
        ],
    },
    "boston-dynamics-spot": {
        "kanaele": ["Boston Dynamics"],
        "bilder": [
            ("File:Spot by Boston Dynamics.jpg", "Spot von Boston Dynamics"),
            ("File:Spot Robot Dog Web Summit 2025 (54919262503).jpg", "Spot auf der Bühne des Web Summit 2025"),
            ("File:BD Spot Milan 2022.jpg", "Spot auf der Motor Show Mailand-Monza 2022"),
        ],
        "videos": ["zIdyhGyXcUg", "LP4-c5AK30g", "dAGfdmZ6ZuY"],
        "katalog": [
            ("Produktseite Spot", "https://bostondynamics.com/products/spot/", "seite"),
            ("Technische Daten Spot (PDF)", "https://bostondynamics.com/wp-content/uploads/2020/10/spot-specifications.pdf", "pdf"),
        ],
    },
    "unitree-b2": {
        "kanaele": ["Unitree Robotics"],
        "bilder": [],
        "videos": ["-0n_MFLKD3M", "yR835-6BaTo", "X2UxtKLZnNo"],
        "katalog": [
            ("Produktseite B2", "https://www.unitree.com/b2", "seite"),
        ],
    },
    "unitree-go2": {
        "kanaele": ["Unitree Robotics"],
        "bilder": [
            ("File:Unitree Go2 of Salvamont front view.jpg", "Go2 der rumänischen Bergwacht Salvamont"),
            ("File:Unitree Go2 of Salvamont side view.jpg", "Go2 der Bergwacht Salvamont, Seitenansicht"),
        ],
        "videos": ["6zPvT0ig1VM", "iaBDDpuJglY", "UMrE2T_L0yo"],
        "katalog": [
            ("Produktseite Go2", "https://www.unitree.com/go2", "seite"),
        ],
    },
    "anybotics-anymal": {
        "kanaele": ["ANYbotics"],
        "bilder": [
            ("File:AnymalX-robot-inspection-offshore.jpg", "ANYmal X bei einer Inspektion auf einer Offshore-Plattform"),
            ("File:Anymal-robot-inspection-power-grid.jpg", "ANYmal D (Schwestermodell) bei der Inspektion eines Umspannwerks"),
        ],
        "videos": ["RYVbMafGMTc", "CVjjNRA9Fno", "PyKDHSKiRhg"],
        "katalog": [
            ("Produktseite ANYmal X", "https://www.anybotics.com/robotics/anymal-x/", "seite"),
            ("Broschüre ANYmal X (PDF)", "https://info.anybotics.com/hubfs/Technical%20Documents/ANYmalX_Brochure_web.pdf", "pdf"),
        ],
    },
    "boston-dynamics-stretch": {
        "kanaele": ["Boston Dynamics"],
        "bilder": [],
        "videos": ["yYUuWWnfRsk", "N91GvDYCJqo", "qgGH6Vk8nY8"],
        "katalog": [
            ("Produktseite Stretch", "https://bostondynamics.com/products/stretch/", "seite"),
            ("Broschüre Stretch 2026 (PDF)", "https://bostondynamics.com/wp-content/uploads/2026/03/Stretch-Brochure-2026-Final-1.pdf", "pdf"),
        ],
    },
    "universal-robots-gen7": {
        "kanaele": ["Universal Robots"],
        "bilder": [
            ("File:UR16e robot arm.png", "Vorgängermodell UR16e (e-Series) – ähnliche Bauform, nicht die g-Serie"),
        ],
        "videos": ["Dx_DLMRlh60", "7SDlVddZ30U", "BF-G3Zj8scM"],
        "katalog": [
            ("Produktseite g-Serie", "https://www.universal-robots.com/products/g-series/", "seite"),
            ("Datenblatt UR10g-1750 (PDF, Beispielmodell der g-Serie)",
             "https://www.universal-robots.com/manuals/EN/DataSheets/UR10g-1750_techsheet_pdf_online/UR10g-1750_techsheet_en.pdf", "pdf"),
        ],
    },
    "fanuc-crx": {
        "kanaele": ["FANUC America Corporation", "FANUC Europe", "FANUC INDIA", "FANUC Corporation"],
        "bilder": [
            ("File:Fanuc robot CRX-5iA.jpg", "FANUC CRX-5iA an einer Schulungsanlage"),
        ],
        "videos": ["BbxoA-OXRN4", "6lHXG699dto", "Bi2hTTi9AFA"],
        "katalog": [
            ("Produktseite CRX-Serie (FANUC America)", "https://www.fanucamerica.com/products/series/collaborative", "seite"),
            ("Broschüre CRX-Serie 2026 (PDF)", "https://www.fanucamerica.com/uploads/files/data-sheets/Website-2026-CRX-Brochure.pdf", "pdf"),
        ],
    },
    "kuka-lbr-iisy": {
        "kanaele": ["KUKA Group", "KUKA Robotics"],
        "bilder": [],
        "videos": ["Mb-AL8w_2eQ", "vykJNyb1rcc", "Bq8tTBW3R9g"],
        "katalog": [
            ("Produktseite LBR iisy", "https://www.kuka.com/en-de/products/robotics-systems/industrial-robots/lbr-iisy-cobot", "seite"),
        ],
    },
    "roborock-saros-z70": {
        "kanaele": ["Roborock Global", "Roborock"],
        "bilder": [],
        "videos": ["87Q6hE4cKPM", "hDqx_sR3tpM", "7qLT6H4vLgs"],
        "katalog": [
            ("Produktseite Saros Z70 (USA)", "https://us.roborock.com/pages/roborock-saros-z70", "seite"),
            ("Produktseite Saros Z70 (Global)", "https://global.roborock.com/pages/roborock-saros-z70", "seite"),
        ],
    },
    "intuitive-da-vinci-5": {
        "kanaele": ["Intuitive and Da Vinci Surgery", "Intuitive"],
        "bilder": [],
        "videos": ["MxIuOdny2cs"],
        "katalog": [
            ("Produktseite da Vinci 5", "https://www.intuitive.com/en-us/products-and-services/da-vinci/5", "seite"),
        ],
    },
}

FREIE_LIZENZ = re.compile(r"^(cc0|public domain|pd\b|pdm|cc[ -]by(-sa)?[ -]\d)", re.I)
UNFREI = re.compile(r"\b(nc|nd)\b|non-?commercial|no ?deriv", re.I)
BOT_SCHUTZ = re.compile(r"_Incapsula_Resource|cf-chl|Just a moment\.\.\.|Attention Required|captcha", re.I)


def log(*a):
    print(*a, file=sys.stderr, flush=True)


def strip_html(s):
    s = re.sub(r"<[^>]+>", " ", "" if s is None else str(s))
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def robot_ids():
    txt = ROBOTS_JS.read_text(encoding="utf-8")
    return re.findall(r'^\s*id:\s*"([^"]+)"', txt, re.M)


def alte_medien():
    """Vorhandene medien.js lesen (Fallback, falls Wikimedia gerade drosselt)."""
    if not MEDIEN_JS.exists():
        return {}
    m = re.search(r"window\.ROBOT_MEDIA\s*=\s*(\{.*?\});\s*\n", MEDIEN_JS.read_text(encoding="utf-8"), re.S)
    try:
        return json.loads(m.group(1)) if m else {}
    except ValueError:
        return {}


# ------------------------------- Wikimedia ---------------------------------
_letzte = [0.0]


def commons(**params):
    params["format"] = "json"
    url = COMMONS_API + "?" + urllib.parse.urlencode(params)
    for versuch in range(5):
        warte = 3.0 - (time.time() - _letzte[0])
        if warte > 0:
            time.sleep(warte)
        _letzte[0] = time.time()
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA_WIKI})
            d = json.loads(urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "replace"))
            if "error" in d:
                log("  Commons-Fehler:", d["error"].get("code"))
                time.sleep(20 * (versuch + 1))
                continue
            return d
        except Exception as e:  # 429 usw.
            log("  Commons nicht erreichbar:", str(e)[:80])
            time.sleep(30 * (versuch + 1))
    return None


def bilddaten(dateien):
    """Commons-Metadaten für alle Dateien holen (40 pro Anfrage)."""
    ergebnis = {}
    for i in range(0, len(dateien), 40):
        teil = dateien[i:i + 40]
        d = commons(action="query", titles="|".join(teil), prop="imageinfo",
                    iiprop="url|extmetadata", iiurlwidth=640)
        if not d:
            continue
        norm = {n["to"]: n["from"] for n in d["query"].get("normalized", [])}
        for pg in d["query"]["pages"].values():
            titel = norm.get(pg["title"], pg["title"])
            if "imageinfo" not in pg:
                ergebnis[titel] = None
                continue
            ii = pg["imageinfo"][0]
            meta = {k: strip_html(v.get("value", "")) for k, v in ii.get("extmetadata", {}).items()}
            lizenz = meta.get("LicenseShortName", "")
            if not FREIE_LIZENZ.search(lizenz) or UNFREI.search(lizenz):
                log("  unfreie/unklare Lizenz, übersprungen:", titel, lizenz)
                ergebnis[titel] = None
                continue
            lizenz_url = meta.get("LicenseUrl") or None
            if not lizenz_url and lizenz.lower().startswith("cc0"):
                lizenz_url = "https://creativecommons.org/publicdomain/zero/1.0/"
            if not lizenz_url and lizenz.lower().startswith(("public domain", "pd")):
                lizenz_url = "https://creativecommons.org/publicdomain/mark/1.0/"
            if lizenz_url:
                lizenz_url = re.sub(r"/deed\.[a-z-]+$", "/", lizenz_url.replace("http://", "https://"))
            autor = meta.get("Artist") or meta.get("Credit") or "unbekannt"
            ergebnis[titel] = {
                "thumb": (ii.get("thumburl") or ii["url"]).split("?")[0],
                "url": ii["url"].split("?")[0],
                "autor": autor[:120],
                "lizenz": lizenz,
                "lizenz_url": lizenz_url,
                "quelle": ii.get("descriptionurl"),
            }
    return ergebnis


# -------------------------------- YouTube ----------------------------------
def hole(url, ua=UA_BROWSER, n=None, extra=None):
    h = {"User-Agent": ua, "Accept-Language": "en-US,en;q=0.8"}
    h.update(extra or {})
    resp = urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=30)
    return resp, (resp.read(n) if n else resp.read())


def video_info(vid, kanaele):
    try:
        _, body = hole("https://www.youtube.com/oembed?format=json&url="
                       + urllib.parse.quote("https://www.youtube.com/watch?v=" + vid, safe=""))
        o = json.loads(body)
    except Exception as e:
        log("  Video nicht verfügbar:", vid, str(e)[:60])
        return None
    datum = None
    try:
        _, seite = hole("https://www.youtube.com/watch?v=" + vid, extra={"Cookie": "CONSENT=YES+1; SOCS=CAI"})
        m = re.search(r'"(?:uploadDate|publishDate)":"(\d{4}-\d{2}-\d{2})', seite.decode("utf-8", "replace"))
        datum = m.group(1) if m else None
    except Exception:
        pass
    kanal = o.get("author_name", "")
    return {"youtube": vid, "titel": o.get("title", ""), "kanal": kanal,
            "offiziell": kanal in kanaele, "datum": datum}


def yt_suche(q):
    _, h = hole("https://www.youtube.com/results?" + urllib.parse.urlencode({"search_query": q}),
                extra={"Cookie": "CONSENT=YES+1; SOCS=CAI"})
    m = re.search(r"var ytInitialData = (\{.*?\});</script>", h.decode("utf-8", "replace"), re.S)
    gefunden = []

    def walk(o):
        if isinstance(o, dict):
            if "videoRenderer" in o:
                gefunden.append(o["videoRenderer"])
            for v in o.values():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    if m:
        walk(json.loads(m.group(1)))
    for v in gefunden:
        t = "".join(r.get("text", "") for r in v.get("title", {}).get("runs", []))
        k = "".join(r.get("text", "") for r in v.get("ownerText", {}).get("runs", []))
        print(f"  {v['videoId']} | {t[:80]} | {k} | {v.get('publishedTimeText', {}).get('simpleText', '')}")


# -------------------------------- Kataloge ---------------------------------
def pruefe_url(url, typ):
    """True = geprüft (200), False = vorhanden aber Bot-Schutz (403 o.ä.), None = kaputt."""
    try:
        resp, body = hole(url, n=65536, extra={"Accept": "*/*"})
        ctype = resp.headers.get("Content-Type", "")
        if typ == "pdf" and "pdf" not in ctype.lower() and not body.startswith(b"%PDF"):
            log("  kein PDF:", url, ctype)
            return None
        if BOT_SCHUTZ.search(body[:20000].decode("utf-8", "replace")):
            return False
        return True
    except urllib.error.HTTPError as e:
        if e.code in (401, 403, 429, 503):
            return False
        log("  URL kaputt:", e.code, url)
        return None
    except Exception as e:
        log("  URL nicht erreichbar:", url, str(e)[:60])
        return False


# --------------------------------- Ablauf ----------------------------------
def main():
    if len(sys.argv) > 2 and sys.argv[1] == "--suche":
        for q in sys.argv[2:]:
            print("==", q)
            yt_suche(q)
        return

    ids = robot_ids()
    fehlt = [k for k in AUSWAHL if k not in ids]
    if fehlt:
        log("WARNUNG: unbekannte Roboter-ids in AUSWAHL:", fehlt)
    alt = alte_medien()
    alt_bilder = {urllib.parse.unquote(b["quelle"].split("/wiki/")[-1]).replace("_", " "): b
                  for r in alt.values() for b in r.get("bilder", []) if b.get("quelle")}

    alle_dateien = [d for a in AUSWAHL.values() for d, _ in a.get("bilder", [])]
    log(f"Hole Commons-Daten für {len(alle_dateien)} Bilder …")
    bd = bilddaten(alle_dateien)

    medien = {}
    for rid in ids:
        a = AUSWAHL.get(rid, {})
        log("•", rid)
        bilder = []
        for datei, titel in a.get("bilder", [])[:MAX_BILDER]:
            info = bd.get(datei, "fehlt")
            if info == "fehlt":  # Commons nicht erreichbar -> alte Daten übernehmen
                info = alt_bilder.get(datei)
                if info:
                    log("  alte Bilddaten übernommen:", datei)
            if info:
                bilder.append({"thumb": info["thumb"], "url": info["url"], "titel": titel,
                               "autor": info["autor"], "lizenz": info["lizenz"],
                               "lizenz_url": info["lizenz_url"], "quelle": info["quelle"]})
        videos = []
        for vid in a.get("videos", [])[:MAX_VIDEOS]:
            v = video_info(vid, a.get("kanaele", []))
            if v:
                videos.append(v)
            time.sleep(0.5)
        katalog = []
        for titel, url, typ in a.get("katalog", []):
            ok = pruefe_url(url, typ)
            if ok is not None:
                katalog.append({"titel": titel, "url": url, "typ": typ, "geprueft": ok})
        medien[rid] = {"bilder": bilder, "videos": videos, "katalog": katalog}

    heute = date.today().isoformat()
    js = ("// Automatisch zusammengestellt am " + heute
          + " – Bilder: Wikimedia Commons (freie Lizenzen), Videos: YouTube-Links\n"
          + "window.ROBOT_MEDIA = " + json.dumps(medien, ensure_ascii=False, indent=2) + ";\n"
          + 'window.ROBOT_MEDIA_STAND = "' + heute + '";\n')
    MEDIEN_JS.write_text(js, encoding="utf-8")
    nb = sum(1 for m in medien.values() if m["bilder"])
    nv = sum(1 for m in medien.values() if m["videos"])
    npdf = sum(1 for m in medien.values() if any(k["typ"] == "pdf" for k in m["katalog"]))
    log(f"Fertig: {MEDIEN_JS}  – Bilder: {nb}, Videos: {nv}, PDF: {npdf} von {len(medien)} Robotern")


if __name__ == "__main__":
    main()
