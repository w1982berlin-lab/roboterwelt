"""RoboterWelt Medien-Sammler

Stellt pro Roboter (ids aus data/robots.js) zusammen:
  - echte Fotos mit freier Lizenz von Wikimedia Commons (CC0, Public Domain, CC BY, CC BY-SA)
  - YouTube-Videos (bevorzugt offizielle Herstellerkanäle), jede ID per oEmbed geprüft
  - Kataloge: offizielle Produktseite und, falls vorhanden, Datenblatt/Broschüre (PDF)
  - Anleitungen: offizielle Bedienungsanleitung / Doku des Herstellers (PDF oder Web)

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
#   anleitungen : (Titel, URL, "pdf" | "web", Sprache) – offizielle Bedienungsanleitung/Doku des Herstellers;
#                 landet in medien.js als katalog-Eintrag mit "typ": "anleitung"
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
        "anleitungen": [
            ("Benutzerhandbuch G1 – offizielle Online-Fassung (Web, EN)", "https://marketing.unitree.com/article/en/G1/User_Manual.html", "web", "en"),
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
        "anleitungen": [
            ("Benutzerhandbuch H2 – offizielle Online-Fassung (Web, EN)", "https://marketing.unitree.com/article/en/H2/User_Manual.html", "web", "en"),
        ],
    },
    "unitree-h1": {
        "kanaele": ["Unitree Robotics"],
        "bilder": [
            ("File:Japan-Mobility-Show-2025-RuinDig 0538.jpg", "Unitree H1 (vorne) mit G1 und Go2 am Stand von TechShare, Japan Mobility Show 2025"),
        ],
        "videos": ["GtPs_ygfaEA", "hrjxmJWo3IY"],
        "katalog": [
            ("Produktseite H1", "https://www.unitree.com/h1", "seite"),
            ("Entwickler-Dokumentation H1", "https://support.unitree.com/home/en/H1_developer", "seite"),
        ],
        "anleitungen": [
            ("Benutzerhandbuch H1 – offizielle Online-Fassung (Web, EN)", "https://marketing.unitree.com/article/en/H1/User_Manual.html", "web", "en"),
        ],
    },
    "unitree-r1": {
        "kanaele": ["Unitree Robotics"],
        "bilder": [],
        "videos": ["v1Q4Su54iho", "mTMYfVD4zCw", "43bcvea4HAA"],
        "katalog": [
            ("Produktseite R1", "https://www.unitree.com/R1", "seite"),
        ],
        "anleitungen": [
            ("Benutzerhandbuch R1 – offizielle Online-Fassung (Web, EN)", "https://marketing.unitree.com/article/en/R1/User_Manual.html", "web", "en"),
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
        "bilder": [
            ("File:WAIC 2025 - Robots 10.jpg", "Fourier GR-2 (Vorgängermodell des GR-3) auf der WAIC 2025 in Shanghai"),
        ],
        "videos": ["bkzXjzlEKrU", "25ULRycszkA"],
        "katalog": [
            ("Herstellerseite Fourier", "https://www.fftai.com/", "seite"),
        ],
        "anleitungen": [
            ("GR-3 Entwicklerzentrum: Roboterübersicht, Auspacken & Schnellstart (Web, EN)", "https://support.fftai.com/en/gr3/getting-started/general-information", "web", "en"),
            ("GR-3 Schnellstartanleitung – offizielle Online-Fassung (Web, EN)", "https://support.fftai.com/en/gr3/getting-started/quick-start", "web", "en"),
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
        "anleitungen": [
            ("Benutzerhandbuch AGIBOT A3 – offizielles Doku-Center (Web, EN)", "https://www.agibot.com/DOCS/OS/a3/user-manual", "web", "en"),
            ("Benutzerhandbuch AGIBOT G2 – offizielles Doku-Center (Web, EN)", "https://www.agibot.com/DOCS/OS/g2-user-manual", "web", "en"),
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
        "anleitungen": [
            ("Hardware-Handbuch Ameca (Mesmer Full Size Gen 2) – offizielle Doku (Web, EN)", "https://docs.engineeredarts.co.uk/guide/reference/hardware/mesmer_full_size_gen2", "web", "en"),
            ("Erste Schritte: Einrichtung, Netzwerk & Tritium-Software für Ameca – offizielle Doku (Web, EN)", "https://docs.engineeredarts.co.uk/guide/getting_started", "web", "en"),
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
        "anleitungen": [
            ("Produkthandbuch Booster T2 – offizielle Online-Fassung (Web, EN)", "https://docs.booster.tech/docs/product-manual/t2/getting-started/overview/", "web", "en"),
            ("Sicherheitshinweise und Warnungen Booster T2 (Web, EN)", "https://docs.booster.tech/docs/product-manual/t2/getting-started/safety-warnings/", "web", "en"),
        ],
    },
    "engineai-t800": {
        "kanaele": ["Engineai Robot", "EngineAI"],
        "bilder": [],
        "videos": ["FGcQqyCaG5s", "1bTC_qfF7sA", "Ts7oiCRK5Qw"],
        "katalog": [
            ("Produktseite T800", "https://en.engineai.com.cn/product-t800.html", "seite"),
        ],
        "anleitungen": [
            ("Offizielle T800-Dokumentation: Produktbeschreibung, Bedienung & Entwicklung (Web, EN)", "https://en.engineai.com.cn/open/docs/t800/t800/about-t800", "web", "en"),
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
        "anleitungen": [
            ("Offizielles Spot-Supportcenter mit Handbüchern, Sicherheits- und Wartungsinfos (Web, EN)", "https://support.bostondynamics.com/s/spot", "web", "en"),
            ("Spot SDK – offizielle Entwicklerdokumentation (Web, EN)", "https://dev.bostondynamics.com/", "web", "en"),
        ],
    },
    "unitree-b2": {
        "kanaele": ["Unitree Robotics"],
        "bilder": [],
        "videos": ["-0n_MFLKD3M", "yR835-6BaTo", "X2UxtKLZnNo"],
        "katalog": [
            ("Produktseite B2", "https://www.unitree.com/b2", "seite"),
        ],
        "anleitungen": [
            ("Benutzerhandbuch B2 – offizielle Online-Fassung (Web, EN)", "https://marketing.unitree.com/article/en/B2/User_Manual.html", "web", "en"),
            ("B2 Entwicklerhandbuch (SDK) im Unitree-Dokumentationszentrum (Web, EN)", "https://support.unitree.com/home/en/B2_developer", "web", "en"),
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
        "anleitungen": [
            ("Benutzerhandbuch Go2 – offizielle Online-Fassung (Web, EN)", "https://marketing.unitree.com/article/en/Go2/User_Manual.html", "web", "en"),
            ("Go2 Entwicklerhandbuch (SDK) im Unitree-Dokumentationszentrum (Web, EN)", "https://support.unitree.com/home/en/developer", "web", "en"),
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
        "anleitungen": [
            ("Offizielles ANYmal-Supportportal mit Zugang zu Benutzerdokumentation & Downloads (Web, EN, Handbuch nur nach Registrierung)", "https://support.anybotics.com/", "web", "en"),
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
        "anleitungen": [
            ("Offizielles Stretch-Supportcenter mit Dokumentation (Web, EN)", "https://support.bostondynamics.com/s/stretch", "web", "en"),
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
        "anleitungen": [
            ("Benutzerhandbuch UR g-Serie, PolyScope X 10.15 (PDF, EN)", "https://www.universal-robots.com/manuals/EN/PDF/SW10_15/user-manual-unifiedG7-PolyX-PDF_online/000-000-00_g-Series_User_Manual_en_Global.pdf", "pdf", "en"),
            ("Installationshandbuch UR g-Serie (PDF, EN)", "https://www.universal-robots.com/manuals/EN/PDF/SW10_15/inst-man-gSeries-PolyX-PDF_online/817-667-00_g-Series_Installation_Manual_en_Global.pdf", "pdf", "en"),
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
        "anleitungen": [
            ("KUKA Download-Center: Dokumente zur LBR iisy (Web, DE; vollständige Betriebsanleitungen nur über KUKA Xpert mit Login)", "https://www.kuka.com/de-de/services/downloads?terms=Language:de:1;product_name:LBR%20iisy%2011%20R1300", "web", "de"),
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
        "anleitungen": [
            ("Bedienungsanleitung Saros Z70, CE-Version (PDF, DE)", "https://support.roborock.com/hc/article_attachments/47175483492249", "pdf", "de"),
            ("User Manual Saros Z70, CE-Version (PDF, EN)", "https://support.roborock.com/hc/article_attachments/47175483457433", "pdf", "en"),
        ],
    },
    "intuitive-da-vinci-5": {
        "kanaele": ["Intuitive and Da Vinci Surgery", "Intuitive"],
        "bilder": [
            ("File:New Da Vinci Xi.jpg", "da Vinci Xi (Vorgängermodell) im Operationssaal, 2018"),
            ("File:2023-09 - Robot chirurgien Da Vinci Xi - Centre hospitalier de Vesoul - 14.jpg", "da Vinci Xi (Vorgängermodell) am Tag der offenen Tür, Krankenhaus Vesoul 2023"),
        ],
        "videos": ["MxIuOdny2cs"],
        "katalog": [
            ("Produktseite da Vinci 5", "https://www.intuitive.com/en-us/products-and-services/da-vinci/5", "seite"),
        ],
        "anleitungen": [
            ("Elektronische Gebrauchsanweisungen (eIFU) von Intuitive – u. a. da Vinci 5, nach Land/Sprache wählbar (Web, EN/mehrsprachig)", "https://manuals.intuitivesurgical.com/", "web", "en"),
        ],
    },
    "richtech-adam": {
        "kanaele": ["Richtech Robotics"],
        "bilder": [],
        "videos": ["nSP4KEZBKnk", "cPXQFNWisAQ", "ANxGjgerqMM"],
        "katalog": [
            ("Produktseite ADAM", "https://www.richtechrobotics.com/adam", "seite"),
        ],
        "anleitungen": [],
    },
    "softbank-pepper-plus": {
        "kanaele": ["ソフトバンクロボティクス(SoftBank Robotics)"],
        "bilder": [
            ("File:SoftBank pepper.JPG", "Ur-Pepper (Vorgänger von Pepper+), Japan 2014"),
        ],
        "videos": ["88mU2RUAQIw", "JgHKqOec_Mk"],
        "katalog": [
            ("Produktseite Pepper+ (japanisch)", "https://www.softbankrobotics.com/jp/product/pepper-plus/", "seite"),
            ("Technische Daten Pepper (japanisch)", "https://www.softbankrobotics.com/jp/product/pepper/spec/", "seite"),
        ],
        "anleitungen": [
            ("Bedienungsanleitung Pepper+ (PDF, JA, SoftBank Robotics)", "https://jp.softbankrobotics.com/hubfs/Pepper/pdf/pepper-plus/pepper-plus_manual.pdf", "pdf", "ja"),
            ("Support-Seite Pepper+ mit Handbüchern, Benutzerleitfaden und Sicherheitshinweisen (Web, JA, SoftBank Robotics)", "https://jp.softbankrobotics.com/support/pepper-plus/", "web", "ja"),
        ],
    },
    "hiwonder-tonypi": {
        "kanaele": ["Hiwonder"],
        "bilder": [],
        "videos": ["gru6s0TvfqI", "c1PnGoZR1Eo"],
        "katalog": [
            ("Produktseite: TonyPi (Hiwonder)", "https://www.hiwonder.com/products/tonypi", "seite"),
            ("Produktseite: TonyPi Pro", "https://www.hiwonder.com/products/tonypi-pro", "seite"),
        ],
        "anleitungen": [
            ("Schnellstart TonyPi: Vorbereitung und Inbetriebnahme (Web, EN, Hiwonder-Doku)", "https://wiki.hiwonder.com/projects/TonyPi/en/latest/docs/1.getting_ready.html", "web", "en"),
            ("Offizielle TonyPi-Dokumentation mit Tutorials (Web, EN, Hiwonder)", "https://wiki.hiwonder.com/projects/TonyPi/en/latest/", "web", "en"),
        ],
    },
    "robosen-optimus-prime": {
        "kanaele": ["Robosen Official"],
        "bilder": [],
        "videos": ["vgBK5-qMOyg", "a0SEYM9jHVg"],
        "katalog": [
            ("Produktseite: Flagship Optimus Prime (Robosen)", "https://www.robosen.com/us/flagship-optimus-prime", "seite"),
        ],
        "anleitungen": [
            ("Benutzerhandbuch Flagship Optimus Prime (PDF, EN, Robosen)", "https://dbx1fvnryss68.cloudfront.net/pdf/ssr/us/Flagship%20Optimus%20Prime%20-%20User%20Manual.pdf", "pdf", "en"),
            ("Schnellstartanleitung Flagship Optimus Prime (Quick Start Guide, PDF, EN, Robosen)", "https://dbx1fvnryss68.cloudfront.net/pdf/ssr/us/Flagship%20Optimus%20Prime%20-%20Quick%20Start%20Guide.pdf", "pdf", "en"),
        ],
    },
    "toyota-cue7": {
        "kanaele": ["Toyota Times Global"],
        "bilder": [],
        "videos": ["LzXpNLcbvYQ", "hzT5RcRbo8U"],
        "katalog": [
            ("Toyota Times: CUE7 vorgestellt", "https://toyotatimes.jp/en/newscast/188.html", "seite"),
            ("Toyota: CUE-Projekt und Guinness-Rekorde", "https://global.toyota/en/mobility/frontier-research/41965744.html", "seite"),
        ],
        "anleitungen": [],
    },
    "x-humanoid-tiangong-ultra": {
        "kanaele": ["TianGong Robotics"],
        "bilder": [],
        "videos": ["-Ytr6VOiojk", "B8DyUJagc2M", "1kAIf0qPA3Q"],
        "katalog": [
            ("Produktseite Tiangong Ultra", "https://www.x-humanoid.com/en/tiangong-ultra", "seite"),
        ],
        "anleitungen": [],
    },
    "honor-lightning": {
        "kanaele": ["HONOR", "UK HONOR"],
        "bilder": [],
        "videos": ["8fNUgniwKYo", "Pq8BxTxomtM", "8DDXhbdYJ6o"],
        "katalog": [],
        "anleitungen": [],
    },
    "booster-k1": {
        "kanaele": ["Booster Robotics"],
        "bilder": [],
        "videos": ["3Jo6dd6hWqk", "Ak-Qj5mnzvE"],
        "katalog": [
            ("Produktseite Booster K1 (mit Datenvergleich)", "https://www.booster.tech/booster-k1/", "seite"),
        ],
        "anleitungen": [
            ("Produkthandbuch Booster K1 – Schnellstart (Web, EN, Booster Docs)", "https://docs.booster.tech/docs/product-manual/k1/getting-started/quick-start/", "web", "en"),
            ("Sicherheits- und Warnhinweise Booster K1 (Web, EN, Booster Docs)", "https://docs.booster.tech/docs/product-manual/k1/getting-started/safety-warnings/", "web", "en"),
        ],
    },
    "sony-aibo": {
        "kanaele": ["aibo", "Sony Electronics"],
        "bilder": [
            ("File:Aibo ERS-1000 - 2.jpg", "aibo ERS-1000 (Japan, 2018)"),
            ("File:Aibo ichigo 03.jpg", "aibo ERS-1000 in der Sonderedition „Strawberry Milk“ (2022)"),
        ],
        "videos": ["KUHrgTNthiQ", "My9G0JcitPw", "oGo0TwNXXuo"],
        "katalog": [
            ("Offizielle Seite: aibo (Sony USA)", "https://us.aibo.com/", "seite"),
            ("Technische Daten aibo ERS-1000", "https://us.aibo.com/feature/spec.html", "seite"),
        ],
        "anleitungen": [
            ("Hilfe-Handbuch aibo ERS-1000 (Help Guide, PDF, EN, Sony)", "https://helpguide.sony.net/aibo/ers1000/v1/en/print.pdf", "pdf", "en"),
            ("Hilfe-Handbuch aibo ERS-1000 (Help Guide, Web, EN, Sony)", "https://helpguide.sony.net/aibo/ers1000/v1/en/index.html", "web", "en"),
        ],
    },
    "petoi-bittle-x": {
        "kanaele": ["PetoiCamp"],
        "bilder": [],
        "videos": ["bvZ3PwpkvzU", "Gr-TjaxvzA0"],
        "katalog": [
            ("Produktseite: Bittle X V2 (Petoi-Shop)", "https://www.petoi.com/products/petoi-robot-dog-bittle-x-voice-controlled", "seite"),
            ("Technische Daten Bittle X", "https://www.petoi.com/pages/bittle-x-robot-dog-with-arm-specifications", "seite"),
        ],
        "anleitungen": [
            ("Schnellstartanleitung Bittle X V2 (Quick Start Guide, Web, EN, Petoi)", "https://guide.petoi.com/product/bittle-x-v2/quick-start-guide", "web", "en"),
            ("Benutzerhandbuch Bittle X V2 (Web, EN, Petoi Guide)", "https://guide.petoi.com/product/bittle-x-v2", "web", "en"),
        ],
    },
    "abb-irb-6700": {
        "kanaele": ["ABB Robotics"],
        "bilder": [],
        "videos": ["y_TiZziMoWA", "dJVzoWn2z9U", "YgbFIyMUMaE"],
        "katalog": [
            ("Produktseite IRB 6750S (neue Generation)", "https://www.abb.com/global/en/areas/robotics/products/robots/articulated-robots/large-robots/irb-6750s", "seite"),
            ("Datenblatt IRB 6700 (Erstversion)", "https://library.e.abb.com/public/a2698bc8d34a36a048257d4000330712/IRB_6700_EN.pdf", "pdf"),
        ],
        "anleitungen": [
            ("Produkthandbuch IRB 6700 (Product Manual 3HAC044266-001: Installation, Wartung, Reparatur; PDF, EN, ABB)", "https://library.e.abb.com/public/a128082ff9a940b688df57bc9cdba26e/3HAC044266%20PM%20IRB%206700-en.pdf", "pdf", "en"),
        ],
    },
    "amazon-vulcan": {
        "kanaele": ["Amazon News"],
        "bilder": [],
        "videos": ["2X4CU3jmw-g", "WStK9HNn8c8"],
        "katalog": [
            ("Amazon-Artikel: Vulcan, der Roboter mit Tastsinn", "https://www.aboutamazon.com/news/operations/amazon-vulcan-robot-pick-stow-touch", "seite"),
        ],
        "anleitungen": [],
    },
    "sony-ace": {
        "kanaele": ["ARCHIVED - Sony AI"],
        "bilder": [],
        "videos": ["FrGq8ltb-_E", "8AGAnb4-HbM", "RbuRkje9dTg"],
        "katalog": [
            ("Projektseite Ace (Sony AI)", "https://ace.ai.sony/", "seite"),
            ("Sony AI: Ace gegen Profispieler", "https://ai.sony/archive/what-happened-after-the-nature-paper-ace-vs.-professional-players", "seite"),
        ],
        "anleitungen": [],
    },
    "pudu-bellabot-pro": {
        "kanaele": ["Pudu Robotics"],
        "bilder": [
            ("File:BellaBot.jpg", "BellaBot (Standardmodell, Vorgänger der Pro-Version) in einem Supermarkt in Polen, 2024"),
            ("File:Serving robots \"BellaBot\" (52139754346).jpg", "BellaBot (Standardmodell) in einem Restaurant in Japan, 2022"),
        ],
        "videos": ["C6mDHR-e8mw", "yy6l-am8VQA", "rmN6_dDettc"],
        "katalog": [
            ("Produktseite BellaBot Pro", "https://www.pudurobotics.com/en/products/bellabotpro", "seite"),
        ],
        "anleitungen": [
            ("Benutzerhandbuch BellaBot Pro (PDF, mehrsprachig, Pudu Academy)", "https://resource-wangsu.helplook.net/docker_production/nqpdhq/article/2ByanRUk/attachments/BellaBot_Pro_User_Manual-multilanguage.pdf", "pdf", "en"),
            ("Bedienungsanleitung BellaBot Pro (Web, EN, Pudu Academy)", "https://academy.pudutech.com/en/docs/BellaBot-Pro-Operation-Guide", "web", "en"),
        ],
    },
    "keenon-dinerbot-t10": {
        "kanaele": ["KEENON ROBOTICS"],
        "bilder": [],
        "videos": ["khnZ4v-5Lqg", "Sy4m75aJ9Pc", "2bUUkzk3qlQ"],
        "katalog": [
            ("Produktseite DINERBOT T10", "https://www.keenon.com/en/product/T10", "seite"),
        ],
        "anleitungen": [
            ("Produkthandbuch DINERBOT T10 (Web, EN, KEENON Docs Center)", "https://doc.keenonrobot.com/dashboard/en/h8ec9gwrqos94to6mob7qqi9", "web", "en"),
            ("Dokumentationsübersicht T10: Bedien-, Wartungs- und App-Handbücher (Web, EN, KEENON Docs Center)", "https://doc.keenonrobot.com/dashboard/en/foods/t10", "web", "en"),
        ],
    },
    "bear-robotics-servi-plus": {
        "kanaele": ["Bear Robotics, Inc."],
        "bilder": [],
        "videos": ["i-71YK0FJA4", "ZnIhjOCJOYI", "wITq_1tWfgE"],
        "katalog": [
            ("Produktseite Servi Plus", "https://www.bearrobotics.ai/servi-plus", "seite"),
            ("Broschüre Bear Robotics 2025 (alle Produkte)", "https://www.bearrobotics.ai/s/Bear_Trifold_Brochure_2025_Online.pdf", "pdf"),
        ],
        "anleitungen": [
            ("Support-Seite Servi Plus mit Bedienungsanleitung, Kurzanleitung und Wartungsleitfaden (Web, JA, SoftBank Robotics Japan – offizieller Vertriebspartner)", "https://jp.softbankrobotics.com/support/serviplus/", "web", "ja"),
        ],
    },
    "relay-robotics-relay": {
        "kanaele": ["Relay Robotics"],
        "bilder": [],
        "videos": ["2BRQy9j4wmE", "WwJJTZyjdvU", "kOp1VCGrBbM"],
        "katalog": [
            ("Produktseite Relay für Hotels", "https://relayrobotics.com/relay-delivery-robots-for-hotels", "seite"),
        ],
        "anleitungen": [
            ("Entwickler-Dokumentation Relay-Roboter-API (ROC 2.2) (Web, EN, Relay Robotics/Savioke)", "https://docs.relayrobotics.com/api-2.2/", "web", "en"),
        ],
    },
    "keyi-loona": {
        "kanaele": ["LOONA PETBOT"],
        "bilder": [],
        "videos": ["5BUa8lGpREY"],
        "katalog": [
            ("Produktseite: Loona (KEYi Tech)", "https://keyirobot.com/products/loona", "seite"),
        ],
        "anleitungen": [
            ("Offizielles Loona Support Center (Hilfeseite, Web, EN, KEYi Tech)", "https://supportcenter.keyirobot.com/en/", "web", "en"),
            ("Häufige Fragen und Hilfe zu Loona (FAQ, Web, EN, KEYi Tech)", "https://keyirobot.com/blogs/user-faqs-loona", "web", "en"),
        ],
    },
    "makeblock-mbot2": {
        "kanaele": ["xTool Education"],
        "bilder": [
            ("File:Mbot2 with box.jpg", "mBot2 mit Originalverpackung (2022)"),
            ("File:Mbot2 front.jpg", "mBot2 von vorne mit Ultraschallsensor (2022)"),
        ],
        "videos": ["uxpoP175mOU", "iFpl6nLUF84"],
        "katalog": [
            ("Produktseite: mBot2 (Makeblock)", "https://www.makeblock.com/pages/mbot2-coding-robot", "seite"),
            ("Shop: mBot2", "https://www.makeblock.com/products/buy-mbot2", "seite"),
        ],
        "anleitungen": [
            ("Hilfe-Center mBot2/mBot Neo: Anleitungen, Firmware, Fehlerbehebung (Web, EN, Makeblock)", "https://support.makeblock.com/hc/en-us/sections/1500001036301-mBot-Neo-mBot2", "web", "en"),
            ("Aufbauanleitung mBot2/mBot Neo (Web, EN, Makeblock Help Center)", "https://support.makeblock.com/hc/en-us/articles/1500006253942-Assemble-mBot-Neo-mBot2", "web", "en"),
        ],
    },
    "groove-x-lovot": {
        "kanaele": ["LOVOT OFFICIAL"],
        "bilder": [
            ("File:223 MNACTEC, exposició Robots, robòtica per a la llar, LOVOT, Buddy, Moxie i Aibo.jpg", "LOVOT (links, frühere Generation) in der Ausstellung „Robots“ im mNACTEC Terrassa, 2026"),
        ],
        "videos": ["bIeHvf_fb_g", "KRF8JkQSbu0", "PoxdaQzdx3I"],
        "katalog": [
            ("Offizielle Seite: LOVOT", "https://lovot.life/en/", "seite"),
            ("Technik und Datenblatt LOVOT 3.0", "https://lovot.life/en/technology/", "seite"),
        ],
        "anleitungen": [
            ("LOVOT Web-Bedienungsanleitung (Webマニュアル, Web, JA, GROOVE X)", "https://help.lovot.life/", "web", "ja"),
            ("Häufige Fragen zu LOVOT (FAQ, Web, EN, GROOVE X)", "https://lovot.life/en/faq/", "web", "en"),
        ],
    },
    "robotis-turtlebot3": {
        "kanaele": ["ROBOTIS"],
        "bilder": [
            ("File:Turtlebot 3 burger.jpg", "TurtleBot3 Burger beim Abfahren einer Bahn (2019)"),
            ("File:TurtleBot3 Burger.jpg", "TurtleBot3 Burger (2020)"),
        ],
        "videos": ["9OC3J53RUsk", "r3oNIWex8a0"],
        "katalog": [
            ("Handbuch/Datenblatt: TurtleBot3 (ROBOTIS e-Manual)", "https://emanual.robotis.com/docs/en/platform/turtlebot3/features/", "seite"),
            ("Shop: TurtleBot3 Burger (ROBOTIS US)", "https://robotis.us/products/turtlebot-3-burger-rpi4-4gb-us", "seite"),
        ],
        "anleitungen": [
            ("Schnellstartanleitung TurtleBot3 (Quick Start Guide, ROBOTIS e-Manual, Web, EN)", "https://emanual.robotis.com/docs/en/platform/turtlebot3/quick-start/", "web", "en"),
            ("Hardware-Aufbau TurtleBot3 mit Montageanleitung (ROBOTIS e-Manual, Web, EN)", "https://emanual.robotis.com/docs/en/platform/turtlebot3/hardware_setup/", "web", "en"),
        ],
    },
    "tennibot-partner-v2": {
        "kanaele": ["Tennibot"],
        "bilder": [],
        "videos": ["0GGxlmNoG3E", "FzG4XCIsO5U"],
        "katalog": [
            ("Produktseite Partner V2", "https://www.tennibot.com/tennis/ball-machine/", "seite"),
        ],
        "anleitungen": [
            ("Benutzerhandbuch Tennibot Partner: Einrichtung, App, Fehlerbehebung (Web, EN, Tennibot)", "https://www.tennibot.com/support/partnermanual/", "web", "en"),
            ("Support- und Hilfeseite Tennibot Partner (Web, EN, Tennibot)", "https://www.tennibot.com/support/help/", "web", "en"),
        ],
    },
    "medtronic-hugo": {
        "kanaele": ["Medtronic Surgical", "Medtronic"],
        "bilder": [],
        "videos": ["bpMvKfUl_y0", "y1uOn0VcL3s"],
        "katalog": [
            ("Produktseite Hugo RAS", "https://www.medtronic.com/covidien/en-us/robotic-assisted-surgery/hugo-ras-system.html", "seite"),
        ],
        "anleitungen": [
            ("Service- und Supportseite Hugo RAS System (Web, EN, Medtronic)", "https://www.medtronic.com/en-us/healthcare-professionals/specialties/surgical-robotics/hugo-robotic-assisted-surgery/services-and-support.html", "web", "en"),
        ],
    },
    "cmr-surgical-versius": {
        "kanaele": ["CMR Surgical"],
        "bilder": [
            ("File:Quirófano Inteligente de Xoco.jpg", "Versius-Roboterarme (Modellreihe, Version nicht angegeben) bei einer Gallenblasen-OP, Krankenhaus Xoco, Mexiko-Stadt 2026"),
        ],
        "videos": ["A3GAIVSkVwE", "KX9PyaHjfgo", "g3VL8U4fU8Y"],
        "katalog": [
            ("Produktseite Versius", "https://www.cmrsurgical.com/versius", "seite"),
        ],
        "anleitungen": [
            ("Benutzerhandbücher und Gebrauchsanweisungen Versius (Online-Portal mit Sprachauswahl inkl. Deutsch, Web, EN, CMR Surgical)", "https://cmrsurgical.com/versius/training/user-manuals", "web", "en"),
        ],
    },
    "stryker-mako-4": {
        "kanaele": ["Stryker", "Stryker's clinical solutions"],
        "bilder": [],
        "videos": ["Ae0_iRseA1I", "uhB6-iF5ijs"],
        "katalog": [
            ("Produktseite Mako SmartRobotics / Mako 4", "https://www.stryker.com/us/en/joint-replacement/systems/Mako_SmartRobotics_Overview.html", "seite"),
            ("Broschüre Mako Total Knee (klinische Zusammenfassung)", "https://www.stryker.com/content/dam/commercial/usa/joint-replacement/met/JR-MTKA-BROC-2755300-EN_US.pdf", "pdf"),
        ],
        "anleitungen": [],
    },
    "distalmotion-dexter": {
        "kanaele": ["Distalmotion"],
        "bilder": [],
        "videos": ["baiSMka00x8", "ZmAlSEGf-Ak"],
        "katalog": [
            ("Produktseite Dexter", "https://www.distalmotion.com/dexter", "seite"),
        ],
        "anleitungen": [
            ("Elektronische Gebrauchsanweisungen Dexter (eIFU-Portal, Web, EN, Distalmotion)", "https://manuals.dexter.surgery/All/", "web", "en"),
        ],
    },
    "medicaroid-hinotori": {
        "kanaele": ["Medicaroid Europe GmbH"],
        "bilder": [],
        "videos": ["wpUJqdWRnM0", "1h17p3GeULM"],
        "katalog": [
            ("Produktseite hinotori", "https://www.medicaroid.com/en/product/hinotori/", "seite"),
        ],
        "anleitungen": [
            ("Gebrauchsinformation hinotori (添付文書, Hinweisseite mit Bezug über PMDA, Web, JA, Medicaroid)", "https://www.medicaroid.com/product/hinotori/document.html", "web", "ja"),
            ("Service und Support hinotori (Web, JA, Medicaroid)", "https://www.medicaroid.com/product/hinotori/service.html", "web", "ja"),
        ],
    },
    "microport-toumai": {
        "kanaele": ["MicroPort MedBot", "MicroPort"],
        "bilder": [],
        "videos": ["_QK50yLPykk", "JPRoUHR99SU", "AWakG0x-i1U"],
        "katalog": [
            ("Produktseite Toumai (MicroPort MedBot)", "https://www.medbotsurgical.com/en/patientcare/robot/miniaowaike", "seite"),
        ],
        "anleitungen": [],
    },
    "lifeward-rewalk-7": {
        "kanaele": ["Lifeward", "Lifeward Germany"],
        "bilder": [],
        "videos": ["gWEDF6Mx5WA", "HcvZ2foUXKU"],
        "katalog": [
            ("Produktseite ReWalk Personal Exoskeleton", "https://golifeward.com/products/rewalkpersonal-exoskeleton/", "seite"),
        ],
        "anleitungen": [
            ("Indikationen und Kontraindikationen ReWalk 7 (offizielle Patienten-/Anwenderinformation, PDF, EN, Lifeward)", "https://rewalk-robotics.canto.com/direct/document/vd2iedobsl56heaqv2b4fspb7k/HIiYGmZetWlKGo5qKGk8S8I-PjM/original?content-type=application%2Fpdf&name=ReWalk+7+Indications+and+Contraindications.pdf", "pdf", "en"),
            ("Trainingsunterlagen ReWalk-Exoskelett für Therapeuten und Anwender (Web, EN, Lifeward)", "https://golifeward.com/resource/rewalk-exoskeleton-training-resources-2/", "web", "en"),
        ],
    },
    "wandercraft-eve": {
        "kanaele": ["Wandercraft"],
        "bilder": [],
        "videos": ["4a_l2U_fods", "U_VggXilFj0"],
        "katalog": [
            ("Produktseite Eve", "https://www.wandercraft.eu/eve", "seite"),
            ("Indikationen (Eve, Atalante X)", "https://www.wandercraft.eu/indications-for-use", "seite"),
        ],
        "anleitungen": [],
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
        if rid not in AUSWAHL and rid in alt:   # von Hand ergänzte Roboter unverändert behalten
            medien[rid] = alt[rid]
            continue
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
        # von Hand ergänzte Fotos (z.B. Flickr) behalten
        bilder += [b for b in alt.get(rid, {}).get("bilder", []) if b.get("manuell")]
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
        for titel, url, fmt, sprache in a.get("anleitungen", []):
            ok = pruefe_url(url, "pdf" if fmt == "pdf" else "seite")
            if ok is not None:
                katalog.append({"typ": "anleitung", "titel": titel, "url": url, "format": fmt,
                                "sprache": sprache, "geprueft": ok})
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
    nanl = sum(1 for m in medien.values() if any(k["typ"] == "anleitung" for k in m["katalog"]))
    log(f"Fertig: {MEDIEN_JS}  – Bilder: {nb}, Videos: {nv}, PDF: {npdf}, Anleitung: {nanl} von {len(medien)} Robotern")


if __name__ == "__main__":
    main()
