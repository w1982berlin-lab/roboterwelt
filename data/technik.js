window.ROBOT_TECH_STAND = "2026-12-29";
window.ROBOT_TECH = {
 "tesla-optimus": {
  "aktoren": "Von Tesla selbst entwickelte elektrische Aktoren: 6 Aktortypen (3 Rotations- und 3 Linearaktoren) für 28 Körper-Freiheitsgrade; Finger und Daumen per Seilzug (mit Federn) angetrieben; ab Gen 2 von Tesla entwickelte Aktoren und Sensoren mit Kraft-/Drehmomenterfassung, Nacken mit 2 Freiheitsgraden",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": 2300,
  "akku_spannung_v": 52,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Tesla-eigener Rechner auf Basis der FSD/Autopilot-KI (gleiches KI-System wie in den Autos); Chip-Details für die Serienversion nicht veröffentlicht",
  "kameras": "Nur Kameras (Vision-only, wie FSD); Anzahl nicht veröffentlicht",
  "sensoren": [
   "Kameras (Vision-only)",
   "Kraft-/Drehmomentsensoren in den Aktoren (ab Gen 2)"
  ],
  "software": "End-to-End-Neuronale Netze aus der FSD-Entwicklung; Navigation über Belegungsraster (Occupancy Grids)",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Akku (2,3 kWh, 52 V), 28 Körper-Freiheitsgrade und Aktortypen stammen von der Prototyp-Präsentation am AI Day 2022; Hand mit 11 Freiheitsgraden (Gen 2, 2023), neue Hand mit 22 Freiheitsgraden (Nov. 2024). Für die Serienversion (Fertigungsstart Fremont 2026) und V3 hat Tesla keine Datenblätter veröffentlicht.",
  "quellen": [
   {
    "titel": "IEEE Spectrum: Tesla's Optimus robot (AI Day 2022)",
    "url": "https://spectrum.ieee.org/tesla-optimus-robot",
    "art": "Fachartikel"
   },
   {
    "titel": "Engadget: Tesla's latest Optimus robot can handle an egg (Gen 2)",
    "url": "https://www.engadget.com/teslas-latest-optimus-robot-can-handle-an-egg-without-breaking-it-154610781.html",
    "art": "Fachartikel"
   },
   {
    "titel": "Wikipedia: Optimus (robot)",
    "url": "https://en.wikipedia.org/wiki/Optimus_(robot)",
    "art": "Fachartikel"
   },
   {
    "titel": "Tesla Q3 2026 Update (Optimus-Produktionsstart Fremont)",
    "url": "https://assets-ir.tesla.com/tesla-contents/IR/TSLA-Q3-2026-Update.pdf",
    "art": "Herstellerseite"
   }
  ]
 },
 "figure-03": {
  "aktoren": "Elektrische Aktoren, bei Figure selbst entwickelt und in BotQ gefertigt (über 10 Aktor-Varianten/SKUs); gegenüber Figure 02 doppelte Geschwindigkeit und höhere Drehmomentdichte (Nm/kg)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": 2300,
  "akku_spannung_v": null,
  "akku_chemie": "Lithium-Ionen-Zellen (eigenes F.03-Akkupack, strukturell im Torso integriert)",
  "ladezeit_h": null,
  "akku_wechselbar": false,
  "rechner": null,
  "kameras": "Kopfkameras (Stereo, neue Architektur mit doppelter Bildrate, 1/4 Latenz, 60 % breiterem Sichtfeld je Kamera) plus je eine Weitwinkel-Kamera in jeder Handfläche",
  "sensoren": [
   "Taktile Fingerspitzensensoren (Eigenentwicklung, ab ca. 3 g Kraft)",
   "Handflächenkameras",
   "Propriozeption aller Gelenke",
   "Mikrofon (neu positioniert)",
   "Akku-BMS mit Temperatur-/Spannungsüberwachung"
  ],
  "software": "Helix (Vision-Language-Action-KI, System 0/1/2; S0-Ganzkörperregler mit 1 kHz); eigenes Field-Service-Management und Diagnose-/Alarmsystem",
  "schnittstellen": "10 Gbit/s mmWave-Datenübertragung (Flotten-Upload); induktives Laden über Spulen in den Füßen (2 kW); Seitendisplays zur Identifikation",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Druckguss-, Spritzguss- und Stanzteile; Akkugehäuse aus Stahlblech und Aluminium-Druckguss; außen Mehrzonen-Schaumstoff und waschbare Textilhülle",
  "zertifizierungen": "Akku: UN38.3 und UL 2271 (laut Hersteller)",
  "wartung": "Textilhülle ohne Werkzeug abnehmbar und waschbar; Laufzeit 5 h bei Spitzenleistung; 2-kW-Schnellladen mit aktiver Akkukühlung; jedes Gerät durchläuft über 80 Endprüfungen und Burn-in; Diagnose- und Alarmsystem zur Fehlerursachenanalyse, Software-‚Fallback-Ladders‘ bei nicht kritischen Fehlern; Flotten-Updates und Rückrufprozesse",
  "hinweis": "Figure veröffentlicht keine Gelenkanzahl, Drehmomente, Rechner oder Akkuspannung; Ladezeit nicht angegeben (nur 2 kW Ladeleistung).",
  "quellen": [
   {
    "titel": "Introducing Figure 03",
    "url": "https://www.figure.ai/news/introducing-figure-03",
    "art": "Herstellerseite"
   },
   {
    "titel": "F.03 Battery Development",
    "url": "https://www.figure.ai/news/f-03-battery-development",
    "art": "Herstellerseite"
   },
   {
    "titel": "Ramping Figure 03 Production",
    "url": "https://www.figure.ai/news/ramping-figure-03-production",
    "art": "Herstellerseite"
   },
   {
    "titel": "Helix 02",
    "url": "https://www.figure.ai/news/helix-02",
    "art": "Herstellerseite"
   },
   {
    "titel": "Figure 03 Produktseite",
    "url": "https://www.figure.ai/figure",
    "art": "Herstellerseite"
   }
  ]
 },
 "boston-dynamics-atlas": {
  "aktoren": "Eigenentwickelte elektrische Aktoren (laut Hersteller 2- bis 5-mal leistungsstärker als zukaufbare); nur zwei Motor-/Aktortypen für alle Gelenke, Gelenke endlos drehbar; passiv über Kühlrippen gekühlt (kein Lüfter an den Aktoren)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": 1.5,
  "akku_wechselbar": true,
  "rechner": "Eigener Kopfrechner von Boston Dynamics (‚Computer auf einem Hals‘, wasserdicht); Chip nicht offiziell im Datenblatt genannt",
  "kameras": "Mehrere Kameras rund um den Kopf für 360°-Rundumsicht (Stereo-Kamerapaar vorn im Kopf sichtbar)",
  "sensoren": [
   "Taktile Sensoren in Fingern und Handfläche",
   "360°-Kamerasicht",
   "Personen- und Fahrzeugerkennung (Sicherheitssystem)",
   "Barcode-Scanner (Workflow-Integration)",
   "RFID (Workflow-Integration)"
  ],
  "software": "Boston Dynamics Orbit (Flottenmanagement, Anbindung an MES/WMS; SOC2 Type II, Cloud/On-Prem/VM); Betriebsarten autonom, VR-Teleoperation, Tablet-Steuerung; KI: Large Behavior Models",
  "schnittstellen": "Integration über Orbit an MES/WMS und andere Systeme; Barcode- und RFID-Anbindung; Ladeanschluss 110 V (220 V optional)",
  "schutzklasse": "IP67",
  "reichweite_mm": 2300,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "-20 bis 40 °C",
  "material": null,
  "zertifizierungen": null,
  "wartung": "Modulare Bauteile, im Feld austauschbar; alle Gliedmaßen in unter 5 Minuten wechselbar; linke/rechte Arme und Beine baugleich (wenige Ersatzteiltypen); Selbstreparatur-Zertifizierung für Kunden-Instandhaltung; Akku-Selbstwechsel in 3 min (zwei Akkus, 24/7-Betrieb); Laufzeit 4 h (2 h bei schwerem Heben); nur ein Lüfter (im Kopf); abwaschbar dank IP67",
  "hinweis": "Werte aus dem Datenblatt Rev. 10/2026; die Produktseite nennt abweichend -20 bis 45 °C Betriebstemperatur. Akku-Kapazität, Spannung und Rechner-Chip sind nicht veröffentlicht.",
  "quellen": [
   {
    "titel": "Atlas Spezifikationsblatt (Rev. 10/15/2026)",
    "url": "https://bostondynamics.com/wp-content/uploads/2026/01/atlas-spec-sheet.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "Atlas Broschüre mit Spezifikationen",
    "url": "https://bostondynamics.com/wp-content/uploads/2026/01/atlas-brochure.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "Atlas Produktseite",
    "url": "https://bostondynamics.com/products/atlas/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Enterprise Robotics, Redefined (Blog)",
    "url": "https://bostondynamics.com/blog/enterprise-robotics-redefined/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Webinar: Form & Function of Enterprise Humanoid Design (Transkript)",
    "url": "https://bostondynamics.com/webinars/form-function-enterprise-humanoid-design/",
    "art": "Herstellerseite"
   }
  ]
 },
 "agility-digit": {
  "aktoren": "Elektrische Aktoren mit eigenen (proprietären) Zykloidgetrieben statt Quasi-Direktantrieb; Drehmomentregelung über den Motorstrom; kleiner Knöchelmotor mit nachgiebiger Ferse fängt Stöße ab, große Kniemotoren tragen die Last; wechselbare Greifer (End-Effektoren)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "NVIDIA IGX Thor mit Halos-Sicherheitsframework (Haupt- und abgeschottete Sicherheitsrechnung); Rechnerbox oben am Torso/Rucksack, austauschbar",
  "kameras": null,
  "sensoren": [
   "Sicherheitsgerichtete Sensoren in Schutzgehäusen",
   "KI-basierte Personenerkennung",
   "Licht- und Tonsignale zur Anzeige der Bewegungsabsicht"
  ],
  "software": "Agility Arc (Cloud-Flottenorchestrierung und Workflow-Integration); Flottenmanagement-Software mit Anbindung an AMR, WMS, WES, MES; KI-Steuerung (Physical AI) und eigenes Sicherheitssystem auf separatem Sicherheitsrechner",
  "schnittstellen": "Netzwerkanbindung an Agility Arc (Cloud); Integration mit AMR/WMS/WES/MES; Sicherheitsfunktionen arbeiten ohne Netzverbindung",
  "schutzklasse": null,
  "reichweite_mm": 2200,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Blech- und Gussteile für Großserienfertigung (laut Hersteller)",
  "zertifizierungen": "Ziel: Sicherheits-Performance-Level d nach ISO 13849-1; Mitarbeit an ANSI/A3 TR R15.108 (noch keine Zertifizierung gemeldet)",
  "wartung": "Akku als regelmäßiges Wartungsteil schnell tauschbar (ausgelegt auf ein Jahr alten Akku in heißer Umgebung); Rechnerbox oben am Torso einzeln aufrüstbar; Lauf-/Ladeverhältnis 10:1, 20 h Arbeit pro 24 h; Flottenkalibrierung je Roboter (Motorkonstante, Massen); Vorgänger Digit 4 sammelte über 65.000 Betriebsstunden",
  "hinweis": "Digit 5 ist laut Hersteller noch in Entwicklung; alle Werte sind vorläufig (Vorserie). Gewicht laut Mitgründer Hurst 129 kg; 9 min Ladezeit wurde nur in einer Leserfrage genannt, nicht als offizielle Angabe. Detail-Datenblatt nur nach Registrierung.",
  "quellen": [
   {
    "titel": "Digit 5 Produktseite",
    "url": "https://www.agilityrobotics.com/solutions/digit-5",
    "art": "Herstellerseite"
   },
   {
    "titel": "Jonathan Hurst answers your questions about building Digit 5",
    "url": "https://www.agilityrobotics.com/content/jonathan-hurst-answers-your-questions-about-building-digit-5",
    "art": "Herstellerseite"
   },
   {
    "titel": "Prototype to Mass Production",
    "url": "https://www.agilityrobotics.com/content/prototype-to-mass-production",
    "art": "Herstellerseite"
   },
   {
    "titel": "Agility unveils Digit 5, a safety-conscious humanoid (TechTarget)",
    "url": "https://www.techtarget.com/news/Agility-unveils-Digit-5-a-safety-conscious-humanoid/834014/",
    "art": "Fachartikel"
   }
  ]
 },
 "1x-neo": {
  "aktoren": "1X Tendon Drive (Seilzug-/Sehnenantrieb mit Elektromotoren): Drehmomentgenauigkeit 2 %, 95 % rücktreibbar; Freiheitsgrade: Hände 2×22, Arme 2×7, Nacken 3, Wirbelsäule 2, Beine 2×6",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": 842,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "1X NEO Cortex auf Basis NVIDIA Jetson Thor (bis 2.070 FP4-TFLOPS)",
  "kameras": "2× 8,85-MP-Stereo-Fisheye-Kameras mit 90 Hz",
  "sensoren": [
   "Stereo-Fisheye-Kameras (2× 8,85 MP, 90 Hz)",
   "4 Beamforming-Mikrofone",
   "Drehmomenterfassung in den Sehnenantrieben (2 % Genauigkeit)"
  ],
  "software": "1X-KI-Modelle auf NEO Cortex; Steuerung per Sprache/App; bei Bedarf Fernsteuerung (Teleoperation) durch 1X-Mitarbeiter",
  "schnittstellen": "WLAN, Bluetooth, 5G",
  "schutzklasse": "Hände IP68, Körper IP44",
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": 0.1,
  "betriebstemperatur": null,
  "material": "Weicher Körper mit eigener Gitter-Polymerstruktur (lattice polymer), maschinenwaschbarer Nylon-Anzug; Kopfaufprall-Kriterium HIC < 250",
  "zertifizierungen": null,
  "wartung": "Antriebe ausgelegt auf 2.000.000 nominale Lastzyklen, Austausch beim Service innerhalb eines Tages; Schnellladen: 6 min Laden je Stunde Laufzeit (Laufzeit 4 h); Anzug abnehmbar und waschbar; Betriebsgeräusch 22 dB; 3-stufige Lautsprecher in Becken und Brust",
  "hinweis": "Wiederholgenauigkeit 0,1 mm ist die Herstellerangabe für die Aktorik (kein Industriearm-Messwert nach ISO 9283). Akkuspannung und Chemie nicht veröffentlicht.",
  "quellen": [
   {
    "titel": "NEO Produktseite mit Spezifikationen",
    "url": "https://www.1x.tech/neo",
    "art": "Herstellerseite"
   }
  ]
 },
 "apptronik-apollo": {
  "aktoren": "Eigene patentierte elektrische Aktoren mit über 90 % Energieeffizienz, auf Serienfertigung und robuste Lieferkette ausgelegt; modularer Aufbau (Oberkörper wahlweise auf Beinen, Radbasis oder stationär)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": null,
  "kameras": null,
  "sensoren": [
   "Objekterkennung für konfigurierbare Sicherheitszonen (Perimeter- und Aufprallzone)"
  ],
  "software": "Apollo-Plattform: Artemis (Intelligenz und Koordination), Fleet Connect (Betriebs-/Flottenmanagement); KI-Foundation-Models mit Google DeepMind; Point-and-Click-Steuerung",
  "schnittstellen": "LED-Mund, Beleuchtung, Sprachausgabe und Brustdisplay für Status/Aufgabenfortschritt; Integration in Lager- und Produktionssysteme über die Software-Suite",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Wechselbare Akkus (Hot-Swap) für Betrieb 7 Tage × 22 Stunden; Apollo 1: 4 h Laufzeit je Akkupack, alternativ Laden am Kabel oder Dauerbetrieb mit Kabel (Tether); Sicherheitszonen: Bewegung stoppt sofort, wenn sich Objekte in der Aufprallzone bewegen",
  "hinweis": "Apptronik veröffentlicht für Apollo 2 keine Zahlenwerte; Laufzeit 4 h je Akku sowie 1,73 m / 73 kg / 25 kg gelten für Apollo 1.",
  "quellen": [
   {
    "titel": "Apollo 2 Produktseite",
    "url": "https://apptronik.com/apollo/apollo-2",
    "art": "Herstellerseite"
   },
   {
    "titel": "Apollo (1. Generation) Produktseite, Archivkopie 2025",
    "url": "https://web.archive.org/web/2025id_/https://apptronik.com/apollo",
    "art": "Herstellerseite"
   }
  ]
 },
 "unitree-g1": {
  "aktoren": "Niederträgheits-Innenläufer-PMSM (Permanentmagnet-Synchronmotoren) als Gelenkmotoren, Industrie-Kreuzrollenlager am Gelenkausgang, Doppel-Encoder je Gelenk, hohle Kabelführung durch alle Gelenke, lokale Luftkühlung",
  "aktoren_anzahl": 23,
  "max_drehmoment_nm": 90,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": "Lithium-Akku, 13 Zellen in Reihe (13S), 9000 mAh, Smart-Akku mit Schnellverschluss",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "8-Kern-Hochleistungs-CPU (Basis); bei G1 EDU zusätzlich NVIDIA Jetson Orin als Hochleistungs-Rechenmodul",
  "kameras": "1 Tiefenkamera Intel RealSense D435i im Kopf (vertikales Sichtfeld ca. 55°)",
  "sensoren": [
   "3D-LiDAR Livox MID-360 im Kopf (360° horizontal, bis 59° vertikal)",
   "Tiefenkamera Intel RealSense D435i",
   "4-Mikrofon-Array mit Rausch- und Echounterdrückung",
   "Doppel-Encoder in den Gelenken",
   "optional (EDU): taktile Sensorarrays in der Dex3-1-Hand (9 Sensorfelder, 10–2500 g)"
  ],
  "software": "Unitree Explore App, OTA-Updates; G1 EDU mit Sekundärentwicklung (SDK, Entwicklerhandbuch im Unitree-Dokumentationszentrum); Bewegungssteuerung per Imitations- und Reinforcement-Learning; Unitree SDK2 (C++, auf CycloneDDS, Ubuntu 20.04, aarch64/x86_64)",
  "schnittstellen": "WLAN Wi-Fi 6, Bluetooth 5.2 (BLE zur WLAN-Einrichtung per App), LoRaWAN-Funkverbindung zur Handfernbedienung, WebRTC-Signalserver (HTTP-Port 9991)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "0 bis 40 °C",
  "material": null,
  "zertifizierungen": "FCC Part 15 (Klasse B) laut Handbuch; ANATEL-Funkhinweis (Brasilien)",
  "wartung": "Nicht staub- und wasserdicht. Vor/nach jedem Einsatz Checkliste: Gehäuse, Kamera- und LiDAR-Optik, Schrauben an Gelenkverbindern und Akku-Verriegelung, Lüfter-Ein-/Auslass frei, Lüftergeräusch, Fußpolster (bei Schaden tauschen), Akku-Schnittstelle und -Gehäuse. Akku nur ausgebaut laden, nicht über 40 °C lagern, bei <30 % auf 70 % nachladen. Garantie 8 Monate (EDU 18 Monate); Ersatzteile über Unitree-Kundendienst.",
  "hinweis": "Werte für das Basismodell G1. G1 EDU: 23–43 Freiheitsgrade, 120 Nm Kniemoment, Jetson Orin, optionale Dex3-1-Hand. Ladegerät 54 V / 5 A; Akku-Wh nicht angegeben.",
  "quellen": [
   {
    "titel": "Unitree G1 – Produktseite mit Spezifikationstabelle",
    "url": "https://www.unitree.com/g1",
    "art": "Herstellerseite"
   },
   {
    "titel": "Unitree G1 User Manual (online)",
    "url": "https://marketing.unitree.com/article/en/G1/User_Manual.html",
    "art": "Handbuch"
   },
   {
    "titel": "Unitree SDK2 auf GitHub – Beispiele u. a. für G1, H1, H2, R1, B2, Go2",
    "url": "https://github.com/unitreerobotics/unitree_sdk2/tree/main/example",
    "art": "Herstellerseite"
   }
  ]
 },
 "unitree-h2": {
  "aktoren": "Niederträgheits-Innenläufer-PMSM als Gelenkmotoren mit Industrie-Kreuzrollenlagern, lokale Luftkühlung; Bein-Gelenke bis 360 Nm, Arm-Gelenke bis 120 Nm",
  "aktoren_anzahl": 31,
  "max_drehmoment_nm": 360,
  "akku_wh": 972,
  "akku_spannung_v": 75.6,
  "akku_chemie": "Lithium-Akku mit niedrigem Innenwiderstand, 15 Ah, Smart-Akku mit Schnellverschluss",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "PC1: Intel Core i5 (Plattformfunktionen); H2 EDU zusätzlich PC2: Intel Core i7 (eigene Entwicklung) und optional Hochleistungsmodul, z. B. NVIDIA Jetson Thor (2070 TFLOPS, Sparse FP4)",
  "kameras": "Humanoide Binokular-(Stereo-)Kamera mit weitem Sichtfeld im Kopf",
  "sensoren": [
   "Binokular-Weitwinkelkamera im Kopf",
   "Mikrofon-Array mit Hochleistungs-Lautsprecher"
  ],
  "software": "Unitree Explore App, OTA-Updates; H2 EDU mit Sekundärentwicklung (Entwicklerhandbuch im Unitree-Dokumentationszentrum); Unitree SDK2 (C++, auf CycloneDDS, Ubuntu 20.04, aarch64/x86_64)",
  "schnittstellen": "WLAN Wi-Fi 6, Bluetooth 5.2; Schnittstellenfeld am Rücken: 2× Gigabit-Ethernet (RJ45), 7× USB-C (USB 3.0, teils DP 1.4 / PD 3.0), GMSL-Videoeingang (mit optionalem PC3), GXT30-Stromausgänge 54 V/10 A (direkt vom Akku) bzw. 24 V/10 A und 12 V/10 A mit CAN bzw. RS-485, 2 Anschlüsse für Geschickhände (24 V/10 A + RS-485 + USB 2.0)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "0 bis 40 °C",
  "material": "Flugzeug-Aluminium, Titanlegierung und hochfeste technische Kunststoffe",
  "zertifizierungen": "FCC-Erklärung und Industry-Canada-Hinweis im Handbuch; ANATEL-Funkhinweis (Brasilien)",
  "wartung": "Nicht staub- und wasserdicht; bei Langzeitlagerung Akku entnehmen. Checkliste vor/nach Einsatz: Gehäuse, Kameralinse, Gelenke und Verbindungen, Schrauben an Gelenkverbindern und Akku-Verriegelung, Lüfter-Ein-/Auslass, Akku-Schnittstelle. Fußsohlen-Gummi ist tauschbar (8 Schrauben, M4-Innensechskant). Akku nur ausgebaut laden (100–240 V AC). Garantie 8 Monate (EDU 12 Monate).",
  "hinweis": "Werte für H2 (Basis) bzw. H2 EDU; Spannung ist die Maximalspannung des Akkus. Laufzeit ca. 3 h. Die Wächter-Version H2-X ist nicht gesondert erfasst.",
  "quellen": [
   {
    "titel": "Unitree H2 – Produktseite mit Spezifikationstabelle",
    "url": "https://www.unitree.com/H2",
    "art": "Herstellerseite"
   },
   {
    "titel": "Unitree H2 User Manual (online)",
    "url": "https://marketing.unitree.com/article/en/H2/User_Manual.html",
    "art": "Handbuch"
   },
   {
    "titel": "Unitree SDK2 auf GitHub – Beispiele u. a. für G1, H1, H2, R1, B2, Go2",
    "url": "https://github.com/unitreerobotics/unitree_sdk2/tree/main/example",
    "art": "Herstellerseite"
   }
  ]
 },
 "unitree-h1": {
  "aktoren": "Unitree-M107-Gelenkmotoren (Niederträgheits-Innenläufer-PMSM) mit Industrie-Kreuzrollenlagern; Spitzen-Drehmomentdichte 189 Nm/kg; Gelenke über RS-485-Bus mit Akkuspannung versorgt. Momente: Knie ca. 360 Nm, Hüfte ca. 220 Nm, Knöchel ca. 59 Nm, Arm ca. 75 Nm",
  "aktoren_anzahl": 19,
  "max_drehmoment_nm": 360,
  "akku_wh": 864,
  "akku_spannung_v": 67.2,
  "akku_chemie": "Lithium-Akku 15 Ah, schnell wechselbar",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "Standard: Intel Core i5 (Plattformfunktionen) + Intel Core i7 (Nutzerentwicklung); optional weitere Intel Core i7 oder NVIDIA Jetson Orin NX (bis zu 3 Geräte)",
  "kameras": "1 Tiefenkamera Intel RealSense D435i im Kopf",
  "sensoren": [
   "3D-LiDAR Livox MID-360 im Kopf (360°-Tiefenerfassung)",
   "Tiefenkamera Intel RealSense D435i"
  ],
  "software": "Unitree Explore App, OTA-Updates; Sekundärentwicklung über Entwicklerhandbuch im Unitree-Dokumentationszentrum; Unitree SDK2 (C++, auf CycloneDDS, Ubuntu 20.04, aarch64/x86_64); ROS 2 (Foxy/Humble) direkt über DDS (unitree_ros2)",
  "schnittstellen": "Seitliches Schnittstellenfeld: 6 Gelenk-Anschlüsse (Akkuspannung + RS-485), Ethernet-Switch-Anschlüsse mit 12-V-Ausgang (u. a. 12 V/4 A), Ethernet zu PC2/PC3, USB 3.0 und USB 2.0 an PC1–PC3, Akku-Eingang mit RS-485",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "0 bis 40 °C",
  "material": "Flugzeug-Aluminiumlegierung und Kohlefaser; Verbindungsteile aus 6061-T6, hochbelastete Teile aus 7075-T6",
  "zertifizierungen": null,
  "wartung": "Nicht staub- und wasserdicht (nicht bei Nässe, Staub, Schotter betreiben). Akku zum Laden aus dem Körper entnehmen (Ladegerät 100–240 V AC). Bei Aufblinken der letzten Akku-Zelle sofort abschalten, sonst Sturzgefahr. Vor Inbetriebnahme nur Originalteile verwenden und Firmware aktualisieren; tägliche Reinigung und Inspektion laut Handbuch.",
  "hinweis": "Werte für H1 (47 kg, 5 Bein-/4 Arm-Freiheitsgrade). H1-2: ca. 70 kg, 27 Freiheitsgrade, 7-DoF-Arme, Schulter/Ellbogen ca. 120 Nm, Hüfte/Taille ca. 220 Nm. Spannung = Maximalspannung.",
  "quellen": [
   {
    "titel": "Unitree H1 / H1-2 – Produktseite mit Spezifikationstabelle",
    "url": "https://www.unitree.com/h1",
    "art": "Herstellerseite"
   },
   {
    "titel": "Unitree H1 User Manual (online)",
    "url": "https://marketing.unitree.com/article/en/H1/User_Manual.html",
    "art": "Handbuch"
   },
   {
    "titel": "Unitree SDK2 auf GitHub – Beispiele u. a. für G1, H1, H2, R1, B2, Go2",
    "url": "https://github.com/unitreerobotics/unitree_sdk2/tree/main/example",
    "art": "Herstellerseite"
   },
   {
    "titel": "unitree_ros2 – ROS-2-Unterstützung für Go2, B2, H1 (GitHub)",
    "url": "https://github.com/unitreerobotics/unitree_ros2",
    "art": "Herstellerseite"
   }
  ]
 },
 "unitree-r1": {
  "aktoren": "Niederträgheits-Innenläufer-PMSM als Gelenkmotoren, Kreuzrollenlager und doppelte Rillenkugellager am Gelenkausgang, Doppel- und Einzel-Encoder, hohle interne Kabelführung, lokale Luftkühlung",
  "aktoren_anzahl": 26,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": "Lithium-Akku (Smart-Akku mit Schnellverschluss)",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "8-Kern-Hochleistungs-CPU und Vision-Modul mit 10 TOPS; R1 EDU optional Hochleistungsmodul, z. B. NVIDIA Orin (40–100 TOPS)",
  "kameras": "Binokulare Tiefenkamera im Kopf (RGB 1270×720 @ 30 Hz, Tiefe 544×448 @ 10 Hz, Global Shutter, Sichtfeld 146° horizontal / 124° vertikal); R1 AIR nur Monokularkamera",
  "sensoren": [
   "Binokulare Tiefenkamera (Global Shutter, HDR >100 dB)",
   "4-Mikrofon-Array",
   "Gelenk-Encoder"
  ],
  "software": "Multimodales Sprach-/Bild-Großmodell, Unitree Explore App, OTA-Updates; R1 EDU mit vollständig offenen Gelenk- und Sensorschnittstellen, SDK und Unterstützung gängiger Simulationsplattformen; Unitree SDK2 (C++, auf CycloneDDS, Ubuntu 20.04, aarch64/x86_64)",
  "schnittstellen": "WLAN Wi-Fi 6, Bluetooth 5.2, Handfernbedienung",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "0 bis 40 °C",
  "material": null,
  "zertifizierungen": null,
  "wartung": "Nicht staub- und wasserdicht, trocken und kühl lagern. Akku zum Laden entnehmen (100–240 V AC). Checkliste vor/nach Einsatz (Gehäuse, Kameralinse u. a.); Debug-Modus mit Diagnosehaltung zur Hardware-Fehlersuche (EDU); Kalibrierfunktion im Handbuch. Garantie 6 Monate (AIR), 8 Monate (R1), 12 Monate (EDU).",
  "hinweis": "Werte für R1 (Standard, 26 Freiheitsgrade). R1 AIR: 20 Freiheitsgrade, ca. 27 kg, Monokularkamera. Armnutzlast ca. 3–5 kg; Gelenkmoment und Akkudaten nicht veröffentlicht. Laufzeit ca. 1 h.",
  "quellen": [
   {
    "titel": "Unitree R1 – Produktseite mit Spezifikationstabelle",
    "url": "https://www.unitree.com/R1",
    "art": "Herstellerseite"
   },
   {
    "titel": "Unitree R1 User Manual (online)",
    "url": "https://marketing.unitree.com/article/en/R1/User_Manual.html",
    "art": "Handbuch"
   },
   {
    "titel": "Unitree SDK2 auf GitHub – Beispiele u. a. für G1, H1, H2, R1, B2, Go2",
    "url": "https://github.com/unitreerobotics/unitree_sdk2/tree/main/example",
    "art": "Herstellerseite"
   }
  ]
 },
 "ubtech-walker-s": {
  "aktoren": "Eigenentwickelte elektrische Servo-Gelenkantriebe (UBTech); neue Hüftgelenk-Konstruktion, 332° Hüftdrehung, 7-DOF-Arme mit Cross-Axis-Handgelenk; optional Dexterous Hand, Greifer oder Zwei-Finger-Greifer",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": "Festkörper-Flüssig-Hybridakku (solid-liquid hybrid), 3.000 Ladezyklen",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "KI-Rechner mit 2.070 TOPS an Bord (laut UBTech 5–6× Vorgänger Walker S2)",
  "kameras": "9-Kamera-Rundumsystem: 3× Stereo-RGB (Kopf, Hüfte vorne, Rücken), 2× Fischauge (Kopf), 1× RGB (Rücken), optional Handgelenkkamera; 3-MP-Stereo-Vision (rein visuelle Raumerfassung, kein LiDAR)",
  "sensoren": [
   "IMU im Kopf",
   "IMU in der Hüfte",
   "2× 6-Achsen-Kraft-Momenten-Sensoren (Handgelenke)",
   "4-Mikrofon-Array",
   "Millisekunden-AEB-Hinderniserkennung (360°)"
  ],
  "software": "VLA-Großmodell (Vision-Language-Action), Co-Agent-System „BrainNet 3.0“ für Mehrstationen-/Schwarmkoordination (auf der Herstellerseite „BrandNet“ geschrieben), Thinker-RSI mit Daten-Flywheel; eigene All-in-one-Entwicklungsplattform (Daten sammeln, trainieren, testen, ausrollen) mit sechs Service-Modulen",
  "schnittstellen": "Gigabit-Ethernet, USB 3.0 (Rücken), Ladebuchse",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Luftfahrt-Leichtbaumaterialien; V0-flammhemmende, umweltfreundliche Werkstoffe; Kfz-taugliche Bauteile",
  "zertifizierungen": "CE, UL u. a. internationale Zertifizierungen (laut Hersteller)",
  "wartung": "Zwei Akkus, Hot-Swap in 30 s im laufenden Betrieb; modulare Schnellwechsel-Arme und Endeffektoren (Reparaturzeit laut UBTech -76 %); 66 % weniger Kabelbäume und 50 % weniger Schrauben als Vorgänger; Not-Aus- und Hauptschalter am Rücken",
  "hinweis": "Werte für Walker S3 (Dez. 2026) laut Herstellerseite; Rechner-Chip, Akkukapazität und Gelenkmomente nicht veröffentlicht. Beim Vorgänger S2 dauerte der autonome Akkutausch ca. 3 Minuten.",
  "quellen": [
   {
    "titel": "UBTech – Walker S3 Produktseite (inkl. Spezifikationsgrafik)",
    "url": "https://www.ubtrobot.com/en/humanoid/products/walker-s3/",
    "art": "Herstellerseite"
   },
   {
    "titel": "UBTech – Walker S2 Produktseite (Vorgänger)",
    "url": "https://www.ubtrobot.com/en/humanoid/products/walker-s2",
    "art": "Herstellerseite"
   },
   {
    "titel": "TechNode – UBTech unveils Walker S3 humanoid with eight-hour battery life",
    "url": "https://technode.com/2026/11/30/ubtech-unveils-walker-s3-humanoid-with-eight-hour-battery-life/",
    "art": "Fachartikel"
   }
  ]
 },
 "fourier-gr3": {
  "aktoren": "Elektrische Gelenkaktoren von Fourier, einzeln per Ethernet adressiert (eigene IP je Aktor), absolute Doppel-Encoder; Kopf 2, je Arm 7, Taille 3, je Bein 6 DOF, Hände 6 DOF (optional 12-DOF-Dexterous-Hand)",
  "aktoren_anzahl": 55,
  "max_drehmoment_nm": 440,
  "akku_wh": 936,
  "akku_spannung_v": 46.8,
  "akku_chemie": "Li-Ion (Hauptakku 702 Wh + Zusatzakku 234 Wh, 3,8 kg + 1,3 kg)",
  "ladezeit_h": 1.5,
  "akku_wechselbar": true,
  "rechner": "AMD Ryzen 7 8845HS (8 Kerne/16 Threads, Radeon 780M), 32 GB RAM, 1 TB SSD (Board 'E-Sports D70')",
  "kameras": "Monokulare Kamera (OAK-Kamera) im Kopf",
  "sensoren": [
   "IMU 6-Achsen (Beschleunigung, Drehrate)",
   "Taktile Sensoren an Kopf und Rumpf",
   "360°-Mikrofon (Echounterdrückung, Schallortung)",
   "Absolute Encoder in den Gelenken"
  ],
  "software": "Ubuntu 22.04, Fourier Aurora SDK (Python-Client 'fourier-aurora-client', Kommunikation über Fast DDS), GR Controller; Teleoperation per VR-Brille oder Exoskelett",
  "schnittstellen": "Wi-Fi 6, Ethernet (RJ45), USB 3.0, USB-C; SSH-Zugang",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "0 bis 45 °C (20–80 % rel. Feuchte, nicht kondensierend)",
  "material": "Aluminiumlegierung, technischer Kunststoff, weiche Stoff-/Polsterhülle",
  "zertifizierungen": null,
  "wartung": "Akku hot-swap-fähig, ≥500 Zyklen (80 % Entladetiefe), Laufzeit ca. 3 h; Netzteil 90–260 V AC → 54,6 V / max. 12 A; Nennleistung ca. 936 W; Laufzeit-Logs unter /opt/fftai/log/aurora_log/",
  "hinweis": "Daten aus der offiziellen GR-3-Entwicklerdoku (v3.0.2); 55 Aktoren nur mit optionaler 12-DOF-Hand. Akkuwert 936 Wh = Summe beider Akkus.",
  "quellen": [
   {
    "titel": "Fourier Developer Center – GR-3 Robot Overview (Spezifikationen)",
    "url": "https://support.fftai.com/en/gr3/getting-started/general-information",
    "art": "Handbuch"
   },
   {
    "titel": "Fourier Developer Center – GR-3 Quick Start",
    "url": "https://support.fftai.com/en/gr3/getting-started/quick-start",
    "art": "Handbuch"
   }
  ]
 },
 "agibot-a-serie": {
  "aktoren": "Hochleistungs-Gelenkaktoren; G2: zwei 7-DOF-Kraftregelungs-Arme mit Drehmomentsensor in jedem Gelenk, 3-DOF-Hals, 5-DOF-Rumpf (Taille + Klapp-/Hubbeine), Fahrwerk mit 4 lenkbaren Rädern (4WS); A3: 150 A Spitzenstrom, 12 kW Leistung",
  "aktoren_anzahl": 25,
  "max_drehmoment_nm": null,
  "akku_wh": 1652,
  "akku_spannung_v": 48,
  "akku_chemie": "Li-Ion-Wechselakkus (2 Stück, zusammen 34 Ah)",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "G2 Standard: 500 TOPS (INT8), 24× ARM A78, 64 GB RAM, 2 TB NVMe; G2 High-Compute: 2.070 TFLOPS (FP4), 14× Poseidon-AE-Kerne, 128 GB RAM, 2 TB NVMe",
  "kameras": "G2: 1× Stereo-Kopfkamera (2× 1920×1536, 60 fps, 118° FOV), 3× Fischauge (215°, 360°-Rundumsicht), 1× RGB-D im Kopf (1280×800), 2× RGB-D an den Handgelenken",
  "sensoren": [
   "2× 360°-LiDAR am Fahrwerk (200.000 Punkte/s, ±2 cm @10 m)",
   "8× Ultraschall (30–3000 mm)",
   "IMU im Fahrwerk",
   "Gelenk-Drehmomentsensoren in allen Armgelenken (Auflösung ≤0,02 Nm, ≥5 kHz)",
   "4-Mikrofon-Array",
   "Schulter-Berührungssensoren (A3)",
   "UWB-Ortung (A3, < ±10 cm)"
  ],
  "software": "Genie Studio / Genie RL, Genie Link (VR-Teleoperation), Genie Data (Datenerfassung), App AimMaster (A3), SDK mit HTTP-API für Zweitentwicklung, LinkCraft/LinkSoul (A3)",
  "schnittstellen": "G2: 1-Gbit-LAN (2×), 10-Gbit-LAN, USB 3.0 Typ A/C, WLAN, Bluetooth, optional 4G/5G (SIM-Slot); SSH (Port 22), SDK-HTTP-Port 8849; A3: Dual-5G mit eSIM + SIM",
  "schutzklasse": "IP42 (G2)",
  "reichweite_mm": 696,
  "wiederholgenauigkeit_mm": 0.1,
  "betriebstemperatur": "0 bis 45 °C (G2, ≤90 % rel. Feuchte, nur innen); Lagerung -25 bis 60 °C",
  "material": "G2: 100 % Automotive-Grade-Komponenten; A3: Magnesiumlegierung (90 % der Strukturteile), Titanlegierung, TPU-Weichmaterial",
  "zertifizierungen": null,
  "wartung": "G2-Wartungsplan: wöchentlich Linsen/LiDAR/Ultraschall reinigen, monatlich Arme, Not-Aus-Test, Akku, Schrauben prüfen; jährlich Gesamtinspektion durch AgiBot-Service. Mechanik/Elektrik nur durch autorisierte Techniker; nur Originalakkus und -ladegerät (UY900L-W547150, 54,75 V / 15 A); Akku alle 60 Tage vollladen, bei Lagerung >7 Tage ≥60 %. A3: Akkutausch in 10 s, 92 Automotive-Prüfungen vor Auslieferung, ausgelegte Lebensdauer 3 Jahre",
  "hinweis": "Die Familie umfasst A3 (zweibeinig), G2 (Radbasis-Industrie) und X2 (klein). Die meisten Werte gelten für AGIBOT G2 (Handbuch); A3: 173 cm, 55 kg, Doppelakku 1.152 Wh, bis 10 h Laufzeit. Reichweite 696 mm = Armlänge G2.",
  "quellen": [
   {
    "titel": "AGIBOT G2 User Manual (offizielles Doku-Center)",
    "url": "https://www.agibot.com/DOCS/OS/g2-user-manual",
    "art": "Handbuch"
   },
   {
    "titel": "AGIBOT G2 Produktseite",
    "url": "https://www.agibot.com/products/G2",
    "art": "Herstellerseite"
   },
   {
    "titel": "AGIBOT A3 Produktseite",
    "url": "https://www.agibot.com/products/A3",
    "art": "Herstellerseite"
   },
   {
    "titel": "AGIBOT A3 User Manual (Doku-Center)",
    "url": "https://www.agibot.com/DOCS/OS/a3/user-manual",
    "art": "Handbuch"
   }
  ]
 },
 "xpeng-iron": {
  "aktoren": "Elektrische Gelenkantriebe mit Harmonic-Drive-Getrieben (laut XPeng kleinste Harmonic-Gelenke der Branche in den Händen); bionische Wirbelsäule, Schulterblattgelenk mit 4 Freiheitsgraden; insgesamt 76 Freiheitsgrade, Hand mit 21 Freiheitsgraden",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": "Festkörper-Akku (All-Solid-State), laut Hersteller nicht brennbar",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "3 eigene XPeng-Turing-KI-Chips (2.250 TOPS effektive Rechenleistung)",
  "kameras": "3D-Vision mit 360°-Umgebungswahrnehmung (Kameraanzahl nicht veröffentlicht)",
  "sensoren": [
   "Über 1.500 taktile Sensorpunkte",
   "Vollflächige weiche Haut mit eingebetteten Tastsensoren",
   "3D-Vision / 360°-Wahrnehmung",
   "Kollisionserkennung",
   "Drehmomentbegrenzung in den Gelenken"
  ],
  "software": "IRON OS; KI-Architektur VLA 3.0 / VLA 2.0, VLT-Aufgabenplanung, Agent Runtime, IRON VLM (multimodal: Bild, Audio, Kontext)",
  "schnittstellen": "Redundante zweikanalige Kommunikation; gewölbtes 3D-Display am Kopf",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Weiche Vollflächen-Haut über dem Körper (Material nicht genannt)",
  "zertifizierungen": null,
  "wartung": "Fünfstufiges Schutzsystem (Überwachung von Aufgabe, Bewegungsbahn und Hardware-Grenzen, Kollisionserkennung, Drehmomentgrenzen, Not-Halt); Serienfertigung ab Januar 2027 (ein IRON alle 2,5 Minuten)",
  "hinweis": "Prototyp; XPeng nennt auf der Produktseite 22 Hand-Freiheitsgrade, in der Meldung vom November 2026 dagegen 21. Größe laut Wikipedia 1,73–1,78 m bei 65–70 kg. Akku-Kapazität und Antriebsdaten nicht veröffentlicht.",
  "quellen": [
   {
    "titel": "XPeng News: neue IRON-Generation (Nov. 2026)",
    "url": "https://www.xpeng.com/news/01a22a694384a1e838d68a02a211027c",
    "art": "Herstellerseite"
   },
   {
    "titel": "XPeng IRON Technologieseite",
    "url": "https://www.xpeng.com/technology/ai_robot_iron",
    "art": "Herstellerseite"
   },
   {
    "titel": "Wikipedia: XPeng (Abschnitt IRON)",
    "url": "https://en.wikipedia.org/wiki/XPeng",
    "art": "Fachartikel"
   }
  ]
 },
 "sanctuary-phoenix": {
  "aktoren": "Hydraulische Hände mit miniaturisierten Hydraulikventilen (hohe Kraft, geringe Wärmeentwicklung, Fingerabspreizung); Gen 7 mit weiter verkleinerter Hydraulik für weniger Gewicht, Energiebedarf und Komplexität; Antriebe des übrigen Körpers nicht veröffentlicht",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Kameras für das Sehen (Gen 7 mit verbesserter Sehschärfe); Anzahl/Typ nicht veröffentlicht",
  "sensoren": [
   "Eigene haptische/taktile Sensoren in den Händen",
   "Kameras"
  ],
  "software": "Carbon (eigenes KI-Steuersystem: Sprachbefehle in Aktionen, LLM plus symbolisches Schließen, Deep und Reinforcement Learning, Simulation; Training u. a. mit NVIDIA Isaac Lab); Teleoperation, Human-in-the-Loop-Überwachung und Flottenmanagement",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Gen 7: höhere Verfügbarkeit (Uptime), haltbarere Hände, weniger Bauteile und schnellere Inbetriebnahme; Hydraulikhände für Dauerbetrieb mit hohem Lastzyklus ausgelegt",
  "hinweis": "Maße (1,70 m, 70 kg, 25 kg Traglast, 20 Hand-Freiheitsgrade) stammen von Gen 6 (2023); neuere Hydraulikhände werden mit 17 bzw. 21 Freiheitsgraden angegeben. Sanctuary veröffentlicht keine Antriebs-, Akku- oder Rechnerdaten.",
  "quellen": [
   {
    "titel": "Sanctuary AI unveils Phoenix (Gen 6, 2023)",
    "url": "https://sanctuary.ai/news/sanctuary-ai-unveils-phoenix-a-humanoid-general-purpose-robot-designed-for-work/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Sanctuary AI unveils the next generation of AI robotics (Gen 7)",
    "url": "https://sanctuary.ai/news/sanctuary-ai-unveils-the-next-generation-of-ai-robotics/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Hydraulic Hands",
    "url": "https://sanctuary.ai/solutions/hydraulic-hands/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Controlling Advanced Hydraulic Hands Using Reinforcement Learning",
    "url": "https://sanctuary.ai/news/sanctuary-ai-controlling-advanced-hydraulic-hands/",
    "art": "Herstellerseite"
   }
  ]
 },
 "engineered-arts-ameca": {
  "aktoren": "Elektromotorische Antriebe in Modulen (Brow v3, Eye v4, Lip v2, Neck v6, Shoulder v6, Humerus v4, Forearm v2, Mesmer Hand 001, Abdomen v2); zusätzlich Kompressor mit zwei Druckluft-Tanks in den Beinen. 61 Freiheitsgrade: 27 Gesicht, 5 Hals, 8 Schultern, 10 Arme, 8 Hände, 3 Rumpf",
  "aktoren_anzahl": 61,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Eingebauter Steuerrechner mit Tritium OS auf eigenem Linux (Yocto); Cloud-Anbindung für Tritium AI",
  "kameras": "2× 8-MP-Kameras (je eine im Auge), UHD-Videoaufnahme",
  "sensoren": [
   "2 LiDAR-Sicherheitssensoren (Schutzzone typ. ≥3,2 m Durchmesser)",
   "Näherungssensoren",
   "2 Mikrofone (Ohren)",
   "4-Kanal-Mikrofon (Brust)",
   "Positionsrückmeldung aller Gelenke"
  ],
  "software": "Tritium (Cloud-basiertes Roboter-OS): Tritium UI (100 % webbasiert), Tritium AI (LLM-Gespräche, Abo), Tritium OS; Programmierung in Python (Control-API, z. B. system.control), C++ und Rust",
  "schnittstellen": "RJ45-Ethernet, WLAN (Internetverbindung), 2× Thunderbolt, 2× USB, 2× HDMI, 3,5-mm-Klinke; 20-W-Lautsprecher",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "10 bis 30 °C, 45–60 % rel. Feuchte (nur innen, kein Staub/Nässe)",
  "material": "Silikonhaut (Gesicht/Hände), Kunststoff-Schalen, Metallrahmen (Hüftträger, Schlüsselbein)",
  "zertifizierungen": null,
  "wartung": "Stationär, Betrieb am Netz über Stromverteiler (PDU), kein Akku. Start mit Selbstkalibrierung (1–2 min); LiDAR schaltet Motoren ab Hals abwärts ab, wenn jemand die Schutzzone betritt (Wiederanlauf nach 5 s). Restdruckluft über zwei Fingerventile unter dem Becken ablassen. Silikonhaut und Schalen mit max. 70 % Isopropanol reinigen, Silikon danach mit Talkum pudern. Bauteile wiegen 20–30 kg; Tragen nur am Hüftträger und Schlüsselbein",
  "hinweis": "Werte für Ameca Mesmer Full Size Gen 2 (Produktcode AG2) bzw. Generation 2.6; die Herstellerseite nennt 1870 mm und 62 kg.",
  "quellen": [
   {
    "titel": "Engineered Arts – Ameca Produktseite",
    "url": "https://engineeredarts.com/robot/ameca/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Engineered Arts Docs – Mesmer Full Size Gen 2 (Ameca) Hardware-Handbuch",
    "url": "https://docs.engineeredarts.co.uk/guide/reference/hardware/mesmer_full_size_gen2",
    "art": "Handbuch"
   },
   {
    "titel": "Engineered Arts Docs – LiDAR Safety Sensors",
    "url": "https://docs.engineeredarts.co.uk/guide/reference/hardware/lidar_safety_sensors",
    "art": "Handbuch"
   },
   {
    "titel": "Engineered Arts Docs – Care and Maintenance",
    "url": "https://docs.engineeredarts.co.uk/guide/reference/hardware/maintenance",
    "art": "Handbuch"
   }
  ]
 },
 "galbot-g1": {
  "aktoren": "Elektrische Gelenkantriebe: Hals 2, Arme 2× 7, Taille 3, Hub-/Klappbeine 2 DOF (Höhenhub 650 mm); 4-Rad-Omnidirektional-Fahrwerk; Endeffektor wechselbar (Dexterous Hand, Sauggreifer, Parallelgreifer)",
  "aktoren_anzahl": 21,
  "max_drehmoment_nm": null,
  "akku_wh": 1440,
  "akku_spannung_v": 48,
  "akku_chemie": null,
  "ladezeit_h": 3.5,
  "akku_wechselbar": null,
  "rechner": "NVIDIA Jetson AGX Orin 64 GB (275 TOPS)",
  "kameras": "Kopf: 1× Stereokamera; Rumpf: 4× RGB; Handgelenke: 2× Tiefenkamera",
  "sensoren": [
   "3D-LiDAR im Fahrwerk",
   "8× Ultraschall (Fahrwerk)",
   "2× IMU (Rumpf, Fahrwerk)",
   "2× 6-Achsen-Kraft-Momenten-Sensoren (Handgelenke)",
   "2× lineares 4-Mikrofon-Array"
  ],
  "software": "AstraBrain (Embodied-Großmodell, 3–13 Mrd. Parameter, 'Kleinhirn'-Transformer 80–300 Mio. Parameter, Regelung 100–250 Hz); Entwicklerplattform AstraDevKit (Wahrnehmung, Navigation, Ganzkörperregelung, offener Sensor-/Aktorzugriff), Simulation AstraWorld, KI-Assistent Kitt",
  "schnittstellen": "WLAN 2,4/5 GHz, Bluetooth 5.2, 2× USB 3.0, HDMI; 5,5-Zoll-Touchscreen (1920×1080)",
  "schutzklasse": "IP54",
  "reichweite_mm": 710,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "0 bis 40 °C (0–90 % rel. Feuchte, nicht kondensierend)",
  "material": null,
  "zertifizierungen": null,
  "wartung": "Akku 48 V / 30 Ah, Laden mit Netzteil 54,6 V / 10 A in ca. 3,5 h, Laufzeit 8 h; Ein-Taste und Not-Aus-Taste. Arbeitsraum am Handgelenk: vertikal 0–2100 mm, horizontal 1900 mm; Traglast 5 kg je Arm (10 kg gesamt); Fahrwerk 600 × 600 mm, max. 1,5 m/s",
  "hinweis": "Werte für Galbot G1 (Radbasis) laut chinesischer Herstellerseite; 710 mm = Armlänge Schulter- bis Handgelenkmitte, Akku-Wh berechnet aus 48 V × 30 Ah. Zweibeiner ET1 (Unterhaltung): 1250 mm, 32 kg, 26 DOF (+12 mit Händen), Stereokamera, Hauptrechner RK3588 + RDK X5, Pro mit Jetson Orin Nano (40 TOPS), Flagship mit Orin NX (100 TOPS).",
  "quellen": [
   {
    "titel": "Galbot G1 – Produktseite mit Spezifikationen (chinesisch)",
    "url": "https://www.galbot.com/g1/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Galbot Developer Platform (AstraDevKit, AstraWorld)",
    "url": "https://developer.galbot.com/?lang=zh",
    "art": "Herstellerseite"
   },
   {
    "titel": "Galbot ET1 – Produktseite mit Spezifikationen",
    "url": "https://www.galbot.com/et1/",
    "art": "Herstellerseite"
   }
  ]
 },
 "kepler-k2": {
  "aktoren": "Eigenentwickelte KeplerGear-Antriebe: Planeten-Rollengewindetrieb-Linearaktoren (Rollengewinde + Treiber + Getriebe + Encoder integriert, Spitzenkraft 8.200 N, 81,3 % Wirkungsgrad), Rotationsaktoren (Spitzenmoment 220 Nm, Wiederholgenauigkeit 0,01°) und Mikroaktoren; Parallel-Gestänge-Antrieb in den Beinen; seilgetriebene Hand (Stahlseile, 1.200 N je Seil)",
  "aktoren_anzahl": 52,
  "max_drehmoment_nm": 220,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": 1,
  "akku_wechselbar": null,
  "rechner": "Hochleistungs-Mainboard mit 100 TOPS GPU-Rechenleistung (Basis-/Entwicklerversionen, aufrüstbar); Produktübersicht nennt für K2 275 TOPS",
  "kameras": "Reines Visionssystem (Visual SLAM, 3D-Modellierung); Kameraanzahl nicht veröffentlicht",
  "sensoren": [
   "6-Achsen-Kraft-Momenten-Sensor in jedem Handgelenk",
   "Taktile Hand: 25 Kontaktpunkte je Finger",
   "Flexible (Haut-)Sensoren",
   "Inertialsensoren (IMU)",
   "Akustische Sensoren / Mikrofone",
   "Temperatursensoren (Sonderversion)"
  ],
  "software": "Kepler OS / Nebula ('Xingyun') Embodied-OS: modular (Bewegung, Vision, Sprache), visuelle Programmierung, Mehr-Roboter-Koordination, Online-Debugging, OTA-Updates; hierarchisches End-to-End-KI-System (KeplerBrain); Entwicklerplattform mit Doku und Beispielen",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "1 h Laden für 8 h Arbeit; Garantie 8 bzw. 12 Monate je Version, Fern- und Vor-Ort-Support, Schulung; Lieferzeit 90 Tage. Industrieversion mit wasserdichter Abdichtung für raue Umgebungen erhältlich",
  "hinweis": "Werte von der Kepler-Herstellerseite (K2 'Bumblebee'): 175 cm, 75 kg (Radversion 135 kg), 52 DOF in Entwicklerversion (Basis 30 DOF), Hände je 11 DOF, Tragen mit zwei Armen 25–30 kg. Rechenleistung widersprüchlich (100 vs. 275 TOPS).",
  "quellen": [
   {
    "titel": "Kepler – Forerunner K2 Produktseite",
    "url": "https://www.gotokepler.com/productDetailK2",
    "art": "Herstellerseite"
   },
   {
    "titel": "Kepler Robotics – Herstellerseite",
    "url": "https://www.gotokepler.com/",
    "art": "Herstellerseite"
   }
  ]
 },
 "neura-4ne1": {
  "aktoren": "Elektrische Gelenkantriebe von NEURA mit 'Smart Limbs' (Reflexe direkt in den Gliedmaßen, jede Gliedmaße reagiert eigenständig); wechselbare Unterarme; Hände mit 12 DOF",
  "aktoren_anzahl": 55,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Qualcomm-Plattform (Partnerschaft NEURA/Qualcomm laut Datenblatt Gen 3); Neuron AI läuft lokal auf dem Roboter",
  "kameras": "3D-Sehen mit 360°-Rundumwahrnehmung (Kameraanzahl nicht veröffentlicht)",
  "sensoren": [
   "Berührungsempfindliche Sensorhaut",
   "Kraft- und Kontakterkennung",
   "360°-Wahrnehmung",
   "Mikrofone (Hören außerhalb des Sichtfelds)",
   "Optionale Sicherheits-Personenerkennung (Aufpreis)"
  ],
  "software": "Neuron AI (Perception-Language-Action-Foundation-Model von NEURA), Neuraverse (Fähigkeiten zwischen Robotern teilen), Steuerung per KI-Sprache und Fernbedienung/Teleoperation, autonomer Modus mit Bahnplanung und Hindernisvermeidung",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Gen 4: schlankerer Körper mit schwarzer Textil-Außenhaut, 20 % leichter als Gen 3",
  "zertifizierungen": null,
  "wartung": "Wechselbare Unterarme; laut Datenblatt Betrieb rund um die Uhr (24/7) vorgesehen; Gen 4 wird auf Serienfertigung vorbereitet",
  "hinweis": "Technisches Datenblatt gibt es nur für Gen 3 (180 cm, 80 kg, 20 kg Armlast, 5 km/h, 55 DOF); Gen 4 ist laut NEURA 20 % leichter. Akku, Rechner-Details und Gelenkmomente sind nicht veröffentlicht.",
  "quellen": [
   {
    "titel": "NEURA Robotics – 4NE1 Gen 3 Datenblatt (V7, 05.06.2026)",
    "url": "https://neurarobotics.px.media/plk/cE/NEURA_Robotics_4NE1_Datasheet_Web.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "NEURA Robotics – 4NE1 Produktseite (Gen 4)",
    "url": "https://neura-robotics.com/products/4ne1",
    "art": "Herstellerseite"
   },
   {
    "titel": "NEURA Robotics – TUM RoboGym und Vorstellung 4NE1 Gen 4 (22.10.2026)",
    "url": "https://neura-robotics.com/tum-robogym-munich-4ne1-gen4-launch/",
    "art": "Herstellerseite"
   }
  ]
 },
 "mentee-menteebot": {
  "aktoren": "Eigene (selbst entwickelte) elektrische Aktoren mit integrierten Sensoren und Motortreibern; hohe Drehmomentdichte, kompakte Bauform; Präzisions-Motortreiber; 40 Freiheitsgrade",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "2× NVIDIA Jetson AGX Orin (V3); laut Hersteller redundante, ausfallsichere Rechnerarchitektur",
  "kameras": "360°-Sicht: Rückkamera und seitliche Fischaugen-Kameras plus Sensorik im Kopf",
  "sensoren": [
   "360°-Kamerasystem (Rück- und Fischaugen-Seitenkameras)",
   "Kopfsensoren",
   "Motorbasierte Tasterkennung in den Händen",
   "In die Aktoren integrierte Sensoren"
  ],
  "software": "KI-First-Ansatz: Foundation Models plus Reinforcement-Learning-Bewegungsmodelle, reines Simulationstraining (Sim2Real), NeRF-basierte 3D-Kartierung und Lokalisierung in Echtzeit, Sprachsteuerung mit Large Language Models; arbeitet ohne Teleoperation",
  "schnittstellen": "Sprachsteuerung (Voice); eigene Elektronik und Kommunikation",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Hot-Swap-Akku für unterbrechungsfreien Betrieb, über 3 h Laufzeit je Akku (V3); stoßfestere Hände ab V3",
  "hinweis": "Werte gelten für MenteeBot V3 (vorgestellt Februar 2025); laut Herstellerseite 175 cm, 70 kg, 25 kg Traglast, 1,5 m/s. Serienfertigung erst ab 2028 geplant.",
  "quellen": [
   {
    "titel": "MenteeBot Produktseite",
    "url": "https://www.menteebot.com/bot/",
    "art": "Herstellerseite"
   },
   {
    "titel": "MenteeBot AI First",
    "url": "https://www.menteebot.com/aifirst/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Israeli firm unveils humanoid robot with 360° vision (Interesting Engineering)",
    "url": "https://interestingengineering.com/innovation/israel-humanoid-robot-with-360-vision",
    "art": "Fachartikel"
   },
   {
    "titel": "Mobileye to acquire Mentee Robotics",
    "url": "https://www.mobileye.com/news/mobileye-to-acquire-mentee-robotics-to-accelerate-physical-ai-leadership/",
    "art": "Herstellerseite"
   }
  ]
 },
 "booster-t2": {
  "aktoren": "31 Gelenkmotoren: schnelllaufende Innenläufer-PMSM mit Industrie-Kreuzrollenlagern am Gelenkausgang, Luftkühlung (Kopf 2, je Arm 7, Taille 3, je Bein 6)",
  "aktoren_anzahl": 31,
  "max_drehmoment_nm": 140,
  "akku_wh": 480,
  "akku_spannung_v": 48,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Education: ARM-Prozessor mit 16-Kern Cortex-A78AE @ 1,9 GHz, 375 TOPS (INT8), 16 GB RAM, 512 GB Speicher; Pro: NVIDIA Jetson Thor T5000 (14-Kern Neoverse-V3AE @ 2,6 GHz, 2070 TFLOPS FP4 sparse, 128 GB RAM, 512 GB)",
  "kameras": "2 RGB-D-Kameras (Kopf und Taille; je 544×448 @ 30 fps, Global Shutter, Sichtfeld 105°×94°, Tiefe 0,5–6 m, Genauigkeit 3 % @ 1 m); bei Greifer-/Handversion zusätzlich 2 Handgelenk-RGB-Kameras OAK-1-W (12 MP, IMX378)",
  "sensoren": [
   "RGB-D-Kamera im Kopf",
   "RGB-D-Kamera in der Taille",
   "IMU im Torso",
   "Mikrofon-Array",
   "optional: LiDAR Hesai JT128 im Kopf (360° × 94,5°)",
   "optional: 2 Handgelenkkameras OAK-1-W"
  ],
  "software": "Booster Studio (integrierte Entwicklungsplattform, Simulation Webots/Isaac), Booster App, vorinstallierte Agents (Bewegung, Sprachdialog, Tanz), Großmodell-Unterstützung, Firmware-Updates, Sekundärentwicklung im CUSTOM-Modus",
  "schnittstellen": "Wi-Fi 6, Bluetooth 5.2, 1× Gigabit-Ethernet, USB Type-C mit Verriegelung, Stromversorgungs-Ausgang, magnetischer Ladeanschluss, Handfernbedienung",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "FCC Part 15",
  "wartung": "Magnetischer Direkt-Ladeanschluss, Laden im Betrieb möglich. Sprachwarnung bei niedrigem Akku und Gelenk-Übertemperatur; bei unkontrolliertem Zustand automatischer Dämpfungsmodus, Soft- und Hard-Not-Aus (Fernbedienung, App, Taste am Rücken). Vor Software-Updates Roboter flach ablegen und in DAMP-Modus schalten (Gelenke kraftlos). Garantie 1 Jahr, Verlängerung möglich.",
  "hinweis": "Werte für Education- und Pro-Edition gleich bis auf Rechner (Edu 375 TOPS, Pro Jetson Thor). Akku 48 V / 10 Ah (Wh daraus berechnet), Laufzeit 2 h Gehen; Akkuchemie und Ladezeit nicht angegeben.",
  "quellen": [
   {
    "titel": "Booster T2 – Produktseite mit Spezifikationen",
    "url": "https://www.booster.tech/booster-t2/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Booster T2 Produkthandbuch – Spezifikationen",
    "url": "https://docs.booster.tech/docs/product-manual/t2/getting-started/specifications/",
    "art": "Handbuch"
   },
   {
    "titel": "Booster T2 Produkthandbuch – Überblick",
    "url": "https://docs.booster.tech/docs/product-manual/t2/getting-started/overview/",
    "art": "Handbuch"
   },
   {
    "titel": "Booster T2 Produkthandbuch – Sicherheit und Warnungen",
    "url": "https://docs.booster.tech/docs/product-manual/t2/getting-started/safety-warnings/",
    "art": "Handbuch"
   }
  ]
 },
 "engineai-t800": {
  "aktoren": "Eigenentwickelte EngineAI-Servomotoren der Q-Serie mit Planetengetriebe und Hohlwelle (Kabel innen geführt), Doppel-Encoder, Drehmoment-/Stromsensorik: Q300H-L 415 Nm, Q300H 370 Nm, Q200H 222 Nm, Q50H 160 Nm, Q25H 50 Nm (48–63 V); PRO zusätzlich Linearaktor L05 und Fingergelenke F17",
  "aktoren_anzahl": 29,
  "max_drehmoment_nm": 450,
  "akku_wh": 1220,
  "akku_spannung_v": 61.2,
  "akku_chemie": "Ternärer Lithium-Akku (NMC), 20 Ah, Arbeitsbereich 50–71,2 V, Aluminium-Gehäuse, ca. 7,2 kg",
  "ladezeit_h": 2.5,
  "akku_wechselbar": true,
  "rechner": "NVIDIA Jetson AGX Orin 64 GB (12 Kerne, 256 GB SSD, KI-Rechner) + Basisrechner „NeZha N97“ (4 Kerne, 8 GB RAM, 64 GB), beide Ubuntu",
  "kameras": "Kopf: eigenentwickeltes LiDAR-Kamera-Modul (Odin2) mit 2 Global-Shutter-RGB-Kameras (Stereo, 1280×1088, 30 fps, 121°×90° FOV)",
  "sensoren": [
   "dToF-LiDAR im Kopfmodul (120°×85°, 0,2–60 m, ±3 cm, Laserklasse 1, IP66)",
   "IMU in Rumpfmitte (Yesense YIS320, 200–400 Hz)",
   "IMU im Kopfmodul (350 Hz)",
   "Drehmomentsensorik in den Hauptgelenken",
   "4-Mikrofon-Ring-Array (Kopf)",
   "Taktile Fingersensoren 5 je Hand, 20–2500 g (nur PRO)"
  ],
  "software": "Ubuntu; ROS-2-Schnittstelle (Zustandsautomat, Ganzkörper-/Gelenkbefehle, Geschwindigkeitssteuerung), Native SDK mit Custom Runner, Web-Dashboard, Web-IDE, Web-Visualisierung, Node Manager (Supervisor); URDF verfügbar; Handfernbedienung",
  "schnittstellen": "Gigabit-Ethernet (RJ45), 2× USB-A 3.0 (je eine zum Orin und zum Nezha-Rechner); SSH (Orin 192.168.0.162, Nezha 192.168.0.163); kein externer Stromanschluss",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "-10 bis 40 °C (5–90 % rel. Feuchte, nicht kondensierend)",
  "material": "Akkugehäuse Aluminiumlegierung; PRO mit flexiblem, stoßfestem Helm",
  "zertifizierungen": null,
  "wartung": "Schnellwechsel-Akku, wird außerhalb des Roboters geladen (71,4 V × 10 A, 2,5 h); Laufzeit 2 h Standard bzw. ≥3 h beim normalen Gehen. Lagerung bei 20–50 % Ladung, Ladezustand alle 2 Monate prüfen (unter 20 % auf 40–50 % nachladen). PRO mit aktiver Kühlung. Hilfe-Doku zu Fehlersuche (Netzwerk, Topics, Logs, Hardware)",
  "hinweis": "Werte aus der offiziellen T800-Entwicklerdoku; 29 DOF = PRO-Version (Developer-Version 25 DOF, PRO mit Händen 29 + 14). 450 Nm ist das Spitzenmoment der Beingelenke laut Spezifikationstabelle.",
  "quellen": [
   {
    "titel": "EngineAI T800 Development Guide – About T800",
    "url": "https://en.engineai.com.cn/open/docs/t800/t800/about-t800",
    "art": "Handbuch"
   },
   {
    "titel": "EngineAI T800 – Robot Specifications & Electrical Interfaces",
    "url": "https://en.engineai.com.cn/open/docs/t800/t800/robot-specifications-electrical-interfaces",
    "art": "Handbuch"
   },
   {
    "titel": "EngineAI T800 – Sensor Configuration",
    "url": "https://en.engineai.com.cn/open/docs/t800/t800/t800-sensor-configuration",
    "art": "Handbuch"
   },
   {
    "titel": "EngineAI T800 – Joint Motors & Configuration",
    "url": "https://en.engineai.com.cn/open/docs/t800/t800/joint-motors-whole-robot-coordinate-system-and-configuration",
    "art": "Handbuch"
   },
   {
    "titel": "EngineAI T800 – Battery",
    "url": "https://en.engineai.com.cn/open/docs/t800/t800/battery",
    "art": "Handbuch"
   }
  ]
 },
 "xiaomi-cyberone": {
  "aktoren": "Neue Generation: 66 Freiheitsgrade, davon 33 in beiden Händen (Antriebsdetails nicht veröffentlicht). Gen 1 (2022): je Gelenk rahmenloser Torquemotor + Harmonic-Drive-Getriebe + Kraft-/Momentsensor + zwei Absolutencoder + Regler; Armaktoren 500 g mit bis 30 Nm Nennmoment",
  "aktoren_anzahl": 66,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Mi-Sense-Tiefenvisionssystem (eigenes 3D-Sehsystem von Xiaomi)",
  "sensoren": [
   "Mi-Sense-Tiefenkamera",
   "Gen 1: IMU Microstrain 3DM-GX5 im Rumpf",
   "Gen 1: Drehgeber und eigene Kraft-/Momentsensoren in Armen und Beinen"
  ],
  "software": "Eigenes Embodied-Großmodell für autonome Entscheidungen; VLA-Basismodell Xiaomi-Robotics-0 und weiterentwickeltes Xiaomi-Robotics-1; multimodale Wahrnehmung und Reinforcement Learning. Gen 1: Ubuntu Linux, Python, ROS, Matlab Simulink",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Gen 1: Kohlefaser, Aluminium, ABS, Silikon",
  "zertifizierungen": null,
  "wartung": "Keine Wartungsangaben veröffentlicht. Werkstest im Xiaomi-EV-Werk: Muttern-Station 76 s Taktzeit, Erfolgsquote von 90,2 % auf 98 % gesteigert; 3 h durchgehender autonomer Betrieb",
  "hinweis": "Die neue Generation (2026, ca. 170 cm, 66 kg, 66 DOF) hat kaum veröffentlichte Technikdaten. Angaben mit 'Gen 1' beziehen sich auf den CyberOne von 2022 (177 cm, 52 kg, 21 DOF, Li-Ion-Akku 1,65 kWh für 2,5 h, Rechner mit Intel-Prozessoren + NVIDIA Jetson Orin NX laut IEEE Robots Guide) und gelten nicht automatisch für das neue Modell.",
  "quellen": [
   {
    "titel": "36Kr – Xiaomi humanoid robots in the EV factory (neue Generation)",
    "url": "https://eu.36kr.com/en/p/3947315943472512",
    "art": "Fachartikel"
   },
   {
    "titel": "IEEE Spectrum Robots Guide – CyberOne (Gen 1, 2022)",
    "url": "https://robotsguide.com/robots/cyberone",
    "art": "Fachartikel"
   }
  ]
 },
 "richtech-adam": {
  "aktoren": "Zwei Roboterarme mit je 6 Freiheitsgraden (elektrisch), stationärer Oberkörper",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Kameras zur Bildverarbeitung (Vision) – Anzahl/Typ nicht veröffentlicht",
  "sensoren": [
   "Kameras (Vision)",
   "Mikrofone (Sprachinteraktion)"
  ],
  "software": "Konversations-KI (Sprache/Vision), konfigurierbarer Service-Ablauf, Rezeptverwaltung",
  "schnittstellen": "Bestell-Bildschirm vor Ort, Anbindung an Online-Bestellungen und Kassensysteme (POS, z. B. Toast, Square) per API",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "Arme NSF-zertifiziert (Lebensmittelhygiene)",
  "wartung": "Täglich Nachfüllen und Reinigen durch Personal; Installation, Kalibrierung und Test durch Richtech vor Ort; danach Ferndiagnose oder Vor-Ort-Service (USA); Personal-Schulung ca. 2 h; Installationsplanung 60–90 Tage.",
  "hinweis": "Leistungsaufnahme 540 W, Spannweite ca. 6,9 ft (≈ 2100 mm, beide Arme), Traglast 11 lb (≈ 5 kg) je Arm, Größe 19,6 × 32,6 in, Gewicht 110 lb laut Hersteller; Rechner/Arm-Hersteller nicht offiziell angegeben.",
  "quellen": [
   {
    "titel": "ADAM – Produktseite mit technischen Daten (Richtech Robotics)",
    "url": "https://www.richtechrobotics.com/adam",
    "art": "Herstellerseite"
   }
  ]
 },
 "softbank-pepper-plus": {
  "aktoren": "20 Elektromotoren; Kopf 2, Schultern 2×2, Ellbogen 2×2, Handgelenke 1×2, Hände 1×2, Hüfte 2, Knie 1 Freiheitsgrad; omnidirektionale Fahrbasis mit 3 Omni-Rädern",
  "aktoren_anzahl": 20,
  "max_drehmoment_nm": null,
  "akku_wh": 795,
  "akku_spannung_v": null,
  "akku_chemie": "Li-Ion (30,0 Ah)",
  "ladezeit_h": null,
  "akku_wechselbar": false,
  "rechner": null,
  "kameras": "2 × 2D-Kamera, 1 × 3D-Sensor, 1 × Stereokamera (Kopf)",
  "sensoren": [
   "4 Mikrofone (Kopf)",
   "3 Berührungssensoren Kopf",
   "2 Berührungssensoren Hände",
   "Gyrosensor Brust",
   "Gyrosensor Bein/Basis",
   "2 Sonar-Sensoren",
   "6 Laser-Sensoren",
   "3 Bumper-Sensoren",
   "2 Infrarot-Sensoren"
  ],
  "software": "NAOqi OS; Roboter-Apps (Robo-Apps), SDK für App-Entwicklung; Pepper+: neue Tablet-Generation, generative KI-Apps (AI-Kundenberater, Robo Blocks)",
  "schnittstellen": "WLAN IEEE 802.11 a/b/g/n (2,4/5 GHz), 1 × Ethernet (10/100/1000BASE-T), 10,1-Zoll-Touchdisplay (Tablet)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "5 bis 35 °C (Roboter); Ladegerät -5 bis +40 °C",
  "material": null,
  "zertifizierungen": null,
  "wartung": "Akku fest eingebaut (nicht berühren, bei Schaden Kundendienst); Tiefentlade-Schutz: bei Unterspannung sperrt der Akku und muss getauscht werden – daher ca. wöchentlich laden, voll geladen spätestens alle 3 Monate nachladen; Fehlermeldungen per Schulter-LED (rot/gelb) und Brust-Taste mit Code-Liste (z. B. Software-Update-Fehler); Web-Verwaltung mit Gesundheitscheck und Betriebsberichten (CSV); Wartungs-Support im Mietpreis enthalten (Störungsformular, Pepper-Hotline); Aufstellung nur innen auf ebenem, festem Boden, ohne direkte Sonne, mit mind. 90 cm Freiradius; Netzwerkanbindung erforderlich.",
  "hinweis": "Sensor-/Motor-/Akkudaten aus dem Pepper-Datenblatt (1210 × 480 × 425 mm, 29 kg, max. 2 km/h, max. 1,5 cm Stufe); Pepper+ nutzt laut Handbuch dieselbe Basis (120 cm, 29 kg) mit neuem Tablet. Ladegerät: 100–240 V AC, Ausgang 29,2 V DC (Ladeschluss) / 8,0 A.",
  "quellen": [
   {
    "titel": "Pepper – Produktspezifikation (SoftBank Robotics, japanisch)",
    "url": "https://www.softbankrobotics.com/jp/product/pepper/spec/",
    "art": "Datenblatt"
   },
   {
    "titel": "Pepper+ Bedienungsanleitung (PDF, japanisch, SoftBank Robotics)",
    "url": "https://jp.softbankrobotics.com/hubfs/Pepper/pdf/pepper-plus/pepper-plus_manual.pdf",
    "art": "Handbuch"
   },
   {
    "titel": "Pepper+ – Produktseite (SoftBank Robotics, japanisch)",
    "url": "https://www.softbankrobotics.com/jp/product/pepper-plus/",
    "art": "Herstellerseite"
   }
  ]
 },
 "hiwonder-tonypi": {
  "aktoren": "Serielle Bus-Servos: 16 × Hiwonder LX-824HV im Körper (17 kg·cm bei 11,1 V, 240° Stellbereich, 0,3° Genauigkeit, Rückmeldung Temperatur/Spannung/Position) + 2 Kopf-Freiheitsgrade; zweiter Servotyp laut Datenblatt: LFD-01M Anti-Blockier-Mikroservo (1,8 kg·cm bei 6 V, Metallgetriebe)",
  "aktoren_anzahl": 18,
  "max_drehmoment_nm": 1.67,
  "akku_wh": 22.2,
  "akku_spannung_v": 11.1,
  "akku_chemie": "Lithium-Akku 11,1 V 2000 mAh 10C",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Raspberry Pi 5 (je nach Kit 2/4/8 GB; ältere Kits Raspberry Pi 4B) + Raspberry-Pi-Erweiterungsplatine (Dual-Controller-Aufbau)",
  "kameras": "1 HD-Weitwinkelkamera im Kopf (480p), 2-achsig schwenkbar",
  "sensoren": [
   "IMU auf der Steuerplatine (Lage/Selbstbalance)",
   "Spannungsmessung (Akkuanzeige in Echtzeit)",
   "Servo-Rückmeldung Position/Temperatur/Spannung",
   "Temperatur-/Feuchtesensor (Erweiterung)",
   "Ultraschall- und Berührungssensor (Pro-Erweiterung)"
  ],
  "software": "Python, OpenCV, MediaPipe; multimodale KI-Modelle (ChatGPT/OpenAI-API, OpenRouter); WonderPi-App (Android/iOS); PC-Software zum Programmieren von Bewegungsgruppen; Tutorials/Quellcode im Hiwonder-Wiki",
  "schnittstellen": "WLAN, Ethernet; serieller Servobus (115200 Baud); optional PS2-Funkcontroller; AI-Sprachmodul WonderEcho Pro (Advanced Kit)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Hart-Aluminiumlegierung (Rahmen)",
  "zertifizierungen": null,
  "wartung": "Servos mit Blockier- und Überhitzungsschutz; Servo-ID (0–253) und Einstellungen frei konfigurierbar und dauerhaft gespeichert, dadurch einzelne Servos einfach tauschbar; Akkuspannung in Echtzeit überwachbar; Laufzeit ca. 60 min.",
  "hinweis": "Werte für TonyPi Standard/Advanced (18 DOF, 373 × 186 × 106 mm, ca. 1,8 kg); TonyPi Pro hat 20 DOF mit Greifhänden. Max. Drehmoment = LX-824HV 17 kg·cm umgerechnet.",
  "quellen": [
   {
    "titel": "TonyPi – Produktseite mit Spezifikation (Hiwonder)",
    "url": "https://www.hiwonder.com/products/tonypi",
    "art": "Herstellerseite"
   },
   {
    "titel": "LX-824HV Bus-Servo – Datenblatt (Hiwonder)",
    "url": "https://www.hiwonder.com/products/lx-824hv",
    "art": "Datenblatt"
   },
   {
    "titel": "LFD-01M Servo – Produktseite (Hiwonder)",
    "url": "https://www.hiwonder.com/products/lfd-01m",
    "art": "Datenblatt"
   }
  ]
 },
 "robosen-optimus-prime": {
  "aktoren": "27 Servomotoren (Brust 2, Arme/Hände je 6, Beine je 5, Räder 2, Kopf 1); automatische Verwandlung Roboter ↔ Truck; über 5000 Bauteile, 92 Mikrochips",
  "aktoren_anzahl": 27,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": "Li-Ion (2026 Edition: 1900 mAh; Erstausgabe laut Handbuch: 1200 mAh)",
  "ladezeit_h": null,
  "akku_wechselbar": false,
  "rechner": "92 Mikrochips (kein zentraler Prozessor veröffentlicht)",
  "kameras": null,
  "sensoren": [
   "Mikrofon (Sprachsteuerung)"
  ],
  "software": "Robosen-App (iOS/Android): 5 Programmiermodi (Block-basiert, manuell/Touch, PC, Sprache, vereinfacht); über 40 Sprachbefehle, Sprach-Programmierung",
  "schnittstellen": "Bluetooth 4.2 BLE (2400–2483,5 MHz, max. 20 dBm), USB-C-Ladeanschluss (2026 Edition) bzw. DC-Ladebuchse + USB-Datenkabel (Erstausgabe)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "0 bis 35 °C (Betrieb, Lagerung und Laden)",
  "material": "Rahmen aus Aluminiumlegierung, Gehäuse ABS + PC",
  "zertifizierungen": null,
  "wartung": "Gehäuse nicht öffnen, Akku nicht selbst reparieren/ausbauen; nicht länger als 1 h am Stück betreiben (sonst vorzeitiger Verschleiß); nach Gebrauch abkühlen lassen vor dem Laden; Netzteil-LED wechselt bei voller Ladung von Rot auf Grün; Service über Robosen (RMA).",
  "hinweis": "2026 Edition: 2,78 kg, 1900 mAh, USB-C-Netzteil max. 30 W; Handbuch der Erstausgabe (2022): 2,8 kg, 1200 mAh, Netzteil 12,6 V / 2 A, Fahrgeschwindigkeit 118 ft/min (≈ 0,6 m/s). Akku-Spannung nicht angegeben.",
  "quellen": [
   {
    "titel": "Flagship Optimus Prime – Produktseite mit Spezifikation (Robosen)",
    "url": "https://www.robosen.com/us/flagship-optimus-prime",
    "art": "Herstellerseite"
   },
   {
    "titel": "Flagship Optimus Prime – User Manual (PDF, Robosen)",
    "url": "https://dbx1fvnryss68.cloudfront.net/pdf/ssr/us/Flagship%20Optimus%20Prime%20-%20User%20Manual.pdf",
    "art": "Handbuch"
   }
  ]
 },
 "toyota-cue7": {
  "aktoren": null,
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [],
  "software": "Eigenentwickelte KI (CUE-Projekt seit 2017 von Freiwilligen der Toyota Engineering Society); CUE7 lernt Bewegen auf dem Spielfeld und Dribbeln mit menschenähnlichen Bewegungen",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Toyota bezeichnet CUE7 als komplette Neuentwicklung (‚full model change‘), veröffentlicht aber keine technischen Daten zu Antrieben, Akku, Rechner oder Sensoren.",
  "quellen": [
   {
    "titel": "Toyota Times: Toyota's New Basketball Robot CUE7 Unveiled",
    "url": "https://toyotatimes.jp/en/newscast/188.html",
    "art": "Herstellerseite"
   },
   {
    "titel": "Toyota: CUE-Projekt und Guinness-Rekorde",
    "url": "https://global.toyota/en/mobility/frontier-research/41965744.html",
    "art": "Herstellerseite"
   }
  ]
 },
 "x-humanoid-tiangong-ultra": {
  "aktoren": "Selbst entwickelte Hochleistungsgelenke (laut Hersteller Durchbrüche bei Hochleistungs-Gelenken, Leichtbau, Kühlung, Strukturfestigkeit und Zuverlässigkeit); Details nicht veröffentlicht",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": null,
  "kameras": null,
  "sensoren": [],
  "software": "Plattform 'Huisi Kaiwu' (WiseKaiWu) mit 'Großhirn' (Pelican-VL, Pelican-Unify) und 'Kleinhirn' (Bewegungssteuerung); hochdynamische Lauf- und Ganzkörperregelung, autonome Langstrecken-Lokalisierung, Planung und Navigation; Entwicklerplattform Kaiwu Studio",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Beim Halbmarathon 2025 waren drei Akkuwechsel nötig (Wechselakku); laut Hersteller auf 21 km Dauerlauf und reale Straßen ausgelegt",
  "hinweis": "Renn-Prototyp: X-Humanoid veröffentlicht nur Leistungswerte (100 m in 8,64 s, 400 m in 38,15 s, 1500 m in 2:21,64, Hochsprung 3,40 m, Weitsprung 7,97 m), aber keine technischen Daten zu Akku, Rechner, Sensoren oder Gelenkmomenten.",
  "quellen": [
   {
    "titel": "X-Humanoid – Tiangong Ultra Produktseite (englisch)",
    "url": "https://www.x-humanoid.com/en/tiangong-ultra",
    "art": "Herstellerseite"
   },
   {
    "titel": "X-Humanoid – Tiangong Ultra Produktseite (chinesisch)",
    "url": "https://www.x-humanoid.com/tiangong-ultra",
    "art": "Herstellerseite"
   },
   {
    "titel": "X-Humanoid – 天工 Ultra 战无不胜 (WM 2026)",
    "url": "https://www.x-humanoid.com/saishirongyu/55",
    "art": "Herstellerseite"
   },
   {
    "titel": "Wikipedia – Beijing E-Town Half-Marathon",
    "url": "https://en.wikipedia.org/wiki/Beijing_E-Town_Half-Marathon",
    "art": "Fachartikel"
   }
  ]
 },
 "honor-lightning": {
  "aktoren": "Elektrische Beinantriebe mit bis zu 400 Nm Spitzendrehmoment; Flüssigkühlung aus Honors Smartphone-Wärmetechnik (Durchfluss über 4 l/min); lange Beine (95 cm, für die WHRG um 10 cm verlängert)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": 400,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Kamerabasiertes Sehen (Konfiguration nicht veröffentlicht)",
  "sensoren": [
   "Kameras (Vision)",
   "Inertialsensorik (IMU)",
   "Geländeschätzung für Hindernisvermeidung"
  ],
  "software": "Autonome Navigation und Hindernisvermeidung (Vision + Inertialsensorik + Geländeschätzung); Laufregelung mit Armschwung und Rumpfstabilisierung",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Flüssigkeitskühlkreislauf der Antriebe (über 4 l/min) – Kühlmittelkreislauf als Wartungspunkt; sonst keine Serviceangaben (Prototyp)",
  "hinweis": "Prototyp für Laufwettbewerbe; Honor hat Sensorausstattung, Freiheitsgrade, Akku und Gewicht nicht veröffentlicht. 400 Nm ist das Spitzen-Beinmoment laut Fachartikel.",
  "quellen": [
   {
    "titel": "China's humanoid robot beat Usain Bolt's record (Interesting Engineering)",
    "url": "https://interestingengineering.com/ai-robotics/chinas-humanoid-robot-beat-usain-bolts-record",
    "art": "Fachartikel"
   }
  ]
 },
 "booster-k1": {
  "aktoren": "22 Gelenkmotoren mit Doppel-Encodern (Kopf 2, je Arm 4, je Bein 6; Knöchel über zwei Antriebe 'Ankle Up/Down')",
  "aktoren_anzahl": 22,
  "max_drehmoment_nm": 60,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": 2,
  "akku_wechselbar": null,
  "rechner": "Geek: ARM-Prozessor, 48 TOPS (dense), 8 GB RAM, 128 GB; Education: NVIDIA Jetson Orin NX 8 GB (117 TOPS, 512 GB); Professional: NVIDIA Jetson AGX Orin 32 GB (200 TOPS, 512 GB)",
  "kameras": "Binokulare Stereo-Tiefenkamera im Kopf",
  "sensoren": [
   "Stereo-Tiefenkamera",
   "9-Achsen-IMU",
   "Mikrofon-Array",
   "Doppel-Encoder in den Gelenken"
  ],
  "software": "Booster Studio (Entwicklung, Simulation, Deployment mit gleicher Codebasis), SDK für Python und C++, Agent-Framework, Open-Source-Simulationstraining (Webots/Isaac), Booster App, 6 vorinstallierte Agents (u. a. autonomer Fußball, Sprachdialog), Firmware-Updates",
  "schnittstellen": "Wi-Fi 6, Bluetooth 5.2 (Netzwerk-Einrichtung per App), 1× Gigabit-Ethernet, Stromversorgungs-Ausgang, optional magnetischer Ladeanschluss, Handfernbedienung",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "-10 bis 45 °C (Luftfeuchte 5–90 %, nicht kondensierend)",
  "material": null,
  "zertifizierungen": "CE, FCC",
  "wartung": "Akku-Zyklenfestigkeit ≥500 Ladezyklen, Ladezeit ≤2 h; optionaler Magnet-Akku ohne Ausbau ladbar, Magnetstecker löst sich bei Zug. Sprachwarnung bei niedrigem Akku und Gelenk-Überhitzung, automatischer Bewegungsstopp bei Sturz, Soft-/Hard-Not-Aus. Vor Updates flach ablegen und DAMP-Modus wählen. Gehgeräusch ≤70 dB. Garantie: Geek 3 Monate, Education/Professional 1 Jahr.",
  "hinweis": "Akku 2 Ah (Geek, 20 min) bzw. 5 Ah (Education/Professional, 1 h 10 min bei 1,1 m/s); Akkuspannung nicht angegeben, daher keine Wh. Gehgeschwindigkeit laut Handbuch 1,1 m/s, laut Produktseite bis 2 m/s.",
  "quellen": [
   {
    "titel": "Booster K1 – Produktseite mit Datenvergleich",
    "url": "https://www.booster.tech/booster-k1/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Booster K1 Produkthandbuch – Spezifikationen",
    "url": "https://docs.booster.tech/docs/product-manual/k1/getting-started/specifications/",
    "art": "Handbuch"
   },
   {
    "titel": "Booster K1 Produkthandbuch – Sicherheit und Warnungen",
    "url": "https://docs.booster.tech/docs/product-manual/k1/getting-started/safety-warnings/",
    "art": "Handbuch"
   }
  ]
 },
 "boston-dynamics-spot": {
  "aktoren": "12 elektrische Gelenkantriebe: je Bein 2 Hüftaktoren (HX, HY) und 1 Knieaktor mit Getriebe; Knie mit winkelabhängigem Übersetzungsverhältnis (bis ca. 75:1)",
  "aktoren_anzahl": 12,
  "max_drehmoment_nm": 113.2,
  "akku_wh": 564,
  "akku_spannung_v": 58.8,
  "akku_chemie": null,
  "ladezeit_h": 1,
  "akku_wechselbar": true,
  "rechner": null,
  "kameras": "5 Stereokamerapaare (Schwarzweiß, projiziertes Stereo) für 360°-Sicht, Reichweite 4 m; optional Spot Arm mit 4K-RGB- und ToF-Tiefenkamera im Greifer",
  "sensoren": [
   "5 Stereo-Tiefenkamerapaare (360° Geländeerfassung, 4 m, ab 2 Lux)",
   "Gelenkpositions-, Geschwindigkeits- und Lastmessung in allen 12 Gelenken",
   "optional: Greifer mit ToF-Sensor, IMU und 4K-RGB-Kamera (Spot Arm)",
   "optional: Wärmebild-, Akustik-, LiDAR-Nutzlasten"
  ],
  "software": "Spot-Software mit Autowalk/GraphNav (autonome Missionen), Tablet-App, Orbit-Flottensoftware, Python-SDK und gRPC-API (Spot SDK 5.x)",
  "schnittstellen": "WLAN 2,4/5 GHz (802.11 b/g/n), Gigabit-Ethernet; 2 Nutzlastanschlüsse DB25 (35–58,8 V DC ungeregelt, je 150 W), M5-T-Nut-Schienen; Dock mit Gigabit-Ethernet-Durchleitung",
  "schutzklasse": "IP54",
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "-20 bis 55 °C (Einschalten erst ab 0 °C)",
  "material": null,
  "zertifizierungen": "cTÜVus nach UL 1564 und CSA C22.2 No. 107.2 (Dock/Ladegerät), ausgelegt nach ISO 12100 und IEC 60204-1, Not-Halt nach ISO 13850, FCC Part 15B, Laserklasse 1 nach IEC 60825-1",
  "wartung": "Akku 564 Wh in 60 min nachladbar und schnell tauschbar (Power-Case mit 2 Akkus); ca. 90 min Laufzeit, 180 min Standby; 1 Jahr Garantie, erweiterter Service per Spot-Care-Abo; Fehler-/Zustandsmeldungen über SDK-Fault-Service",
  "hinweis": "Werte laut Datenblatt (Rev. 11/2026); laut SDK-Doku ältere Akkuversion 605 Wh. 58,8 V ist die maximale Akkuspannung, Drehmoment = max. Abtriebsmoment des Kniegelenks.",
  "quellen": [
   {
    "titel": "Spot Specifications (Datenblatt, Rev. 11/2026)",
    "url": "https://bostondynamics.com/wp-content/uploads/2020/10/spot-specifications.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "Spot SDK: About Spot (Gelenke, Kameras, Spezifikationen)",
    "url": "https://dev.bostondynamics.com/docs/concepts/about_spot",
    "art": "Handbuch"
   },
   {
    "titel": "Spot SDK: Knee Torque Limits",
    "url": "https://dev.bostondynamics.com/docs/concepts/joint_control/knee_torque_limits",
    "art": "Handbuch"
   },
   {
    "titel": "Spot SDK: Arm and Gripper Specification",
    "url": "https://dev.bostondynamics.com/docs/concepts/arm/arm_specification",
    "art": "Handbuch"
   }
  ]
 },
 "unitree-b2": {
  "aktoren": "12 elektrische Gelenkantriebe (3 je Bein: Hüfte, Oberschenkel, Knie), Gelenkleistung gegenüber Vorgänger um 170 % gesteigert; maximales Schub-Gewichts-Verhältnis 6,25",
  "aktoren_anzahl": 12,
  "max_drehmoment_nm": 360,
  "akku_wh": 2250,
  "akku_spannung_v": 58,
  "akku_chemie": "Lithium-Akku 45 Ah, steckbar (Plug-in), Schnellwechsel; optional autonomes Laden über Ladestation",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "Standard: Intel Core i5 (Plattformfunktionen) + Intel Core i7 (Nutzerentwicklung); optional weitere Intel Core i7 oder NVIDIA Jetson Orin NX (bis zu 3 Geräte)",
  "kameras": "2 Tiefenkameras + 2 optische Kameras (je eine vorn und hinten)",
  "sensoren": [
   "3D-LiDAR (Weitwinkel-Rundum, am Kopf)",
   "2 Tiefenkameras (vorn/hinten)",
   "2 optische Kameras (vorn/hinten)"
  ],
  "software": "Unitree Explore App / B2-App, OTA-Updates; Unitree SDK2 (C++, auf CycloneDDS, Ubuntu 20.04, aarch64/x86_64); ROS 2 (Foxy/Humble) direkt über DDS (unitree_ros2)",
  "schnittstellen": "4× Gigabit-Ethernet (1000BASE-T), 4× USB 3.0, Stromausgänge 12 V ×4, 5 V ×1, 24 V ×4, BAT ×1 (Akkuspannung); Funkantenne",
  "schutzklasse": "IP67",
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "-20 bis 55 °C",
  "material": "Luftfahrt-Aluminiumlegierung und Kohlefaser; Verbindungsteile aus 6061-T6, hochbelastete Teile aus 7075-T6",
  "zertifizierungen": null,
  "wartung": "Ganzes Gerät inkl. Akku IP67; nach Einsatz bei Regen/Staub reinigen (weiches Tuch, keine Metallbürste/Schleifpapier), Wasser in Gelenkspalten mit Gebläse/Druckluft trocknen; Akku beim Reinigen nicht entnehmen. Bei Langzeitlagerung Akku entnehmen. Akku zum Laden ausbauen, erst nach Abkühlen auf Raumtemperatur laden (100–240 V AC). Checkliste: Gehäuse, Kameralinsen, LiDAR frei, Gelenke/Schrauben, Lüfter, Fußpolster tauschen bei Schaden, Akku-Schnittstelle.",
  "hinweis": "Laufzeit 4–6 h (ohne Last >5 h / >20 km, mit 20 kg >4 h). Rad-Variante B2-W und Ex-Schutz-Variante B2-Ex nicht gesondert erfasst; Sensorbestückung je nach Konfiguration.",
  "quellen": [
   {
    "titel": "Unitree B2 – Produktseite mit Spezifikationen",
    "url": "https://www.unitree.com/b2",
    "art": "Herstellerseite"
   },
   {
    "titel": "Unitree B2 User Manual (online)",
    "url": "https://marketing.unitree.com/article/en/B2/User_Manual.html",
    "art": "Handbuch"
   },
   {
    "titel": "Unitree SDK2 auf GitHub – Beispiele u. a. für G1, H1, H2, R1, B2, Go2",
    "url": "https://github.com/unitreerobotics/unitree_sdk2/tree/main/example",
    "art": "Herstellerseite"
   },
   {
    "titel": "unitree_ros2 – ROS-2-Unterstützung für Go2, B2, H1 (GitHub)",
    "url": "https://github.com/unitreerobotics/unitree_ros2",
    "art": "Herstellerseite"
   }
  ]
 },
 "unitree-go2": {
  "aktoren": "12 Gelenkmotoren mit Aluminium-Kniegelenkmotor, Wärmerohr-Kühlung im Gelenk (Joint Heat Pipe Cooler), Leitungsführung innerhalb des Kniegelenks",
  "aktoren_anzahl": 12,
  "max_drehmoment_nm": 45,
  "akku_wh": null,
  "akku_spannung_v": 33.6,
  "akku_chemie": "Lithium-Smart-Akku, 8000 mAh (Standard) bzw. 15000 mAh (Langzeit-Akku, EDU)",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "8-Kern-Hochleistungs-CPU (PRO/X/EDU); EDU optional Hochleistungsmodul, z. B. NVIDIA Orin (40–100 TOPS)",
  "kameras": "HD-Weitwinkelkamera vorn; Tiefenkamera nur bei EDU",
  "sensoren": [
   "4D-LiDAR Unitree L2 (360°×96°, Mindestabstand 0,05 m)",
   "HD-Weitwinkelkamera",
   "Funk-Vektorortungsmodul für Seitenfolge-System ISS 2.0 (nicht AIR)",
   "Fuß-Kraftsensoren (nur EDU)",
   "Tiefenkamera (nur EDU)"
  ],
  "software": "Unitree Go App (Bildübertragung, Kartierung, grafische Programmierung), OTA-Updates, Sprachsteuerung mit KI-Modell (PRO/EDU); Sekundärentwicklung (X eingeschränkt, EDU voll) mit Unitree SDK2 (C++, auf CycloneDDS, Ubuntu 20.04, aarch64/x86_64); ROS 2 (Foxy/Humble) über DDS (unitree_ros2)",
  "schnittstellen": "Dual-Band Wi-Fi 6, Bluetooth 5.2/4.2/2.1, 4G-Modul mit GPS und eSIM (nicht AIR); Fernbedienung >30 m (ISS 2.0)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "5 bis 35 °C",
  "material": "Aluminiumlegierung und hochfester technischer Kunststoff",
  "zertifizierungen": null,
  "wartung": "Nicht staub- und wasserdicht; nicht bei Nässe, Schotter, Stufen >16 cm oder Steigungen >40° betreiben. Eigenmächtiges Zerlegen/Modifizieren und inoffizielle Wartung verboten (Garantieverlust). Ladegerät 33,6 V / 3,5 A. Quetschgefahr an den Kniegelenken.",
  "hinweis": "Basismodell Go2 AIR ohne 8-Kern-CPU-Angabe, ohne 4G/Sprache/ISS; Drehmoment 45 Nm gilt für PRO/X/EDU. Spannung = obere Grenze des Bereichs 28–33,6 V; max. Leistungsaufnahme ca. 3000 W. Laufzeit 1–2 h (EDU-Langzeitakku 2–4 h).",
  "quellen": [
   {
    "titel": "Unitree Go2 – Produktseite mit Spezifikationstabelle",
    "url": "https://www.unitree.com/go2",
    "art": "Herstellerseite"
   },
   {
    "titel": "Unitree Go2 User Manual (online)",
    "url": "https://marketing.unitree.com/article/en/Go2/User_Manual.html",
    "art": "Handbuch"
   },
   {
    "titel": "Unitree SDK2 auf GitHub – Beispiele u. a. für G1, H1, H2, R1, B2, Go2",
    "url": "https://github.com/unitreerobotics/unitree_sdk2/tree/main/example",
    "art": "Herstellerseite"
   },
   {
    "titel": "unitree_ros2 – ROS-2-Unterstützung für Go2, B2, H1 (GitHub)",
    "url": "https://github.com/unitreerobotics/unitree_ros2",
    "art": "Herstellerseite"
   }
  ]
 },
 "anybotics-anymal": {
  "aktoren": "12 elektrische Gelenkantriebe (3 je Bein); Not-Halt-Taster trennt die Aktoren sofort von der Energie",
  "aktoren_anzahl": 12,
  "max_drehmoment_nm": null,
  "akku_wh": 1200,
  "akku_spannung_v": 42.9,
  "akku_chemie": "Lithium-Ionen (28 Ah), mit Batteriemanagement, das bei Temperatur-, Spannungs- oder Stromgrenzen abschaltet",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Schwenk-Neige-Inspektionskopf: Zoomkamera (Full HD 15 fps bis 4K 30 fps, 20-fach optisch, 70,2°–4,1° Sichtfeld) + radiometrische Wärmebildkamera 640 × 512 px; Navigationssensorik für Fahrt bei 0 Lux",
  "sensoren": [
   "Radiometrische Wärmebildkamera 640 × 512 px",
   "Akustische Kamera / Mikrofon (SNR 64 dB, Übersteuerung 120 dB SPL)",
   "Gassensormodul (bis 2 Sensoren: HC, CH4, C3H8, H2S, NH3, CO, CO2, Cl2, SF6, SO2, R134a, NO, NO2, O2)",
   "Hinderniserkennung (≥ 5 cm breit, ≥ 25 cm hoch)",
   "Drucküberwachung der Stickstoff-Überdruckkapselung"
  ],
  "software": "Bordsoftware für Lokalisierung, Kartierung, Pfadplanung, Bewegungsregelung und Diagnose; Betriebsplattform ANYbotics Shift (Maps, Fleet, Insight, Connect) mit REST-API; Cloud oder On-Premises",
  "schnittstellen": "Wi-Fi 6 (2,4/5 GHz), 5G/4G LTE, REST-API (Anbindung an SAP PM, IBM Maximo, AVEVA PI u. a.), Offline-Pufferung an Bord",
  "schutzklasse": "IP65",
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "-10 bis 50 °C (Laden 0 bis 45 °C)",
  "material": null,
  "zertifizierungen": "ATEX EU-Baumusterprüfbescheinigung (Bureau Veritas): Zone 1 und 2, II 2G, Gasgruppe IIB, T4, EPL Gb; Zündschutz durch druckfeste Kapselung, Überdruckkapselung (Stickstoff) und Eigensicherheit; IECEx angekündigt; ISO 27001 (Informationssicherheit)",
  "wartung": "Laden und Stickstoff-Nachfüllen nur im Nicht-Ex-Bereich an der Dockingstation (N2-Reinheit ≥ 99,9 %); vorgesehene Lebensdauer 3 Jahre nach Kauf für Roboter und sicherheitsrelevante Bauteile; Laufzeit > 3 h pro Ladung, autonomes Andocken",
  "hinweis": "Werte gelten für ANYmal X (Broschüre V1, 10/2026, vorläufige Spezifikationen); Gewicht 92 kg, Maße 960 × 596 × 1015 mm.",
  "quellen": [
   {
    "titel": "ANYmal X Broschüre mit technischen Daten (V1, 10/2026)",
    "url": "https://info.anybotics.com/hubfs/Technical%20Documents/ANYmalX_Brochure_web.pdf",
    "art": "Datenblatt"
   }
  ]
 },
 "sony-aibo": {
  "aktoren": "22 Gelenkachsen (Freiheitsgrade): Kopf 3, Maul 1, Hals 1, Hüfte 1, je Bein 3, je Ohr 1, Schwanz 2",
  "aktoren_anzahl": 22,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": 3,
  "akku_wechselbar": false,
  "rechner": "64-Bit-Quad-Core-CPU",
  "kameras": "2 Kameras (Frontkamera in der Nase, SLAM-Kamera am Rücken)",
  "sensoren": [
   "ToF-Sensor",
   "2 Entfernungssensoren",
   "druckempfindlicher/kapazitiver Rückensensor",
   "kapazitive Sensoren Kopf und Kinn",
   "2 × 6-Achsen-IMU (3-Achs-Gyro + 3-Achs-Beschleunigung, Kopf und Rumpf)",
   "Bewegungssensor",
   "Lichtsensor",
   "4 Pfotenballen-Sensoren",
   "4 Mikrofone"
  ],
  "software": "My aibo App (Smartphone/PC), KI-Cloud-Dienst (aibo Basic Plan) mit Datensicherung und System-Software-Updates; selbstständiges Laden an der Ladestation",
  "schnittstellen": "LTE (Mobilfunk-Datenübertragung, SIM-Steckplatz), WLAN IEEE 802.11 b/g/n (2,4 GHz), Ladekontakte; Ladestation 19,5 V DC / 2,3 A",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "5 bis 35 °C",
  "material": null,
  "zertifizierungen": null,
  "wartung": "Akku fest eingebaut, Tausch über Sony-Kundendienst (App meldet 'Zeit für Akkutausch'; Hinweis: wenn Laufzeit auf ca. die Hälfte sinkt); bei Nichtgebrauch alle 6 Monate laden; Kamera-/Sensorabdeckungen nur mit Blasebalg oder weichem Tuch reinigen; Reparatur nur im Sony-Werk (Einsendung in Originalverpackung); Ersatzteile 7 Jahre nach Produktionsende.",
  "hinweis": "Leistungsaufnahme ca. 14 W, Laufzeit ca. 120 min (Standardmodus), Gewicht ca. 2,2 kg.",
  "quellen": [
   {
    "titel": "aibo ERS-1000 – Specification (Sony)",
    "url": "https://us.aibo.com/feature/spec.html",
    "art": "Datenblatt"
   },
   {
    "titel": "aibo ERS-1000 Help Guide (PDF, Sony)",
    "url": "https://helpguide.sony.net/aibo/ers1000/v1/en/print.pdf",
    "art": "Handbuch"
   }
  ]
 },
 "petoi-bittle-x": {
  "aktoren": "9 Digital-Servos (je Bein 2, Hals 1; 10 im Paket inkl. Ersatz) mit kernlosem Motor: Alloy-Servo P1S (Metallgetriebe) oder Lite-Servo P1L (Kunststoffgetriebe), max. 8,4 V; Armaufsatz nur mit Alloy-Servos",
  "aktoren_anzahl": 9,
  "max_drehmoment_nm": null,
  "akku_wh": 7.4,
  "akku_spannung_v": 7.4,
  "akku_chemie": "Li-Ion-Akkupack 7,4 V 1000 mAh (Strom typ./max. 2 A/5 A)",
  "ladezeit_h": 1.5,
  "akku_wechselbar": true,
  "rechner": "BiBoard (ESP32-WROOM-32D, 520 KB SRAM, 16 MB QSPI-Flash, 64-Kbit-EEPROM, 12 PWM-Kanäle); optional Raspberry Pi auf eigenem Sockel",
  "kameras": null,
  "sensoren": [
   "6-Achsen-IMU (MPU6050 oder ICM42670, je nach Verfügbarkeit)",
   "Rücken-Berührungssensor (V2)",
   "Sprachmodul (35+ feste und 10 programmierbare Sprachbefehle)"
  ],
  "software": "Open-Source-Framework OpenCat; Petoi Coding Blocks / Web Coding Blocks (Block-Programmierung), Arduino IDE (C++), OpenCat Python API (serielle Befehle); Petoi Desktop- und Mobile-App",
  "schnittstellen": "Bluetooth, WLAN, serielle UART, I²C, 4 × Grove, USB-C (Programmierung/Daten), Lautsprecher",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Kunststoff (Rahmen und Servogehäuse)",
  "zertifizierungen": null,
  "wartung": "Bausatz (Montage ca. 40 min); Servos einzeln tauschbar, 1 Ersatz-Servo im Paket; Akku zum Laden herausnehmen (USB 5 V/1 A, ca. 1,5 h); Laufzeit ca. 1 h; 1 Jahr Garantie.",
  "hinweis": "Werte für Bittle X V2; Gewicht 269–353 g, 190 × 153 × 107 mm. Servo-Drehmoment nicht angegeben.",
  "quellen": [
   {
    "titel": "Bittle X – Technische Daten (Petoi)",
    "url": "https://www.petoi.com/pages/bittle-x-robot-dog-with-arm-specifications",
    "art": "Datenblatt"
   },
   {
    "titel": "Bittle X V2 – Produktseite (Petoi)",
    "url": "https://www.petoi.com/products/petoi-robot-dog-bittle-x-voice-controlled",
    "art": "Herstellerseite"
   }
  ]
 },
 "boston-dynamics-stretch": {
  "aktoren": "Elektrischer Roboterarm mit 7 Freiheitsgraden auf drehbarem Turm; Vakuumgreifer mit Saugnapf-Array (Kartons bis 23 kg, Multipick mehrerer Kartons pro Schwung); fahrbare, palettengroße Basis mit Radantrieb",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": 2,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Kamerasystem am Wahrnehmungsmast mit eigener Beleuchtung (kein Licht im Trailer nötig); KI-trainierte Bildverarbeitung erkennt Kartons in Echtzeit",
  "sensoren": [
   "Wahrnehmungsmast mit Kameras und Sensoren",
   "Vakuumüberwachung am Saugnapf-Array",
   "Label Sense: Ausrichtung der Kartons mit Etikett zur Scannerseite"
  ],
  "software": "ML-trainiertes Bildverarbeitungssystem (keine Vorprogrammierung von Kartongrößen), Bedienkonsole mit Schritt-für-Schritt-Assistent, Handbediengerät (Pendant), Orbit-Performance-Dashboards, Flottenverwaltung mehrerer Stretch von einer Konsole",
  "schnittstellen": "Drahtlose Kommunikation mit Teleskopförderbändern gängiger Hersteller (fährt mit Stretch mit aus/ein); Orbit-Software",
  "schutzklasse": null,
  "reichweite_mm": 1950,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "5 bis 45 °C",
  "material": null,
  "zertifizierungen": "EU-konform mit Maschinenrichtlinie 2006/42/EG, EMV-Richtlinie 2014/30/EU und Funkanlagenrichtlinie 2014/53/EU",
  "wartung": "Akku hält bis zu 16 h (bis zu zwei Schichten); Schnellladegerät lädt typisch in 2 h auf 90 %; Installation in 5 Tagen oder weniger",
  "hinweis": "Reichweite = max. horizontale Reichweite 1,95 m (vertikal 3,2 m); Gewicht 1300 kg, Grundfläche 1 × 1,25 m, 600–800 Kartons/h. 7 Freiheitsgrade des Arms laut Wikipedia; keine Akkudaten in Wh veröffentlicht.",
  "quellen": [
   {
    "titel": "Stretch Broschüre 2026 mit Spezifikationen",
    "url": "https://bostondynamics.com/wp-content/uploads/2026/03/Stretch-Brochure-2026-Final-1.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "Produktseite Stretch",
    "url": "https://bostondynamics.com/products/stretch/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Wikipedia: Boston Dynamics (Abschnitt Stretch)",
    "url": "https://en.wikipedia.org/wiki/Boston_Dynamics",
    "art": "Fachartikel"
   }
  ]
 },
 "universal-robots-gen7": {
  "aktoren": "6 Drehgelenke (Gelenkarchitektur 2-1-3) mit elektrischen Servoantrieben und Haltebremsen (Safe-Brake-Prüfung beim Abschalten); integrierter Kraft-Momenten-Sensor am Werkzeugflansch",
  "aktoren_anzahl": 6,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Steuerung CB7 Core (bzw. CB7 Compact für Schaltschrankeinbau) mit 16 GB LPDDR5-RAM und 20 GB Flash, Regeltakt 500 Hz; Programmierhandgerät TP7",
  "kameras": null,
  "sensoren": [
   "Kraft-Momenten-Sensor am Werkzeugflansch (±150 N / ±10 Nm, Genauigkeit ±8,3 N / ±0,5 Nm)",
   "Gelenkpositionsgeber und Bremsüberwachung in allen 6 Gelenken",
   "Statusleuchtring am Sockel"
  ],
  "software": "PolyScope X (Version 10.x) auf dem TP7, URScript, 23–26 konfigurierbare Sicherheitsfunktionen",
  "schnittstellen": "Steuerung: MODBUS TCP, EtherNet/IP Adapter, PROFINET; 3× Gigabit-Ethernet RJ45, 2× USB-A, 2× USB-C; 16 DI/16 DO (als 8 zweikanalige Sicherheitspaare nutzbar), 2 AI, 2 AO, 4 Encoder-Eingänge; Werkzeugflansch: M8-I/O (2 DI, 2 DO, 2 AI oder RS-485), M8-Strom 24/48 V, M12-Gigabit-Ethernet",
  "schutzklasse": "IP65 (Arm), IP54 (Steuerung CB7 Core)",
  "reichweite_mm": 1750,
  "wiederholgenauigkeit_mm": 0.08,
  "betriebstemperatur": "0 bis 50 °C (reduzierte Leistung ab 35 °C)",
  "material": "Aluminium, Kunststoff, Stahl",
  "zertifizierungen": "TÜV Rheinland EN ISO 13849-1 (PL d, Kategorie 3), TÜV Rheinland EN ISO 10218-1, cTÜVus / UL 1740, CE (Einbauerklärung), KC, RoHS; Risikobeurteilung nach ISO 12100/ISO 10218-2 und ISO/TS 15066",
  "wartung": "Prüfplan laut Handbuch: monatlich Sichtprüfung der Kabel und Flachringe, halbjährlich/jährlich Funktionsprüfung von Sockel- und Werkzeugschrauben (auch nach Kollision), Dichtringe/Flachringe bei Verschleiß tauschen (IP-Schutz), Luftfilter der Steuerung prüfen und reinigen; Bremsen werden bei jedem Abschalten automatisch getestet; Reparatur laut separatem Service Handbook",
  "hinweis": "Referenzmodell UR10g-1750 (10 kg, 1750 mm); weitere g-Serie-Arme: UR17g-1300 und UR18g-950 (Wiederholgenauigkeit je ±0,05 mm).",
  "quellen": [
   {
    "titel": "UR10g-1750 Technical Data Sheet (Dez. 2026)",
    "url": "https://www.universal-robots.com/manuals/EN/DataSheets/UR10g-1750_techsheet_pdf_online/UR10g-1750_techsheet_en.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "g-Series Installation Manual, PolyScope X 10.15",
    "url": "https://www.universal-robots.com/manuals/EN/PDF/SW10_15/inst-man-gSeries-PolyX-PDF_online/817-667-00_g-Series_Installation_Manual_en_Global.pdf",
    "art": "Handbuch"
   },
   {
    "titel": "g-Series User Manual, PolyScope X 10.15",
    "url": "https://www.universal-robots.com/manuals/EN/PDF/SW10_15/user-manual-unifiedG7-PolyX-PDF_online/000-000-00_g-Series_User_Manual_en_Global.pdf",
    "art": "Handbuch"
   }
  ]
 },
 "fanuc-crx": {
  "aktoren": "6 Achsen mit FANUC-Servomotoren und Untersetzungsgetrieben (Reduzierern); zulässiges Lastmoment am Handgelenk J4/J5/J6 = 34,8/26,0/11,0 Nm (CRX-10iA)",
  "aktoren_anzahl": 6,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Robotersteuerung FANUC R-30iB Mini Plus (kompakte Variante der R-30iB-Plus-Familie, über 250 Softwarefunktionen)",
  "kameras": null,
  "sensoren": [
   "Sensorbasierte Kontakterkennung (Kontaktstopp, Push-to-Escape, Rückzug bei Klemmung)",
   "Dual Check Safety (DCS): sichere Positions- und Geschwindigkeitsüberwachung",
   "optional: FANUC Force Sensor",
   "optional: iRVision 2D/3D-Kameras"
  ],
  "software": "Tablet Teach Pendant mit Drag-and-Drop-Oberfläche (New User Interface / iPendant-Oberfläche), iHMI-Editor, Handführung, ROBOGUIDE-Simulation, ArcTool, iRVision; offizieller FANUC-ROS-2-Treiber mit MoveIt-Unterstützung",
  "schnittstellen": "ROS-2-Treiber (Hochfrequenz-Ansteuerung über Netzwerk); Plug-and-Play-Integration von Greifern/Zubehör der CRX Device Partners",
  "schutzklasse": "IP67 (Körper, Handgelenk und J3-Arm)",
  "reichweite_mm": 1249,
  "wiederholgenauigkeit_mm": 0.04,
  "betriebstemperatur": "0 bis 45 °C",
  "material": null,
  "zertifizierungen": "ISO 10218-1 und ISO 13849-1 zertifiziert; Food-Grade-Varianten mit NSF-H1-Lebensmittelfett",
  "wartung": "Laut Hersteller 8 Jahre wartungsfrei: keine Wartung an Motoren, Reduzierern, Sensoren, Kabeln oder Fett nötig (durch beschleunigte Lebensdauertests belegt); volle Ersatzteilverfügbarkeit und 24/7-Support",
  "hinweis": "Referenzmodell CRX-10iA (10 kg, 1249 mm, 40 kg Eigengewicht, Netz 100–120 oder 200–240 V AC); Baureihe CRX-3iA bis CRX-30iA mit 692–1889 mm Reichweite.",
  "quellen": [
   {
    "titel": "FANUC CRX Series Broschüre 2026 (technische Daten)",
    "url": "https://www.fanucamerica.com/uploads/files/data-sheets/Website-2026-CRX-Brochure.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "CRX Series Collaborative Robots (FANUC America)",
    "url": "https://www.fanucamerica.com/products/series/collaborative",
    "art": "Herstellerseite"
   },
   {
    "titel": "FANUC ROS 2 Driver",
    "url": "https://www.fanucamerica.com/solutions/physical-ai/ros-2-driver",
    "art": "Herstellerseite"
   }
  ]
 },
 "kuka-lbr-iisy": {
  "aktoren": "6 Achsen mit elektrischen Antrieben auf Basis von Industrieroboter-Komponenten; redundante Gelenkmomentsensoren in jeder Achse; integrierte Medien- und Energieführung; Handführung über Commander-Eingabegerät am Armende",
  "aktoren_anzahl": 6,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Robotersteuerung KUKA KR C5 micro-2 (gemeinsame Plattform für Cobots und Industrieroboter)",
  "kameras": null,
  "sensoren": [
   "Redundante Gelenkmomentsensoren in allen 6 Achsen (Kollisionserkennung, Messung von Prozesskräften)",
   "Echtzeit-Erkennung externer Kräfte für Handführung und kraftgeregelte Montage",
   "KUKA ARGUS Sicherheitssystem / dedizierte Sicherheitshardware",
   "LED-Statusanzeige zur Diagnose"
  ],
  "software": "Betriebssystem iiQKA.OS2 mit Assistenten und Vorlagen; Engineering-Suite iiQWorks (virtuelle Inbetriebnahme), iiQWorks.Sim (Offline-Programmierung/Simulation, digitaler Zwilling); iiQKA.SafeOperation (sichere Arbeitsraum-, Positions- und Geschwindigkeitsüberwachung)",
  "schnittstellen": "Feldbus- und I/O-Anbindung, SPS-Integration, Safe I/O und Sicherheitsfeldbus; Anbindung von Bildverarbeitung, Sensoren und Peripherie",
  "schutzklasse": "IP54 (LBR iisy 11 R1300; Variante 3 R760: IP30)",
  "reichweite_mm": 1300,
  "wiederholgenauigkeit_mm": 0.05,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "ESD-konform nach IEC 61340-5-1; optionale Reinraumausführung (CR) bis ISO-Klasse 3; zaunloser MRK-Betrieb nach Risikobeurteilung",
  "wartung": "Klare Diagnose und konkrete Fehlermeldungen in iiQKA.OS2, LED-Statusanzeige; detaillierte Wartungsintervalle nur in nicht öffentlichen KUKA-Datenblättern/Handbüchern",
  "hinweis": "Referenzmodell LBR iisy 11 R1300 (11 kg, 1300 mm, 46,3 kg Eigengewicht); Baureihe 3–15 kg, 760–1300 mm, ±0,05–0,1 mm. KUKA-Datenblätter sind nicht öffentlich, daher keine Temperatur- und Drehmomentwerte.",
  "quellen": [
   {
    "titel": "KUKA Produktbroschüre LBR iisy (08/2026)",
    "url": "https://assets.kuka.com/asset/f4c43d13-384e-4c8c-ae4e-e559f7527dea/LBR-iisy-Cobot-robot.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "Produktseite LBR iisy Cobot (KUKA)",
    "url": "https://www.kuka.com/en-de/products/robotics-systems/industrial-robots/lbr-iisy-cobot",
    "art": "Herstellerseite"
   }
  ]
 },
 "abb-irb-6700": {
  "aktoren": "6 Achsen mit Elektromotoren (neue Motorgeneration, Typ-B-Motoren mit Dichtungs-Kontrollbohrung) und kompakten ölgeschmierten Getrieben; Ausgleichsvorrichtung (Balancing Device) für Achse 2; zulässiges Handgelenkmoment 1324 Nm (Variante 235/2.65)",
  "aktoren_anzahl": 6,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Robotersteuerung ABB IRC5 (Single- oder Dual-Cabinet) bzw. bei neueren Ausführungen OmniCore V250XT/V400XT",
  "kameras": null,
  "sensoren": [
   "Serielle Messplatine (SMB) mit Absolutwert-Positionsgebern, gepuffert durch SMB-Batterie",
   "Überhitzungsüberwachung der Motoren (Supervision-Funktion)",
   "Duty-Time-Counter / Service Information System (Betriebsstundenzähler)"
  ],
  "software": "RAPID-Programmiersprache, RobotWare, FlexPendant-Programmierhandgerät, RobotStudio (Offline-Programmierung/Simulation)",
  "schnittstellen": null,
  "schutzklasse": "IP67 (kompletter Roboter, auch Foundry Plus 2)",
  "reichweite_mm": 2650,
  "wiederholgenauigkeit_mm": 0.04,
  "betriebstemperatur": "+5 bis +50 °C (bei schneller Pressenverkettung max. 40 °C); unter 10 °C Warmlaufphase empfohlen",
  "material": null,
  "zertifizierungen": "Sicherheitstechnik: doppelte überwachte Kreise, Not-Halt, 3-Stufen-Zustimmtaster; EMV/EMI-geschirmt",
  "wartung": "Laut Produkthandbuch: Reinigung regelmäßig; Inspektion Motordichtung, Ausgleichsvorrichtung, Kabelbaum, Schilder, Dämpfer und mech. Anschlag alle 12 Monate; Getriebeölwechsel Achsen 1–6 alle 20.000 Betriebsstunden; Schmierung Lager der Ausgleichsvorrichtung alle 12.000 h; SMB-Batterie alle 36 Monate bzw. bei Warnung; Generalüberholung ca. 40.000 h. Lebensdauer: Getriebe 40.000 h, Ausgleichsvorrichtung 40.000 h, Kabelbaum 40.000 h (normal) / 20.000 h (extrem). MTBF laut Hersteller min. 400.000 h; jährliche Inspektion ca. 20 min.",
  "hinweis": "Referenzmodell IRB 6700-235/2.65 der Erstversion (Datenblatt 2013); Wartungsintervalle aus der Tabellenstruktur des Produkthandbuchs 3HAC044266-001 Rev. AL abgeleitet. Die neue Generation (IRB 6730S/6750S/6760, OmniCore) hat abweichende Daten.",
  "quellen": [
   {
    "titel": "IRB 6700 Datenblatt (ROB0252EN_A, 2013)",
    "url": "https://library.e.abb.com/public/a2698bc8d34a36a048257d4000330712/IRB_6700_EN.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "Product manual IRB 6700 (3HAC044266-001)",
    "url": "https://library.e.abb.com/public/a128082ff9a940b688df57bc9cdba26e/3HAC044266%20PM%20IRB%206700-en.pdf",
    "art": "Handbuch"
   }
  ]
 },
 "amazon-vulcan": {
  "aktoren": "Stationäre Station mit Industrie-Roboterarmen: Stau-Arm (Stow) mit Parallelplatten-Greifer (je Platte ein eingebautes Förderband) und ausfahrbarem Aluminium-„Spatel“, Pick-Arm mit Sauggreifer, zusätzlicher Arm mit Haken zum Zurückziehen der Gummibänder an den Stofffächern",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Stauen: drei Stereokamerapaare an einem Turm (Freiraumschätzung im Fach); Picken: Structured-Light-Tiefenkamera am Greifwerkzeug (ca. 10 Bilder/s während des Herausziehens)",
  "sensoren": [
   "Kraft-Momenten-Sensoren an den Greifwerkzeugen (6 Achsen)",
   "3 Stereokamerapaare am Kameraturm",
   "Structured-Light-Tiefenkamera am Pick-Werkzeug",
   "Sauggreifer mit Vakuum"
  ],
  "software": "„Physical AI“ trainiert mit Tausenden realen Beispielen inkl. Tast-/Kraftdaten; 3D-Segmentierung, Affordanz-Erkennung, Signed Distance Functions und kraftgeregelte Bewegungsplanung; erkennt, wann er Hilfe braucht",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Greif-Spatel aus Aluminium",
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Internes Amazon-System, keine Datenblätter veröffentlicht; arbeitet an Stofffach-Pods (Fächer ca. 30 × 30 cm, im Schnitt bis 10 Artikel) bis ca. 2,4 m Höhe und schafft ca. 75 % aller Artikeltypen. Vulcan Pick lief über 6 Monate im Live-Betrieb (über 12.000 Kundenaufträge).",
  "quellen": [
   {
    "titel": "Amazon: Vulcan, der Roboter mit Tastsinn",
    "url": "https://www.aboutamazon.com/news/operations/amazon-vulcan-robot-pick-stow-touch",
    "art": "Herstellerseite"
   },
   {
    "titel": "Amazon Science: How Amazon's Vulcan robots use touch to plan and execute motions",
    "url": "https://www.amazon.science/blog/how-amazons-vulcan-robots-use-touch-to-plan-and-execute-motions",
    "art": "Fachartikel"
   },
   {
    "titel": "Amazon Science: Vulcan Pick – A robotic system for picking targeted objects from fabric pods",
    "url": "https://www.amazon.science/publications/vulcan-pick-a-robotic-system-for-picking-targeted-objects-from-fabric-pods",
    "art": "Fachartikel"
   }
  ]
 },
 "sony-ace": {
  "aktoren": "Elektrischer Roboterarm mit 8 Achsen: 2 Linearachsen (prismatisch) für schnelle Seitwärtsbewegung + 6 Drehgelenke; Motoren der Gelenke 1 und 2 nach dem Nature-Paper für mehr Leistung und Drehmomentreserve aufgerüstet; Schläger plus Ballbecher am Endeffektor (Aufschlag mit einem Arm)",
  "aktoren_anzahl": 8,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "12 Hochgeschwindigkeitssensoren: 3 ereignisbasierte Kameras (Event-Based Vision Sensor Sony IMX636, Sub-Millisekunden-Auflösung) + 9 Sony-Pregius-Kameras IMX273 mit 200 Hz; Wahrnehmungslatenz 10,2 ms (später ca. 8,5 ms)",
  "sensoren": [
   "3 Event-Kameras Sony IMX636",
   "9 Hochgeschwindigkeitskameras Sony IMX273 (200 Hz)",
   "Ball- und Spin-Erkennung (über 9.000 U/min bzw. 160 U/s)"
  ],
  "software": "Deep Reinforcement Learning in physikgenauer Simulation (Sim2Real), hierarchische Architektur (Strategie getrennt von Motorregelung), Regelung mit 1 kHz; Policy-Netz ca. 4,5 Mio., Critic ca. 51,5 Mio. Gewichte, 9 Schlagtechniken in einem Netz; Aufschläge per Bayes'scher Optimierung",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Forschungsprototyp von Sony AI ohne Datenblatt; Ballrückgabe bis 19,6 m/s. Nach dem Nature-Paper wurde der Sockel per Topologieoptimierung um über 4 kg leichter. Methodenteil des Nature-Papers war nicht abrufbar (HTTP 503).",
  "quellen": [
   {
    "titel": "Projektseite Ace (Sony AI)",
    "url": "https://ace.ai.sony/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Sony AI: What happened after the Nature paper – Ace vs. professional players",
    "url": "https://ai.sony/archive/what-happened-after-the-nature-paper-ace-vs.-professional-players",
    "art": "Herstellerseite"
   }
  ]
 },
 "roborock-saros-z70": {
  "aktoren": "Antriebsräder, Haupt- und Seitenbürste, Wischmodule mit automatischem Heben/Drehen, ausfahrbare Seitenbürste/Wischtuch (FlexiArm) sowie faltbarer 5-Achs-Roboterarm „OmniGrip“ mit Greifer (Nennlast 0,3 kg)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": 92.16,
  "akku_spannung_v": 14.4,
  "akku_chemie": "Li-Ion (14,4 V / 6400 mAh typ.)",
  "ladezeit_h": 2.5,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "2 Kameras: Frontkamera (StarSight-Navigation/Objekterkennung) und Greiferkamera im Roboterarm mit eigener LED-Fülllicht",
  "sensoren": [
   "StarSight Autonomous System 2.0 (vordere und hintere Navigationssensoren, 21-fache Abtastrate ggü. LDS)",
   "VertiBeam seitliche Hinderniserkennung",
   "Wandsensor",
   "Oberflächensensor (oben)",
   "Absturzsensoren (Cliff)",
   "Teppichsensor",
   "Kommunikationssensor (Dock)",
   "Stoßfänger",
   "Einklemmschutz-Sensor und Druckschalter am Armfach",
   "Rückzugssensoren des Roboterarms",
   "Mikrofone (Sprachassistent)"
  ],
  "software": "Roborock-App (Karten, No-Go-Zonen, Steuerung des Roboterarms), Sprachassistent, Erkennung von 108 Hindernistypen",
  "schnittstellen": "WLAN nur 2,4 GHz (Funkmodul nach RED 2014/53/EU)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "4 bis 40 °C (Akkutemperaturbereich laut Handbuch)",
  "material": null,
  "zertifizierungen": "CE (Maschinenrichtlinie 2006/42/EG, Funkrichtlinie 2014/53/EU); geprüft nach EN 60335-1, EN IEC 60335-2-2:2023, EN ISO 12100:2010, EN 62233:2008",
  "wartung": "Hauptbürste und waschbarer Filter alle 2 Wochen reinigen, nach 6–12 Monaten tauschen; Seitenbürste monatlich reinigen, alle 3–6 Monate tauschen; Wischtücher alle 1–3 Monate tauschen; Sensoren, Räder und Ladekontakte nach Bedarf trocken reinigen; Akku bei Lagerung alle 3 Monate laden; Arm nur auf Anweisung des Kundendienstes zerlegen; Reset-Taste unter dem Magnetdeckel.",
  "hinweis": "Akku-Wh aus 14,4 V × 6400 mAh berechnet; Ladezeit 2,5 h ist Herstellerangabe (Schnellladung). Dock: 220–240 V AC, Heißwasser-Moppwäsche 80 °C.",
  "quellen": [
   {
    "titel": "Roborock Saros Z70 User Manual (CE, EN)",
    "url": "https://support.roborock.com/hc/article_attachments/47175483457433",
    "art": "Handbuch"
   },
   {
    "titel": "Roborock Saros Z70 Produktseite (USA)",
    "url": "https://us.roborock.com/pages/roborock-saros-z70",
    "art": "Herstellerseite"
   }
  ]
 },
 "pudu-bellabot-pro": {
  "aktoren": "Elektrische Antriebsräder (Differentialantrieb) mit Stützrädern",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": 4.5,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "2 nach vorn gerichtete Kameras (u. a. RGB-Frontkamera), 3 RGB-D-Tiefensensoren, nach oben gerichteter Sensor für VSLAM",
  "sensoren": [
   "LiDAR (Laser-SLAM)",
   "3 RGB-D-Tiefenkameras",
   "Tablett-Erkennungssensor (visuell)",
   "Nach oben gerichteter Sensor (VSLAM/Marker)",
   "Berührungssensoren",
   "6-Mikrofon-Ringarray",
   "Not-Aus-Schalter"
  ],
  "software": "Android; Navigation VSLAM + Marker + LiDAR-SLAM; Kartenerstellung direkt am Roboter; Modi: Lieferung, Kreuzfahrt, Abräumen, Geburtstag, Führung; Pudu Link Management",
  "schnittstellen": "WLAN 2,4/5 GHz, Bluetooth (BLE/BR/EDR), 4G LTE (FDD/TDD), 3G",
  "schutzklasse": "IP20",
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "0 bis 40 °C, rel. Feuchte ≤ 85 % (Lagerung -20 bis 65 °C); Einsatzhöhe < 2000 m",
  "material": "ABS und Luftfahrt-Aluminiumlegierung",
  "zertifizierungen": "FCC Part 15 (Klasse B), Industry Canada (ISED), WEEE-Kennzeichnung",
  "wartung": "Wöchentlich (ausgeschaltet): Tabletts, Antriebs- und Stützräder von Haaren/Schmutz befreien; LiDAR, Kameras und Tiefensensoren mit sauberem Tuch oder Linsenreiniger reinigen. Monatlich: Gehäuse abwischen. Akku bei 20 % laden; Reparatur nur durch geschultes Personal.",
  "hinweis": "Akku: 25,6 Ah, Betriebsspannung DC 23–29,4 V, Ladegerät 29,4 V / 8 A (AC 100–240 V) – Nennspannung und Zellchemie nicht angegeben, daher keine Wh-Berechnung. Laufzeit 11 h ohne Last.",
  "quellen": [
   {
    "titel": "BellaBot Pro User Manual (mehrsprachig, PDF)",
    "url": "https://resource-wangsu.helplook.net/docker_production/nqpdhq/article/2ByanRUk/attachments/BellaBot_Pro_User_Manual-multilanguage.pdf",
    "art": "Handbuch"
   },
   {
    "titel": "BellaBot Pro Produktseite",
    "url": "https://www.pudurobotics.com/en/products/bellabotpro",
    "art": "Herstellerseite"
   }
  ]
 },
 "keenon-dinerbot-t10": {
  "aktoren": "Elektrische Antriebsräder mit Omni-Stützrädern; beweglicher Kopf (reagiert auf Fahrt, Berührung, Lieferung)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": 729.6,
  "akku_spannung_v": 25.6,
  "akku_chemie": null,
  "ladezeit_h": 5.5,
  "akku_wechselbar": false,
  "rechner": null,
  "kameras": "4 Stereo-Vision-Sensoren, 1 RGB-Kamera, Bildmodul für VSLAM-Positionierung, Tablett-Kamera (KI-Tabletterkennung)",
  "sensoren": [
   "LiDAR (in der hinteren „Radar“-Ebene)",
   "4 Stereo-Vision-Sensoren",
   "Bildpositionierungsmodul (VSLAM)",
   "Tablett-Erkennungsmodul",
   "Berührungssensoren / Touch-Bedienung",
   "Not-Aus-Taster"
  ],
  "software": "KEENON-Patentalgorithmen zur Routenplanung, Multi-Roboter-Flottensteuerung (auch gemischte Modelle), Catering-App, KEENON Cloud Platform, Mobile App, Deployment-Tool für Kartenerstellung",
  "schnittstellen": "WLAN 2412–2472 MHz (max. 17,73 dBm), zusätzliches 2,4-GHz-Funkmodul ESP01 (max. 17,65 dBm), Ruf-Pager/Rufknopf, G-BOX, Benachrichtigungsglocke",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "0 bis 40 °C, 20–80 % rF (Lagerung -15 bis 45 °C)",
  "material": null,
  "zertifizierungen": null,
  "wartung": "Gehäuse und LiDAR wöchentlich trocken abwischen (LiDAR nie nass), Stereokamera und Bildmodul wöchentlich, Tablett-Kamera und Ladeelektroden monatlich, Lenkrollen monatlich prüfen, Tablettmatten täglich; Akku nur durch KEENON-Service warten/tauschen; bei Nichtbenutzung alle 3 Monate laden. Auslegungs-Lebensdauer 20.000 h; Demontageanleitungen (Bildschirm, UI-Platine usw.) als Video verfügbar.",
  "hinweis": "Akku DC 25,6 V / 28,5 Ah laut Handbuch (Wh daraus berechnet), Zellchemie nicht angegeben. Ladezeit 5,5 h gilt für 15–100 %. Laufzeit 9–12,5 h (Website) bzw. 10–12 h (Handbuch).",
  "quellen": [
   {
    "titel": "KEENON DINERBOT T10 Product Manual (Docs Center)",
    "url": "https://doc.keenonrobot.com/dashboard/en/h8ec9gwrqos94to6mob7qqi9",
    "art": "Handbuch"
   },
   {
    "titel": "Restaurant Robot Maintenance and Servicing Manual (KEENON Docs Center)",
    "url": "https://doc.keenonrobot.com/dashboard/en/g80l50hic8f7g8vfrqmmulnu",
    "art": "Handbuch"
   },
   {
    "titel": "DINERBOT T10 Produktseite",
    "url": "https://www.keenon.com/en/product/T10",
    "art": "Herstellerseite"
   }
  ]
 },
 "bear-robotics-servi-plus": {
  "aktoren": "Elektrischer Fahrantrieb mit aktiver Federung (für stabile Suppen-/Getränkelieferung)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": 6,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [
   "Hinderniserkennung in alle Richtungen (Sensortyp vom Hersteller nicht genannt)"
  ],
  "software": "Multi-Roboter-Modus mit zentraler Flottensteuerung (Dashboard), Echtzeit-Umplanung, Geschwindigkeits- und Park-Presets",
  "schnittstellen": "Bedienung über externes Tablet oder angebauten 10,4-Zoll-Touchscreen; Rufknopf (Zubehör); Auto-Ladestation oder Kabel-Ladegerät",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "NSF-zertifiziert (Hygiene); laut Hersteller spritzwassergeschützt",
  "wartung": "Tablett-Komponenten spülmaschinenfest; Software-Updates und Support durch Bear Robotics; Installation/Kartierung durch Field-Engineers vor Ort (2–3 Tage).",
  "hinweis": "Kaum technische Detaildaten öffentlich (Handbuch nur passwortgeschützt bei SoftBank Robotics). Ladezeit laut Hersteller 4–6 h, Laufzeit 10–12 h; Akku-, Sensor- und Rechnerdaten unbekannt.",
  "quellen": [
   {
    "titel": "Servi Plus Produktseite (Spezifikationen)",
    "url": "https://www.bearrobotics.ai/servi-plus",
    "art": "Herstellerseite"
   },
   {
    "titel": "Bear Robotics FAQ",
    "url": "https://www.bearrobotics.ai/faq",
    "art": "Herstellerseite"
   }
  ]
 },
 "relay-robotics-relay": {
  "aktoren": "Elektrischer Fahrantrieb; verschließbares Transportfach (41 l / 10 gal)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Kameras (Anzahl/Typ nicht veröffentlicht)",
  "sensoren": [
   "LiDARs",
   "Kameras",
   "Weitere Sicherheitssensoren"
  ],
  "software": "Autonome Navigation mit dynamischer Live-Karte, fährt selbstständig Aufzug, Live-Tracking auf Karte, Lieferhistorie; Flottenserver ROC (Relay/Savioke Operations Center) mit REST-API v2 (Endpunkte robots, places, tasks; Programme Delivery, Goto, Wander)",
  "schnittstellen": "REST-API (HTTP/JSON, Authentifizierung per X-API-TOKEN), Aufzugsanbindung, Authentifizierungsoptionen für Empfänger",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Lädt sich zwischen Lieferungen automatisch an der Ladestation; überwacht laufend den Akkustand und fährt bei niedrigem Stand selbst zum Dock.",
  "hinweis": "Hersteller veröffentlicht keine Akku-, Maß- oder Sensormodell-Daten.",
  "quellen": [
   {
    "titel": "Relay Robotics Startseite / FAQ",
    "url": "https://relayrobotics.com/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Relay für Hotels",
    "url": "https://relayrobotics.com/relay-delivery-robots-for-hotels",
    "art": "Herstellerseite"
   },
   {
    "titel": "Relay Robot API Dokumentation (ROC 2.2)",
    "url": "https://docs.relayrobotics.com/api-2.2/",
    "art": "Handbuch"
   }
  ]
 },
 "keyi-loona": {
  "aktoren": "2 bürstenlose Außenläufer-DC-Servomotoren (Räder) + 4 bürstenbehaftete DC-Servomotoren (Körper und Ohren)",
  "aktoren_anzahl": 6,
  "max_drehmoment_nm": null,
  "akku_wh": 14.99,
  "akku_spannung_v": 11.1,
  "akku_chemie": "Li-Ion, 1350 mAh",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Hauptprozessor mit 5 TOPS KI-Leistung, Co-Prozessor Cortex-M4 (100 MHz), Audio-DSP Dual-Core 360 MHz; 2 GB LPDDR4, 8 GB eMMC 5.0",
  "kameras": "1 × 720p-RGB-Kamera",
  "sensoren": [
   "3D-ToF-Sensor",
   "Berührungssensor",
   "3-Achs-Beschleunigungssensor",
   "3-Achs-Gyroskop",
   "4-Mikrofon-Array (Schallortung)"
  ],
  "software": "Loona-App, ChatGPT-Anbindung (Sprache/Bild), Gesichts- und Gestenerkennung, Programmierung mit Google Blockly",
  "schnittstellen": "WLAN Dualband 2,4/5,8 GHz (802.11 a/b/g/n), USB-C-Ladeanschluss, Ladekontakte für Dockingstation; 2,4-Zoll-LCD, 2-W-Lautsprecher",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "Datenschutz unabhängig gegen DSGVO-Anforderungen geprüft (laut Hersteller)",
  "wartung": "Fährt bei niedrigem Akku selbstständig zur Ladestation; Laufzeit ca. 2 h; Software-Updates über WLAN; Support-Center des Herstellers.",
  "hinweis": "Akku-Energie aus 1350 mAh × 11,1 V berechnet; Gewicht 2,42 lb (≈ 1,1 kg).",
  "quellen": [
   {
    "titel": "Loona – Produktseite mit Spezifikation (KEYi Tech)",
    "url": "https://keyirobot.com/products/loona",
    "art": "Herstellerseite"
   }
  ]
 },
 "makeblock-mbot2": {
  "aktoren": "DC-Motoren für den Radantrieb (Differenzialantrieb); 8 Anschlüsse für zusätzliche Motoren/Servos",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": "LiPo, eingebaut, 2500 mAh",
  "ladezeit_h": 1,
  "akku_wechselbar": false,
  "rechner": "CyberPi-Hauptplatine: Xtensa 32-Bit LX6 Dual-Core, 240 MHz, 8 MB SPI-Flash, 8 MB PSRAM",
  "kameras": null,
  "sensoren": [
   "Lichtsensor (CyberPi)",
   "Mikrofon (CyberPi)",
   "Gyroskop (CyberPi)",
   "Beschleunigungssensor (CyberPi)",
   "Ultraschallsensor",
   "Quad-RGB-Liniensensor",
   "optional: Temperatur-, IR-Sender/-Empfänger und über 20 weitere mBuild-Sensoren",
   "optional: AI Camera 2.0 Vision-Modul"
  ],
  "software": "mBlock (blockbasiert wie Scratch, Python, Machine Learning, IoT), Makeblock-App; Arduino IDE (C/C++) auf CyberPi; kompatibel mit Windows, macOS, Linux, Android",
  "schnittstellen": "USB, Bluetooth (optional), 2,4-GHz-WLAN (optional), mBuild-Port (über 10 Module verkettbar), 8 Motor-/Servo-Ports",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Aluminiumlegierung (Fahrgestell)",
  "zertifizierungen": null,
  "wartung": "Laden per USB-Kabel ca. 1 h, Spielzeit ca. 5 h; mehrfach zerlegbar, Hauptplatine und Sensormodule wiederverwendbar; Firmware-Updates und Fehlerbehebung über Makeblock-Hilfe-Center; Schaltpläne und Python-API offen dokumentiert.",
  "hinweis": "Höchstgeschwindigkeit 20 cm/s; Maße 90 × 180 × 130 mm. Akkuspannung nicht angegeben.",
  "quellen": [
   {
    "titel": "mBot2 – Produktseite mit Spezifikation (Makeblock)",
    "url": "https://www.makeblock.com/pages/mbot2-coding-robot",
    "art": "Herstellerseite"
   }
  ]
 },
 "groove-x-lovot": {
  "aktoren": "11 Freiheitsgrade, davon 2 Antriebsräder mit Radnabenmotoren (In-Wheel) + 1 Lenkrolle; Räder fahren beim Hochheben automatisch ein",
  "aktoren_anzahl": 11,
  "max_drehmoment_nm": null,
  "akku_wh": 52,
  "akku_spannung_v": null,
  "akku_chemie": "LFP (Lithium-Eisenphosphat)",
  "ladezeit_h": 0.5,
  "akku_wechselbar": null,
  "rechner": "NVIDIA Jetson Orin NX (1024 GPU-Kerne, 32 Tensor-Kerne, 8 CPU-Kerne, bis 100 TOPS); 512 GB Speicher",
  "kameras": "Halbkugel-Kamera oben im Sensorhorn (Rundumsicht), Horn-Frontkamera, Tiefenkamera; Wärmebildkamera (Thermografie) im Sensorhorn",
  "sensoren": [
   "4 Mikrofone (Halbkugel-Mikrofon, Richtungserkennung)",
   "Helligkeitssensor",
   "Temperatur-/Feuchtesensor",
   "IMU",
   "Entfernungssensor",
   "Hindernissensor",
   "Berührungssensoren am ganzen Körper",
   "Sicherheitsschalter (Sensorhorn abgenommen)"
  ],
  "software": "Eigenes KI-System mit Deep Learning (Echtzeit-Verhaltenssteuerung), autonome Navigation (SLAM-ähnlich, aus Autonomes-Fahren-Technik), Smartphone-App; laufende Software-Updates über Monatsabo",
  "schnittstellen": "Bluetooth, WLAN, Infrarot, NFC, USB-C (Software-Update per USB-Speicher), Ladekontakte; Ladestation 'Nest' mit Ultraschall-/Infrarot-Leitsystem",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Weiche Seitenpaneele (Soft-Touch), dehnbare 'Base Wear'-Stoffhülle",
  "zertifizierungen": null,
  "wartung": "Fährt selbstständig zum Nest (Ladestation, ca. 300 W beim Laden); Reparatur und Verschleißteile über 'LOVOT Hospital' und 'LOVOT Concierge' (Support-Center), Reparaturabdeckung im Monatsplan; laut Hersteller kein Support-Ende für irgendein Modell (Stand Mai 2024); Internetverbindung innerhalb von 30 Tagen nach Erststart nötig.",
  "hinweis": "Werte für LOVOT 3.0; Betriebszyklus ca. 30–45 min Betrieb + 15–30 min Laden (Ladezeit = Obergrenze); ca. 50 W Leistungsaufnahme, ca. 4,6 kg, 1–2 km/h.",
  "quellen": [
   {
    "titel": "LOVOT – Technology & LOVOT 3.0 Specs (GROOVE X)",
    "url": "https://lovot.life/en/technology/",
    "art": "Datenblatt"
   },
   {
    "titel": "LOVOT – FAQ (GROOVE X)",
    "url": "https://lovot.life/en/faq/",
    "art": "Herstellerseite"
   }
  ]
 },
 "robotis-turtlebot3": {
  "aktoren": "2 DYNAMIXEL-Smart-Servos als Radantrieb (Differenzialantrieb): Burger XL430-W250-T (Kunststoffgetriebe 258,5:1, 1,4 Nm bei 11,1 V), Waffle Pi XM430-W210-T (Vollmetallgetriebe 212,6:1, 2,7 Nm bei 11,1 V); Geschwindigkeits-, Drehmoment- und Positionsregelung",
  "aktoren_anzahl": 2,
  "max_drehmoment_nm": 1.4,
  "akku_wh": 19.98,
  "akku_spannung_v": 11.1,
  "akku_chemie": "Lithium-Polymer 11,1 V 1800 mAh 5C",
  "ladezeit_h": 2.5,
  "akku_wechselbar": true,
  "rechner": "Raspberry Pi 4 (SBC) + Steuerplatine OpenCR1.0 mit 32-Bit ARM Cortex-M7 (216 MHz, 462 DMIPS)",
  "kameras": "Burger: keine; Waffle Pi: Raspberry Pi Camera Module v2.1",
  "sensoren": [
   "360°-LiDAR ROBOTIS LDS-02",
   "IMU (3-Achs-Gyroskop + 3-Achs-Beschleunigung) auf OpenCR",
   "Rad-Encoder in den DYNAMIXEL-Servos",
   "optional: Berührungs-, Infrarot-, Farbsensoren"
  ],
  "software": "ROS / ROS 2 (Open-Source-Plattform von Open Robotics/ROBOTIS), SLAM, Navigation, Gazebo-Simulation; Open-Source-Firmware (Arduino-kompatibel), DYNAMIXEL SDK/Wizard; CAD-Daten offen (Onshape)",
  "schnittstellen": "USB (PC/Firmware), JTAG; OpenCR: UART ×3, CAN ×1, SPI ×1, I²C ×1, ADC ×5, 18 GPIO, 32 Arduino-Pins, DYNAMIXEL-Ports RS485 ×3 / TTL ×3; Spannungsausgänge 3,3 V/0,8 A, 5 V/4 A, 12 V/1 A; WLAN/Bluetooth über Raspberry Pi; Waffle Pi: Fernbedienung RC-100B + BT-410 (Bluetooth 4 BLE)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "-5 bis +72 °C (Servo XL430, Burger); -5 bis +80 °C (Servo XM430, Waffle Pi)",
  "material": "Spritzgegossener Kunststoff (Waffle-Platten), Abstandsbolzen M3",
  "zertifizierungen": null,
  "wartung": "Modularer Bausatz: DYNAMIXEL-Servos, SBC, Sensoren einzeln tausch- und umbaubar; Firmware-Upgrade per USB/JTAG; Schaltpläne, Gerber, Stückliste und Firmware der OpenCR offen; Netzteil 12 V DC / 5 A.",
  "hinweis": "Max. Drehmoment = Burger-Servo XL430 bei Akkuspannung 11,1 V (Waffle Pi XM430: 2,7 Nm). Burger: 0,22 m/s, 15 kg Nutzlast, 1 kg, Laufzeit 2,5 h; Waffle Pi: 0,26 m/s, 30 kg, 1,8 kg, 2 h.",
  "quellen": [
   {
    "titel": "TurtleBot3 – Features/Spezifikation (ROBOTIS e-Manual)",
    "url": "https://emanual.robotis.com/docs/en/platform/turtlebot3/features/",
    "art": "Handbuch"
   },
   {
    "titel": "DYNAMIXEL XL430-W250 (ROBOTIS e-Manual)",
    "url": "https://emanual.robotis.com/docs/en/dxl/x/xl430-w250/",
    "art": "Datenblatt"
   },
   {
    "titel": "DYNAMIXEL XM430-W210 (ROBOTIS e-Manual)",
    "url": "https://emanual.robotis.com/docs/en/dxl/x/xm430-w210/",
    "art": "Datenblatt"
   }
  ]
 },
 "tennibot-partner-v2": {
  "aktoren": null,
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [],
  "software": null,
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": null,
  "quellen": []
 },
 "intuitive-da-vinci-5": {
  "aktoren": "Elektromechanischer Patient Side Cart (Roboterarchitektur identisch mit da Vinci Xi IS4000) mit EndoWrist-Instrumenten; Surgeon Console mit Master-Tool-Manipulatoren (MTM), die haptisches Kraft-Feedback übertragen",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Laut Hersteller 10.000-fache Rechenleistung gegenüber da Vinci Xi (Prozessor nicht genannt)",
  "kameras": "3D-Endoskop (Schaft 8,8 mm, ca. 600 mm lang) mit Spitzenheizung gegen Beschlagen und Firefly-Fluoreszenz (785 nm); 4-fache Pixelzahl ggü. X/Xi/SP; 4K-Übersichtsmonitor am Tower; kleinerer, beweglicher 3D-Viewer an der Konsole",
  "sensoren": [
   "Kraftsensoren in 6 Force-Feedback-Instrumenten (u. a. Large Needle Driver, Cadiere, Maryland Bipolar)",
   "Instrumenten-Tracking"
  ],
  "software": "Neue Bedienoberfläche: Head-in-Menü, Digital Swap, Instrumenten-Tracking, Video-Replay in der Konsole, Mobile Login; Software-Dokumentationsstufe „Enhanced“ (FDA)",
  "schnittstellen": "Touchscreens an Tower, Konsole und Patient Cart; integrierter Insufflator (CO2 Haus- oder Flaschenanschluss); integriertes HF-Chirurgiegerät E-200",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "FDA 510(k) K232610 (14.03.2024, Model IS5000), weitere 510(k) K241284 und K243641 (2024); geprüft nach IEC 60601-1, IEC 60601-1-2, IEC 60601-2-18, IEC 60601-2-2, IEC 60825-1",
  "wartung": "Endoskope werden in Edelstahl-Sterilisationstray (max. 13 lb inkl. Endoskop) mit STERRAD- bzw. STERIS-V-PRO-Zyklen sterilisiert; Force-Feedback-Instrumente nicht rückwärtskompatibel mit Xi.",
  "hinweis": "Indikation (USA): urologische, allgemein-/gynäkologisch-laparoskopische und thorakoskopische Eingriffe bei Erwachsenen; Force-Feedback-Nadelhalter bei Hysterektomie/Myomektomie kontraindiziert. Armanzahl nicht in den geprüften Quellen genannt.",
  "quellen": [
   {
    "titel": "da Vinci 5 Produktseite",
    "url": "https://www.intuitive.com/en-us/products-and-services/da-vinci/5",
    "art": "Herstellerseite"
   },
   {
    "titel": "FDA 510(k) Summary K232610 – da Vinci Surgical System IS5000",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/pdf23/K232610.pdf",
    "art": "Datenblatt"
   }
  ]
 },
 "medtronic-hugo": {
  "aktoren": "Bis zu 4 modulare Arm-Carts (Endoskop/Instrument austauschbar), je Setup-Arm + ausfahrbarer Roboterarm mit Instrument Drive Unit (IDU); elektromagnetisch betätigte Gelenke, 7 Freiheitsgrade, 510° Bewegungsbereich, Tilt-Gelenk",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Systemrechner im mobilen System Tower (Typ nicht genannt)",
  "kameras": "Karl Storz 10 mm SPIES 3D-Endoskop (0°/30°) oder Karl Storz 10 mm TIPCAM1 Rubina (0°/30°, ICG-Fluoreszenz); HD-Display für das OP-Team (ORTI)",
  "sensoren": [
   "Head-Tracking über 3D-Brille (stoppt Bewegung, wenn Chirurg wegschaut)",
   "Handerkennung an den Griffen",
   "Kollisionserkennung der Arme mit Alarm"
  ],
  "software": "Teleoperation mit festem mechanischem Remote Center of Motion; Touch Surgery Ecosystem (KI-gestützte Videoanalyse); Software/Cybersecurity nach FDA-Guidance 2023",
  "schnittstellen": "Kabelverbundene Komponenten (Tower, offene Konsole mit pistolenartigen Griffen und Fußpedalen je Energieart); integrierter Covidien Valleylab FT10 HF-Generator; LigaSure RAS",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "10 bis 30 °C, 30–75 % rF (nicht kondensierend), 700–1060 hPa",
  "material": null,
  "zertifizierungen": "FDA 510(k) K250725 (03.12.2025, urologische Eingriffe, Produktcode SCV), weiteres 510(k) K261444 (13.11.2026); IEC 60601-2-2; laut Medtronic in über 35 Ländern verfügbar",
  "wartung": "9 wiederverwendbare Handgelenk-Instrumente (unsteril geliefert): Ultraschallreinigung 40 kHz/280 W 20–40 min, Dampfsterilisation 132 °C 4 min oder 135 °C 3 min; Einweg-Abdeckungen EO-sterilisiert; Trokare VersaOne 8 oder 11 mm.",
  "hinweis": null,
  "quellen": [
   {
    "titel": "Hugo RAS System Produktseite",
    "url": "https://www.medtronic.com/covidien/en-us/robotic-assisted-surgery/hugo-ras-system.html",
    "art": "Herstellerseite"
   },
   {
    "titel": "FDA 510(k) Summary K250725 – Hugo RAS System",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/pdf25/K250725.pdf",
    "art": "Datenblatt"
   }
  ]
 },
 "cmr-surgical-versius": {
  "aktoren": "Modulare Bedside Units (1 Visualisierungsarm + bis zu 3 Instrumentenarme) auf fahrbaren Wagen mit Bremse; Instrumentenarm mit 11 bewegten Gelenken (J1–J8 Armpositionierung, J9–J11 Instrumentenbewegung), elektromagnetisch betätigt, 7 Freiheitsgrade, 710° interne Reichweite",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "3D-HD-Endoskop 10 mm (0°/30°, Richard Wolf Panoview); Versius Plus: Kamera mit 2 Bildsensoren (sichtbar, stereo) + 2 NIR-Bildsensoren für Fluoreszenz-Overlay",
  "sensoren": [
   "Handerkennung an den Joystick-Handcontrollern",
   "Kollisionserkennung mit Alarm",
   "NIR-Bildsensoren (Versius Plus)"
  ],
  "software": "Software-definiertes Remote Center of Motion („Port Training“), Arm-Modi (Surgical, Compliant, Sleep, Locked), HUD-Overlay; Software-Update mit Versius Plus",
  "schnittstellen": "Offene Surgeon Console als Strom- und Datenhub für alle Bedside Units (Kabel); Hilfsbildschirm 2D/3D; Kommunikationsport zur NIR-Lichtquelle; HF-Anschluss für Elektrochirurgie",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "15 bis 27 °C, 30–75 % rF, 700–1060 hPa",
  "material": null,
  "zertifizierungen": "FDA De Novo DEN230078 (11.10.2024, Cholezystektomie), FDA 510(k) K252111 (16.12.2025, Versius Plus) und K261252 (21.10.2026); IEC 60601-1, -1-2, -1-6, -1-8, -2-18, -2-2, IEC 80601-2-77 (RASE)",
  "wartung": "5-mm-Instrumente wiederverwendbar mit vorprogrammierter Maximalzahl an Einsätzen; Aufbereitung: Ultraschallreinigung 40 kHz, Dampfsterilisation 134–137 °C 3–18 min; Einweg-Sterilabdeckungen für Arme und Kamerakopf.",
  "hinweis": "Werte zu Gelenken/Reichweite in Grad aus FDA-Dokumenten (keine mm-Reichweite veröffentlicht).",
  "quellen": [
   {
    "titel": "Versius Produktseite",
    "url": "https://www.cmrsurgical.com/versius",
    "art": "Herstellerseite"
   },
   {
    "titel": "FDA De Novo Decision Summary DEN230078 – Versius",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN230078.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "FDA 510(k) Summary K252111 – Versius Plus",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/pdf25/K252111.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "FDA 510(k) Summary K250725 (Vergleichstabelle Hugo/Versius)",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/pdf25/K250725.pdf",
    "art": "Datenblatt"
   }
  ]
 },
 "stryker-mako-4": {
  "aktoren": "Haptischer Roboterarm (AccuStop) als „intelligenter“ Werkzeughalter mit software-definierten Grenzen; integriertes Schneidsystem mit MICS-3-Handstück (Säge/Fräse)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Computer im Stryker Q Guidance System (Typ nicht genannt)",
  "kameras": "Optischer Detektor/Kamera FP8000 (großes Sichtfeld, laut Stryker bis 15× schneller als Wettbewerber bei Wirbelsäule)",
  "sensoren": [
   "Optisches Tracking (Arrays an Knochen und Endeffektor)",
   "End-Effector-Tracking des Roboterarms"
  ],
  "software": "3D-CT-basierte Planung; Anwendungen Total Knee, Total Hip (5.0), Partial Knee, Shoulder (Blueprint-Planung), Spine (Copilot mit Tiefenstopp)",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "FDA 510(k) (Produktcode OLO, 21 CFR 882.4560): u. a. K260222 Total Knee (25.02.2026), K243751 Total Hip 5.0 (05.03.2025), K242373 Shoulder (07.11.2024)",
  "wartung": "Wiederverwendbare und Einweg-Instrumente; Systemkomponenten: Roboterarm, Q Guidance System, Kamerastativ, Schneidsystem.",
  "hinweis": "Klinische Studien berichten Spaltabstände innerhalb ±1–2 mm; keine offizielle Wiederholgenauigkeit des Arms veröffentlicht.",
  "quellen": [
   {
    "titel": "Mako SmartRobotics Übersicht",
    "url": "https://www.stryker.com/us/en/joint-replacement/systems/Mako_SmartRobotics_Overview.html",
    "art": "Herstellerseite"
   },
   {
    "titel": "FDA 510(k) Summary K260222 – Mako Total Knee",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260222.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "FDA 510(k) Summary K242373 – Mako Shoulder",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/pdf24/K242373.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "Mako Total Knee Clinical Summary (Broschüre)",
    "url": "https://www.stryker.com/content/dam/commercial/usa/joint-replacement/met/JR-MTKA-BROC-2755300-EN_US.pdf",
    "art": "Fachartikel"
   }
  ]
 },
 "distalmotion-dexter": {
  "aktoren": "2 Patient Carts mit je Hub (Aktoren für Instrumenten-Mikrobewegungen), Instrumentenarm (Makrobewegungen) und Ausleger; passive Master-Arme an der Konsole übertragen die Bewegungen",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Keine eigene Kamera: offene Architektur für vorhandene Laparoskopie-Türme/Endoskope; Endoskop wird von Drittanbieter-Arm (SOLO) auf Endoskop-Cart geführt",
  "sensoren": [
   "Griffe und Pedale an der Konsole (Kupplung Instrumente, Endoskopsteuerung)"
  ],
  "software": "Software mit Sicherheitsarchitektur und Bewegungsregelung; Wechsel Laparoskopie/Robotik ohne Neu-Docking",
  "schnittstellen": "Steril abgedeckte Konsole (Chirurg bleibt im Sterilfeld, sitzend oder stehend) mit 2 Griffen und 2 Pedalen; Sterile Interfaces mit elektrischer Barriere; 5 Instrumente (Nadelhalter, Bipolar Johann/Maryland, Monopolar Schere/Haken; 770 Vp bipolar, 4000 Vp monopolar)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "FDA De Novo DEN230084 (25.10.2024, u. a. Leistenhernie), weitere 510(k): K250435, K251197, K260653, K261398, K262389 (bis 07.12.2026); IEC 60601-1, -1-2, -1-6, -2-18, -2-2, IEC 80601-2-77, IEC 62366-1",
  "wartung": "Wiederverwendbare Zubehörteile (Griffe, Incision Pointer, Notfall-Lösewerkzeug) in Aufbereitungstray; Lebensdauertest 30 Aufbereitungszyklen; Notfall-Lösewerkzeug öffnet Instrumentenbacken bei Systemausfall; Docking ca. 4 min.",
  "hinweis": null,
  "quellen": [
   {
    "titel": "Dexter Produktseite",
    "url": "https://www.distalmotion.com/dexter",
    "art": "Herstellerseite"
   },
   {
    "titel": "FDA De Novo Decision Summary DEN230084 – Dexter L6",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN230084.pdf",
    "art": "Datenblatt"
   }
  ]
 },
 "medicaroid-hinotori": {
  "aktoren": "Operation Unit mit 8-achsigen Operationsarmen (bewegen sich wie menschliche Arme); docking-freies Konzept mit softwarebasiertem Pivotpunkt",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Full-HD-3D-Visionssystem (Surgeon Cockpit mit 3D-Viewer)",
  "sensoren": [],
  "software": "Software-Pivot ohne Docking an Trokare; Fernchirurgie-fähig (Demonstration Straßburg–Kobe über ca. 23.000 km mit NTT-Netz, 2025)",
  "schnittstellen": "Surgeon Cockpit und Operation Unit getrennt aufstellbar; Fernverbindung über Hochgeschwindigkeitsnetz (Demonstration)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "Japan (Zulassung 2020; Erweiterung Gastroenterologie/Gynäkologie 2022), Singapur 2023, Malaysia 2024, Vietnam 2026, CE-Kennzeichnung nach MDR (Juli 2026)",
  "wartung": null,
  "hinweis": "Medicaroid veröffentlicht kaum technische Daten; Armanzahl, Maße und Instrumentendaten nicht in den geprüften Quellen.",
  "quellen": [
   {
    "titel": "hinotori Produktseite (EN)",
    "url": "https://www.medicaroid.com/en/product/hinotori/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Pressemitteilung CE-Kennzeichnung MDR (09.07.2026)",
    "url": "https://www.medicaroid.com/en/release/pdf/260709_en.pdf",
    "art": "Herstellerseite"
   },
   {
    "titel": "Pressemitteilung Fernchirurgie Europa–Japan (17.06.2025)",
    "url": "https://www.medicaroid.com/en/release/pdf/250617_en.pdf",
    "art": "Herstellerseite"
   }
  ]
 },
 "microport-toumai": {
  "aktoren": "Master-Slave-Teleoperation mit hochflexiblen chirurgischen Instrumenten (Armanzahl nicht veröffentlicht)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "3D-Laparoskop-System mit hochauflösender stereoskopischer Sicht",
  "sensoren": [],
  "software": "Telechirurgie: transkontinental Orlando–Luanda (~11.000 km, Glasfaser ~13.000 km) mit mittlerer Round-Trip-Latenz 143 ms (Ziel < 200 ms); auch über Starlink-Satellit erprobt",
  "schnittstellen": "Fernsteuerung über Glasfaser-/Satellitennetz (Telechirurgie)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "NMPA-Registrierung 20223010108 (China); CE MDR (Reg.-Nr. MDR778077), CE MDR für Telechirurgie (Juni 2026); USA: nur Prüfgerät unter FDA-IDE (keine Zulassung)",
  "wartung": null,
  "hinweis": "Hersteller veröffentlicht nur wenige Hardwaredaten; Werte zur Latenz stammen aus einer Studie (Nature, Dez. 2026).",
  "quellen": [
   {
    "titel": "Toumai Produktseite (MicroPort MedBot)",
    "url": "https://www.medbotsurgical.com/en/patientcare/robot/miniaowaike",
    "art": "Herstellerseite"
   },
   {
    "titel": "Nature-Studie transkontinentale Telechirurgie mit Toumai (News)",
    "url": "https://www.medbotsurgical.com/en/news/300.html",
    "art": "Herstellerseite"
   },
   {
    "titel": "Toumai erhält CE-MDR für Telechirurgie (News)",
    "url": "https://www.medbotsurgical.com/en/news/287.html",
    "art": "Herstellerseite"
   }
  ]
 },
 "lifeward-rewalk-7": {
  "aktoren": "Elektromotoren mit Getrieben an Hüft- und Kniegelenken; einstellbare Sprunggelenke",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [
   "Neigungssensor (Tilt) zur Erkennung der Körperbewegung",
   "Bewegungssensoren"
  ],
  "software": "MyReWalk-App (Zieltracking), anpassbare Softwareeinstellungen, 2 einstellbare Gehgeschwindigkeiten; Therapeuten-Handgerät (THD) zur Konfiguration",
  "schnittstellen": "Drahtlose, webverbundene Handgelenk-Steuereinheit (Smartwatch, WCU), drahtlose Krücken-Steuereinheit (CCU), Therapeuten-Handgerät (THD)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "FDA 510(k) K241822 (12.03.2025, Produktcode PHL); in der EU für Beinbehinderungen ohne feste Läsionshöhe",
  "wartung": "Für Innen- und Außeneinsatz (ebene Flächen, leichte Steigungen, Treppen und Bordsteine); Nutzer 160–190 cm, max. 100 kg.",
  "hinweis": "Akkudaten, Motorleistung und Gerätegewicht werden vom Hersteller nicht veröffentlicht.",
  "quellen": [
   {
    "titel": "ReWalk Personal Exoskeleton Produktseite",
    "url": "https://golifeward.com/products/rewalkpersonal-exoskeleton/",
    "art": "Herstellerseite"
   },
   {
    "titel": "FDA 510(k) Summary K241822 – ReWalk 7",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/pdf24/K241822.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "ReWalk 7 Indications and Contraindications (PDF)",
    "url": "https://rewalk-robotics.canto.com/direct/document/vd2iedobsl56heaqv2b4fspb7k/HIiYGmZetWlKGo5qKGk8S8I-PjM/original?content-type=application%2Fpdf&name=ReWalk+7+Indications+and+Contraindications.pdf",
    "art": "Handbuch"
   }
  ]
 },
 "wandercraft-eve": {
  "aktoren": "12 Motoren / 12 aktuierte Freiheitsgrade (Hüfte, Knie, Sprunggelenk je Bein); selbstbalancierend mit dynamischer Gangregelung; „viskose Bremsen“ für kontrolliertes Absenken bei Stromausfall",
  "aktoren_anzahl": 12,
  "max_drehmoment_nm": null,
  "akku_wh": 907.2,
  "akku_spannung_v": 50.4,
  "akku_chemie": "Li-Ion (50,4 V / 18 Ah)",
  "ladezeit_h": 4,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [
   "Sturzerkennung (vorwärts, rückwärts, seitlich) mit aktiver Lageanpassung"
  ],
  "software": "Benutzerspezifisch abgestimmte Gangtrajektorien; Modi: Sitzen, Stehen, Gehen, Drehen, Übungen (Gewichtsverlagerung, Kniebeuge); Software validiert nach IEC 62304",
  "schnittstellen": "Handsteuerung (Controller) im Armlehnen-integrierten Bedienteil mit visueller und akustischer Rückmeldung",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "FDA 510(k) K260381 (03.08.2026, Klasse II, Produktcode PHL); IEC 60601-1:2020, IEC 60601-1-2:2020, IEC 60601-1-11, ISO 10993",
  "wartung": "Gerätegewicht 83,43 kg (max. Einstellung); Größen S–XL modular; Dauertest und Ermüdungsberechnung bestanden; Nutzung nur auf ebenen, festen, trockenen Flächen mit geschulter Begleitperson.",
  "hinweis": "Nutzungsdauer 4 h typischer Gebrauch (47 min Dauergehen); Gehgeschwindigkeit bis 0,9 km/h; Nutzer bis 100 kg und 1,94 m. Wh aus 50,4 V × 18 Ah berechnet. US-Marktstart 17.09.2026.",
  "quellen": [
   {
    "titel": "Eve Produktseite (Wandercraft)",
    "url": "https://www.wandercraft.eu/eve",
    "art": "Herstellerseite"
   },
   {
    "titel": "FDA 510(k) Summary K260381 – Eve",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260381.pdf",
    "art": "Datenblatt"
   }
  ]
 },
 "honda-asimo": {
  "aktoren": "Elektrische Servomotoren mit Harmonic-Drive-Getrieben (sehr genaue, spielarme Getriebe) und eigener Antriebselektronik",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": 51.8,
  "akku_chemie": "Lithium-Ionen (ca. 6 kg, sitzt im Rucksack)",
  "ladezeit_h": 3,
  "akku_wechselbar": true,
  "rechner": "Von Honda selbst entwickeltes Rechen- und Steuersystem im Roboter",
  "kameras": "2 Kameras im Kopf (räumliches Sehen, schätzen Entfernungen)",
  "sensoren": [
   "6-Achsen-Kraftsensoren in den Füßen",
   "Gyroskop und Beschleunigungssensor im Rumpf",
   "Tastsensoren in den Handflächen, Kraftsensor an jedem Finger",
   "Mikrofone im Kopf"
  ],
  "software": "Echtzeit-Betriebssystem VxWorks mit eigener Honda-Steuersoftware; Bedienung über Arbeitsplatzrechner oder tragbares Steuergerät",
  "schnittstellen": "Funknetzwerk (Bedienung per PC oder tragbarem Steuergerät)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Rahmen aus Magnesiumlegierung, Verkleidung aus Kunststoff",
  "zertifizierungen": null,
  "wartung": "Akku kann im Roboter oder ausgebaut geladen werden (ca. 3 Stunden für eine volle Ladung, ca. 1 Stunde Betrieb)",
  "hinweis": "Antriebsart, Ladezeit und Akkugewicht stammen aus Honda-Unterlagen zum Vorgänger (54 kg, 34 Gelenke mit 34 Servomotoren); für die Version 2011 mit 57 Freiheitsgraden ist die genaue Motorenzahl nicht veröffentlicht.",
  "quellen": [
   {
    "titel": "ASIMO – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/asimo",
    "art": "Fachartikel"
   },
   {
    "titel": "ASIMO – Technical FAQ (Honda, PDF, archiviert)",
    "url": "https://web.archive.org/web/2014/http://asimo.honda.com/downloads/pdf/asimo-technical-faq.pdf",
    "art": "Handbuch"
   },
   {
    "titel": "ASIMO – Specifications (Honda, archiviert)",
    "url": "https://web.archive.org/web/2013/http://asimo.honda.com/asimo-specs/",
    "art": "Datenblatt"
   }
  ]
 },
 "sony-qrio": {
  "aktoren": "38 Motoren; in den Körpergelenken Sonys eigene Servoantriebe ISA (Motor, Getriebe, Regler, Prozessor und Positionssensor in einem Modul) in 3 Größen",
  "aktoren_anzahl": 38,
  "max_drehmoment_nm": 2.2,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": "Lithium-Ionen",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "3 × 64-Bit-RISC-Prozessor (Bewegung, Sprache, Sehen/Verhalten), 192 MB Arbeitsspeicher",
  "kameras": "2 kleine CCD-Farbkameras (je ca. 110.000 Bildpunkte) für räumliches Sehen",
  "sensoren": [
   "7 Mikrofone im Kopf",
   "Infrarot-Abstandssensoren im Kopf und in beiden Händen",
   "Gyroskope und Beschleunigungssensoren im Becken",
   "je 4 Kraftsensoren und 1 Beschleunigungssensor pro Fußsohle",
   "Kontakt- und Temperatursensoren"
  ],
  "software": "Sonys Echtzeit-Betriebssystem Aperios mit der Roboter-Plattform OPEN-R",
  "schnittstellen": "OPEN-R-Bus zwischen Rechner, Motoren und Sensoren; beim Vorgänger SDR-4X auch WLAN zu einem externen PC (für Spracherkennung) und Memory Stick",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "2,2 Nm ist das Nenn-Drehmoment des stärksten ISA-Antriebs, kein Spitzenwert. WLAN und Memory Stick sind nur für den fast baugleichen Vorgänger SDR-4X (2002) belegt.",
  "quellen": [
   {
    "titel": "Sony QRIO – Fachkapitel des Sony-Entwicklers K. Nagasaka (PDF)",
    "url": "http://www.cs.columbia.edu/~allen/S19/SonyQRIO.pdf",
    "art": "Fachartikel"
   },
   {
    "titel": "QRIO – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/qrio",
    "art": "Fachartikel"
   },
   {
    "titel": "Sony-Pressemitteilung zum SDR-4X (2002, archiviert)",
    "url": "https://web.archive.org/web/20060428004427/http://www.sony.net/SonyInfo/News/Press_Archive/200203/02-0319E/",
    "art": "Herstellerseite"
   }
  ]
 },
 "aist-hrp": {
  "aktoren": "Leistungsstarke Elektromotoren mit gekühltem Antrieb; einige Gelenke werden von mehreren Motoren gleichzeitig bewegt (Drehmoment und Tempo im Schnitt etwa doppelt so hoch wie beim HRP-2 Kai)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Stereokamera im Kopf, dazu je eine Kamera in den Handflächen zum Erkennen von Gegenständen",
  "sensoren": [
   "LiDAR und 3D-Sensoren im Kopf (vermessen die Umgebung laufend, etwa alle 3 Sekunden)",
   "Kameras in beiden Handflächen"
  ],
  "software": "Eigene AIST-Software (rund 250.000 Programmzeilen), rund um die Uhr im Robotersimulator Choreonoid getestet",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "37 Freiheitsgrade: Hals 2, Hüfte/Taille 3, Arme je 8, Beine je 6, Hände je 2. Drehmomente, Akku und Rechner nennt AIST in den frei zugänglichen Quellen nicht; je Arm sind waagerecht ausgestreckt 2,9 kg Last möglich.",
  "quellen": [
   {
    "titel": "AIST: Entwicklung des HRP-5P (2018, englisch)",
    "url": "https://www.aist.go.jp/aist_e/list/latest_research/2018/20181116/en20181116.html",
    "art": "Herstellerseite"
   },
   {
    "titel": "AIST-Pressemitteilung zum HRP-5P (2018, japanisch)",
    "url": "https://www.aist.go.jp/aist_j/press_release/pr2018/pr20180927/pr20180927.html",
    "art": "Herstellerseite"
   },
   {
    "titel": "HRP-5P – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/hrp5p",
    "art": "Fachartikel"
   }
  ]
 },
 "kaist-hubo": {
  "aktoren": "33 Elektromotoren (Maxon EC-Powermax 30 und RE-Max 29) mit Luftkühlung (Lüfter und Kühlrippen) und eigenen Motorreglern; so vertragen sie kurzzeitig den 3- bis 4-fachen Nennstrom; angetriebene Räder an den Knien",
  "aktoren_anzahl": 33,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": "2 Lithium-Ionen-Akkus, dazu ein Superkondensator als Reserve für Rechner und Funk",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "2 × Intel-NUC-PC (einer für das Sehen, einer für die Bewegung)",
  "kameras": "1 bewegliche Kamera zusammen mit dem LiDAR und 1 feste Kamera oben am Kopf",
  "sensoren": [
   "Hokuyo-2D-LiDAR auf schwenkbarer Halterung",
   "Kraft-Momenten-Sensoren an Händen und Füßen",
   "IMU (ADIS-16480)",
   "Faserkreisel (KVH-1750)",
   "2 optische Bewegungssensoren an den Schienbeinen"
  ],
  "software": "Linux mit PODO, der eigenen Bewegungssteuerung des KAIST",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Aluminium",
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Laut IEEE Robots Guide 170 cm, 80 kg und bis zu 4 Stunden Betrieb. Bei den Freiheitsgraden widersprechen sich die Quellen: 31 (IEEE Spectrum) oder 32 (Robots Guide).",
  "quellen": [
   {
    "titel": "DRC-HUBO – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/drchubo",
    "art": "Fachartikel"
   },
   {
    "titel": "How South Korea’s DRC-HUBO Robot Won the DARPA Robotics Challenge (IEEE Spectrum)",
    "url": "https://spectrum.ieee.org/how-kaist-drc-hubo-won-darpa-robotics-challenge",
    "art": "Fachartikel"
   }
  ]
 },
 "toyota-partner-robot": {
  "aktoren": "Elektrisch bewegte Gelenke, davon 17 in beiden Armen und Händen; genau genug für Vibrato auf der Geige",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [],
  "software": null,
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Toyota hat zum Violinen-Roboter fast keine Technik-Daten veröffentlicht (nur 152 cm, 56 kg, 17 Arm- und Handgelenke). Für den älteren Trompeten-Roboter (148 cm, 40 kg) nennt der IEEE Robots Guide 31 Freiheitsgrade, einen Intel-Rechner mit Echtzeit-Linux und einen Lithium-Ionen-Akku für 30 Minuten.",
  "quellen": [
   {
    "titel": "Toyota stellt den Violinen-Roboter vor (Pressemitteilung 2007)",
    "url": "https://global.toyota/en/detail/275807",
    "art": "Herstellerseite"
   },
   {
    "titel": "Toyota Partner Robot – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/partner",
    "art": "Fachartikel"
   }
  ]
 },
 "toyota-t-hr3": {
  "aktoren": "29 Drehmoment-Servomodule (Motor, Untersetzungsgetriebe und hochempfindlicher Drehmomentsensor in einem), entwickelt mit Tamagawa Seiki und Nidec Copal Electronics; 32 Achsen und 10 Finger",
  "aktoren_anzahl": 29,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Kamerabild aus Sicht des Roboters für die VR-Brille des Bedieners (Anzahl und Typ nicht veröffentlicht)",
  "sensoren": [
   "Drehmomentsensoren in den Gelenken (Dünnschicht aus Chrom-Stickstoff-Legierung)"
  ],
  "software": "Steuerung durch einen Menschen im „Master Maneuvering System“ (16 Achsen, Datenhandschuh, VR-Brille) mit Kraft-Rückmeldung; eine Schutzfunktion verhindert, dass sich Roboter und Bediener bei Bewegungen gegenseitig stören",
  "schnittstellen": "Kabelverbindung zum Steuerstand; 2018 auch 5G-Mobilfunk über ca. 10 km getestet",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Der Steuerstand wiegt 170 kg und gehört nicht zum Robotergewicht (75 kg). Akku, Rechner und Drehmomente hat Toyota nicht veröffentlicht.",
  "quellen": [
   {
    "titel": "Toyota stellt T-HR3 vor (Pressemitteilung mit technischen Daten, 2017)",
    "url": "https://global.toyota/en/detail/19666346",
    "art": "Herstellerseite"
   },
   {
    "titel": "DOCOMO und Toyota steuern T-HR3 über 5G (2018)",
    "url": "https://www.docomo.ne.jp/english/info/media_center/pr/2018/1129_01.html",
    "art": "Herstellerseite"
   }
  ]
 },
 "nasa-robonaut-2": {
  "aktoren": "54 Servomotoren; Arme mit eingebauten Federn (seriell-elastisch, dadurch nachgiebig), Finger über Sehnen gezogen",
  "aktoren_anzahl": 54,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "38 PowerPC-Prozessoren im Rumpf",
  "kameras": "4 Kameras hinter dem Visier (2 für räumliches Sehen, 2 Hilfskameras) und 1 Infrarotkamera im Mundbereich für die Tiefe",
  "sensoren": [
   "über 350 Sensoren insgesamt",
   "bis zu 14 winzige 6-Achsen-Kraftsensoren pro Hand",
   "sehr genaue Positionssensoren in den Gelenken",
   "Kraft- und Drehmomentmessung in den Armen"
  ],
  "software": "Fernsteuerung (Telepräsenz) und selbstständiger Betrieb; Bildverarbeitung mit der Software HALCON",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Hauptsächlich Aluminium, dazu Stahlteile",
  "zertifizierungen": null,
  "wartung": "Auf der ISS mehrfach repariert und umgebaut (Beine, stärkere Rechner, neue Sensoren); 2018 wegen eines elektrischen Fehlers zur Erde zurückgeholt",
  "hinweis": "Werte für den Oberkörper ohne die 2014 nachgerüsteten Kletterbeine. Strom kommt über Kabel; ein Rucksack mit Akkus war für den kabellosen Betrieb vorgesehen.",
  "quellen": [
   {
    "titel": "Robonaut 2 – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/robonaut",
    "art": "Fachartikel"
   },
   {
    "titel": "The First Humanoid Robot in Space: Robonaut 2 (NASA-Vortrag, PDF)",
    "url": "https://ntrs.nasa.gov/api/citations/20120001665/downloads/20120001665.pdf",
    "art": "Fachartikel"
   },
   {
    "titel": "How Robonaut 2 Will Help Astronauts in Space (IEEE Spectrum)",
    "url": "https://spectrum.ieee.org/how-robonaut-2-will-help-astronauts-in-space",
    "art": "Fachartikel"
   },
   {
    "titel": "NASA: Robonaut 2",
    "url": "https://www.nasa.gov/robonaut2/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Robonaut (Wikipedia, englisch)",
    "url": "https://en.wikipedia.org/wiki/Robonaut",
    "art": "Fachartikel"
   }
  ]
 },
 "nasa-valkyrie": {
  "aktoren": "Elektrische, seriell-elastische Antriebe (mit eingebauter Feder): Drehantriebe in Armen, Rumpf und Beinen, paarweise Linearantriebe in Rumpf und Fußgelenken",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": 1800,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "2 × Intel Core i7",
  "kameras": "Carnegie Robotics MultiSense SL im Kopf (Stereokamera, Laser und Infrarot-Muster), dazu Gefahrenkameras vorne und hinten im Rumpf",
  "sensoren": [
   "MultiSense SL mit Laserscanner",
   "2 IMUs im Becken",
   "6-Achsen-Kraft-Momenten-Sensoren in den Füßen"
  ],
  "software": "ROS; Laufsteuerung des Instituts IHMC",
  "schnittstellen": "Ethernet und WLAN",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Außen mit Schaumstoff und weichem Stoff verkleidet",
  "zertifizierungen": null,
  "wartung": "Arme und Beine lassen sich mit Schnellverschluss (mechanisch und elektrisch) für Transport und Reparatur abnehmen; Akku tauschbar oder Betrieb am Netz",
  "hinweis": "Spezieller Akku mit zwei Spannungen (Voltwerte nicht genannt), reicht etwa 1 Stunde. Wikipedia nennt 3 statt 2 Prozessoren; hier gilt die NASA-Angabe.",
  "quellen": [
   {
    "titel": "R5 Valkyrie – NASA-Projektseite mit technischen Daten",
    "url": "https://www.nasa.gov/technology/r5/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Valkyrie – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/valkyrie",
    "art": "Fachartikel"
   },
   {
    "titel": "Valkyrie (Wikipedia, englisch)",
    "url": "https://en.wikipedia.org/wiki/Valkyrie_(robot)",
    "art": "Fachartikel"
   }
  ]
 },
 "aldebaran-nao": {
  "aktoren": "25 kleine Gleichstrommotoren (Portescap, eisenlos) mit Untersetzungsgetrieben von etwa 36:1 bis 201:1",
  "aktoren_anzahl": 25,
  "max_drehmoment_nm": null,
  "akku_wh": 62.5,
  "akku_spannung_v": 21.6,
  "akku_chemie": "Lithium-Ionen, 2,9 Ah",
  "ladezeit_h": 1.5,
  "akku_wechselbar": true,
  "rechner": "Intel Atom (4 Kerne, 1,91 GHz), 4 GB Arbeitsspeicher, 32 GB SSD",
  "kameras": "2 Kameras mit 5 Megapixeln (OmniVision) im Kopf",
  "sensoren": [
   "IMU (3-Achsen-Beschleunigungssensor und Gyroskope)",
   "Ultraschall-Sonar",
   "4 Mikrofone",
   "2 Infrarotsensoren",
   "Berührungssensoren",
   "8 Drucksensoren in den Füßen"
  ],
  "software": "NAOqi (Linux); grafisches Programmieren mit Choregraphe, SDK für Python und C++, NAO Activities mit generativer KI",
  "schnittstellen": "WLAN, Bluetooth, Ethernet",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Kunststoff (PC-ABS, Polyamid) und kohlefaserverstärkter Thermoplast",
  "zertifizierungen": null,
  "wartung": "Akku mindestens alle 3 Monate ganz laden, sonst kann er sich dauerhaft sperren; bei langer Lagerung ausbauen. Reinigung mit alkoholischen Desinfektionstüchern. Nur für Innenräume, unter 80 % Luftfeuchte",
  "hinweis": "Der Akku lädt nur, wenn der Roboter ausgeschaltet am Ladegerät hängt. Das Drehmoment der Gelenke ist nicht direkt angegeben (nur Motorwerte). Der IEEE Robots Guide nennt noch 27,6 Wh, das passt nicht zur Dokumentation des NAO V6.",
  "quellen": [
   {
    "titel": "NAO V6 – Battery (Aldebaran-Entwicklerdokumentation)",
    "url": "http://doc.aldebaran.com/2-8/family/nao_technical/battery_naov6.html",
    "art": "Datenblatt"
   },
   {
    "titel": "NAO V6 – Motors (Aldebaran-Entwicklerdokumentation)",
    "url": "http://doc.aldebaran.com/2-8/family/nao_technical/motors_naov6.html",
    "art": "Datenblatt"
   },
   {
    "titel": "NAO6 – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/nao",
    "art": "Fachartikel"
   },
   {
    "titel": "NAO – User Guide (Maxtronics)",
    "url": "https://maxtronics.com/en/nao-robot-user-guide/",
    "art": "Handbuch"
   },
   {
    "titel": "NAO6 – Produktseite (Maxtronics)",
    "url": "https://maxtronics.com/en/nao6/",
    "art": "Herstellerseite"
   }
  ]
 },
 "hanson-sophia": {
  "aktoren": "Viele kleine Servomotoren: im Gesicht 5 Dynamixel- und 23 Xpert-Servos, 2 für die Augen, 3 für den Hals, je Arm mit Hand 15 weitere",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": 24,
  "akku_chemie": "Lithium-Polymer (alternativ Netzbetrieb 110/220 V)",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Intel i7 (3 GHz), 32 GB Arbeitsspeicher, integrierte Grafik",
  "kameras": "2 HD-Kameras (720p) in den Augen, 1 Weitwinkelkamera (1080p) in der Brust, 1 Intel-RealSense-Tiefenkamera",
  "sensoren": [
   "Winkel- und Kraftsensoren in den Armgelenken",
   "Berührungssensoren in den Fingern",
   "Mikrofonanordnung zur Ortung von Geräuschen und externes USB-Mikrofon",
   "IMU"
  ],
  "software": "Ubuntu Linux; Gesprächssystem, Gesichtserkennung und Blickverfolgung",
  "schnittstellen": "Ethernet, WLAN",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Gesichtshaut „Frubber“, dazu Kohlefaser, Aluminium, Stahl, Spectra-Fasern, Kunststoffe und 3D-Druck-Teile",
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Sophia wird laufend umgebaut, die Werte gelten für den Stand im IEEE Robots Guide (167 cm, 20 kg, 83 Freiheitsgrade mit fahrbarer Basis). Andere Angaben nennen 74 Freiheitsgrade.",
  "quellen": [
   {
    "titel": "Sophia – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/sophia",
    "art": "Fachartikel"
   },
   {
    "titel": "Sophia (Wikipedia, englisch)",
    "url": "https://en.wikipedia.org/wiki/Sophia_(robot)",
    "art": "Fachartikel"
   }
  ]
 },
 "iit-icub": {
  "aktoren": "54 angetriebene Freiheitsgrade: bürstenlose Motoren in Rumpf, Armen und Beinen (110 W, an Hüfte, Knie und Fußgelenk 179 W), kleine Gleichstrommotoren in Kopf, Handgelenken und Händen; Harmonic-Drive-Getriebe 100:1 bis 160:1, Finger über Sehnen",
  "aktoren_anzahl": 54,
  "max_drehmoment_nm": null,
  "akku_wh": 600,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Intel Core i7 (11. Generation, 16 GB) im Kopf, NVIDIA Jetson Xavier NX für die Kamerabilder, dazu viele ARM-Cortex-Steuerplatinen",
  "kameras": "2 bewegliche 4K-Kameras (Basler) in den Augen und 1 Tiefenkamera Intel RealSense D435i im Rumpf",
  "sensoren": [
   "8 Sechs-Achsen-Kraft-Momenten-Sensoren mit eingebauter IMU (Schultern, Oberschenkel, Füße)",
   "künstliche Haut mit Tastsensoren an Oberarmen und Händen",
   "je 2 Winkelgeber pro Gelenk",
   "Mikrofon in jedem Ohr"
  ],
  "software": "Ubuntu Linux; Open-Source-Software YARP, Bauplan und Software frei verfügbar (GPL)",
  "schnittstellen": "Ethernet, WLAN (5 GHz); intern Ethernet- und CAN-Bus",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Aluminiumlegierung mit Kunststoffabdeckungen",
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Akku ist eine Eigenentwicklung, alternativ Betrieb am Kabel. Die Kaufversion iCub 2 ist kleiner (104 cm). Die Quelle nennt nur Motorwerte (Nennmoment 0,43 Nm vor dem Getriebe), keine Gelenk-Drehmomente.",
  "quellen": [
   {
    "titel": "iCub3 Avatar System (Fachartikel des IIT, arXiv 2203.06972)",
    "url": "https://arxiv.org/pdf/2203.06972",
    "art": "Fachartikel"
   },
   {
    "titel": "iCub – Produktseite (IIT)",
    "url": "https://icub.iit.it/products/icub-robot",
    "art": "Herstellerseite"
   }
  ]
 },
 "schaft-s-one": {
  "aktoren": "Flüssigkeitsgekühlte Hochleistungs-Elektromotoren mit eigenen Treibermodulen; Hände: gekaufte Adaptive Gripper von Robotiq",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [],
  "software": "Eigener „Intelligent Robot Kernel“ für Erkennen, Planen, Bewegungssteuerung und Bedienung, aufbauend auf Software für den HRP-2",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "SCHAFT hat kaum technische Daten veröffentlicht. Belegt sind 148 cm Höhe, 95 kg und 131 cm Spannweite der Arme. Ob S-One wie sein Vorläufer HRP3L-JSK Kondensatoren statt eines Akkus nutzt, ist laut IEEE Spectrum unklar.",
  "quellen": [
   {
    "titel": "SCHAFT-Porträt nach dem Kauf durch Google (IEEE Spectrum, 2014)",
    "url": "https://spectrum.ieee.org/schaft-robot-company-bought-by-google-darpa-robotics-challenge-winner",
    "art": "Fachartikel"
   },
   {
    "titel": "Team SCHAFT bei der DARPA Robotics Challenge (archiviert)",
    "url": "https://web.archive.org/web/2014/http://www.theroboticschallenge.org/teams/schaft",
    "art": "Herstellerseite"
   }
  ]
 },
 "boston-dynamics-petman": {
  "aktoren": "29 hydraulisch bewegte Gelenke (reibungsarme Zylinder und kompakte Drehantriebe); der Öldruck kommt von einem externen Aggregat über einen Schlauch am rechten Fußgelenk",
  "aktoren_anzahl": 29,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Eigener Bordrechner, der alle Sensoren liest und die Gelenke steuert",
  "kameras": null,
  "sensoren": [
   "rund 90 Sensoren",
   "Trägheitssensoren im Körper",
   "Positions- und Kraftsensoren in den Gelenken",
   "Chemiesensoren in der künstlichen Haut"
  ],
  "software": "Eigene Software von Boston Dynamics",
  "schnittstellen": "Versorgungsleitung für Hydraulik, Strom und Kühlwasser",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Künstliche Haut aus festen Schalen und beweglichen Gelenkmanschetten, luftdicht und chemikalienbeständig",
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "PETMAN hatte keinen Akku und hing immer an einer Versorgungsleitung.",
  "quellen": [
   {
    "titel": "PETMAN: A Humanoid Robot for Testing Chemical Protective Clothing (Fachartikel von Boston Dynamics, PDF)",
    "url": "https://www.jstage.jst.go.jp/article/jrsj/30/4/30_30_372/_pdf",
    "art": "Fachartikel"
   },
   {
    "titel": "PETMAN – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/petman",
    "art": "Fachartikel"
   },
   {
    "titel": "PETMAN – Boston Dynamics (archiviert, 2013)",
    "url": "https://web.archive.org/web/20131227084541/http://www.bostondynamics.com/robot_petman.html",
    "art": "Herstellerseite"
   }
  ]
 },
 "agility-cassie": {
  "aktoren": "10 bürstenlose Gleichstrommotoren (5 je Bein) mit eigens entwickelten Getrieben; Blattfedern in den Unterschenkeln",
  "aktoren_anzahl": 10,
  "max_drehmoment_nm": null,
  "akku_wh": 984,
  "akku_spannung_v": 48,
  "akku_chemie": "Lithium-Akku, 20,5 Ah",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Steuerrechner mit Intel Atom, dazu Intel NUC (Core i5) für eigene Programme der Nutzer und Mikrocontroller in den Beinen",
  "kameras": null,
  "sensoren": [
   "IMU",
   "Winkelgeber in den Gelenken"
  ],
  "software": "Echtzeitsteuerung mit MATLAB/Simulink; frei verfügbare Simulatoren für MuJoCo und Gazebo",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Aluminium, Kohlefaser-Verbundteile, Polycarbonat",
  "zertifizierungen": null,
  "wartung": "3 Jahre Support waren im Kaufpreis enthalten",
  "hinweis": "Akkuenergie aus 48 V × 20,5 Ah berechnet; das reicht laut IEEE Robots Guide für ca. 5 Stunden gemischten Betrieb (ca. 100 W im Stehen, 300 W beim Gehen). Der Hersteller nennt nur „den ganzen Tag“.",
  "quellen": [
   {
    "titel": "Cassie – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/cassie",
    "art": "Fachartikel"
   },
   {
    "titel": "Cassie – Agility Robotics (archiviert, 2018)",
    "url": "https://web.archive.org/web/20181229005515/http://www.agilityrobotics.com/robots",
    "art": "Herstellerseite"
   }
  ]
 },
 "kondo-khr": {
  "aktoren": "17 Servomotoren KRS-2552R3HV ICS mit Metallgetriebe; ausbaubar auf 22",
  "aktoren_anzahl": 17,
  "max_drehmoment_nm": 1.37,
  "akku_wh": 8.4,
  "akku_spannung_v": 9.9,
  "akku_chemie": "Lithium-Eisen (Li-Fe), 850 mAh, 3 Zellen",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "Steuerplatine RCB-4HV",
  "kameras": null,
  "sensoren": [],
  "software": "HeartToHeart4 für Windows 10/11 (Bewegungen per Maus oder durch Vormachen erstellen); Python-Bibliothek für die Steuerung per PC oder Raspberry Pi",
  "schnittstellen": "USB-Adapter (Dual USB Adapter HS), Servo-Bus ICS; Funkfernsteuerung KRC-6FS als Zubehör",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Rahmen aus eloxierter Aluminiumlegierung, Servoarme aus verstärktem Kunststoff",
  "zertifizierungen": null,
  "wartung": "Bausatz, mit Schraubendreher in etwa 1 bis 3 Tagen montierbar; Servos einzeln tauschbar, Reparaturdienst bei Kondo",
  "hinweis": "Drehmoment aus 14,0 kgf·cm bei 11,1 V umgerechnet, Akkuenergie aus 9,9 V × 850 mAh. Gyroskop und Beschleunigungssensor sind nur als Zubehör erhältlich.",
  "quellen": [
   {
    "titel": "KHR-3HV Ver.3.1 mit Li-Fe-Akku – Produktseite (Kondo, japanisch)",
    "url": "https://kondo-robot.com/product/03234",
    "art": "Herstellerseite"
   },
   {
    "titel": "KHR-3HV Ver.3.1, 22-Achsen-Version (Kondo, japanisch)",
    "url": "https://kondo-robot.com/product/03243",
    "art": "Herstellerseite"
   },
   {
    "titel": "Servo-Erweiterungsset mit Daten des KRS-2552R3HV (Kondo, japanisch)",
    "url": "https://kondo-robot.com/product/03233",
    "art": "Datenblatt"
   },
   {
    "titel": "Akku ROBO Power Cell F3-850 (Kondo, japanisch)",
    "url": "https://kondo-robot.com/product/life_f3_850",
    "art": "Datenblatt"
   }
  ]
 },
 "robotis-darwin-op": {
  "aktoren": "20 Servomotoren DYNAMIXEL XM430-W350-R",
  "aktoren_anzahl": 20,
  "max_drehmoment_nm": 4.1,
  "akku_wh": 36.6,
  "akku_spannung_v": 11.1,
  "akku_chemie": "Lithium-Polymer, 3 Zellen, 3.300 mAh",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "Intel NUC (Core i3, 2 Kerne), 8 GB Arbeitsspeicher, 250 GB SSD; dazu Steuerplatine OpenCR",
  "kameras": "1 Webcam Logitech C920 HD Pro",
  "sensoren": [
   "IMU: 3-Achsen-Gyroskop, -Beschleunigungssensor und -Magnetometer"
  ],
  "software": "Linux, ROS 2, C++, DYNAMIXEL SDK (quelloffen); auch Windows installierbar",
  "schnittstellen": "Ethernet, USB, HDMI und DisplayPort",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Zahnräder der Servos müssen gelegentlich ersetzt werden; Akku ohne Ausschalten tauschbar, 2 Akkus im Lieferumfang. Verkleidung zum Selberdrucken (3D-Daten frei)",
  "hinweis": "4,1 Nm ist das Haltemoment des Servos bei 12 V (3,8 Nm bei 11,1 V Akkuspannung). Akkuenergie aus 11,1 V × 3.300 mAh berechnet.",
  "quellen": [
   {
    "titel": "ROBOTIS OP3 – e-Manual",
    "url": "https://emanual.robotis.com/docs/en/platform/op3/introduction/",
    "art": "Handbuch"
   },
   {
    "titel": "DYNAMIXEL XM430-W350 – e-Manual",
    "url": "https://emanual.robotis.com/docs/en/dxl/x/xm430-w350/",
    "art": "Datenblatt"
   }
  ]
 },
 "boston-dynamics-bigdog": {
  "aktoren": "16 Hydraulikzylinder mit Servoventilen (ca. 207 bar / 3.000 psi); ein Go-Kart-Benzinmotor mit etwa 15 PS treibt die Ölpumpe an",
  "aktoren_anzahl": 16,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "PC/104-Industrierechner mit Pentium-Prozessor",
  "kameras": "Stereokamera zum Erkennen von Hindernissen und zur Bewegungsschätzung",
  "sensoren": [
   "rund 69 Sensoren insgesamt",
   "LiDAR (folgt einem Menschen)",
   "GPS",
   "Kreisel- und Beschleunigungssensoren",
   "Weg- und Kraftsensoren in den Beinen",
   "Öldruck, Öltemperatur und Motordrehzahl"
  ],
  "software": "Echtzeit-Betriebssystem QNX mit eigenen C++-Programmen; LS3 versteht rund zehn Sprachbefehle",
  "schnittstellen": "Funk-Bediengerät (Operator Control Unit)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Die Technik-Werte gelten für BigDog. Für den größeren LS3 nennt Boston Dynamics nur bis 400 Pfund (181 kg) Last und Treibstoff für 20 Meilen (32 km) in 24 Stunden.",
  "quellen": [
   {
    "titel": "BigDog Overview (Boston Dynamics, PDF, archiviert)",
    "url": "https://web.archive.org/web/2012/http://www.bostondynamics.com/img/BigDog_Overview.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "BigDog – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/bigdog",
    "art": "Fachartikel"
   },
   {
    "titel": "LS3 – Boston Dynamics (archiviert, 2013)",
    "url": "https://web.archive.org/web/2013/http://www.bostondynamics.com/robot_ls3.html",
    "art": "Herstellerseite"
   },
   {
    "titel": "Legged Squad Support System (Wikipedia, englisch)",
    "url": "https://en.wikipedia.org/wiki/Legged_Squad_Support_System",
    "art": "Fachartikel"
   }
  ]
 },
 "mit-mini-cheetah": {
  "aktoren": "12 baugleiche elektrische Antriebe (3 je Bein) mit 6:1-Getriebe, eingebautem Regler und Positionssensor; Motoren aus dem Drohnen-/Modellbau",
  "aktoren_anzahl": 12,
  "max_drehmoment_nm": 17,
  "akku_wh": 120,
  "akku_spannung_v": null,
  "akku_chemie": "Lithium-Ionen",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "UP Board mit Intel Atom (4 Kerne); dazu ein STM32F4-Mikrocontroller in jedem Antrieb",
  "kameras": null,
  "sensoren": [
   "IMU (VectorNav VN-100)",
   "Positionssensor in jedem Motor"
  ],
  "software": "Echtzeit-Linux",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Aluminium, Schutzteile aus Kunststoff",
  "zertifizierungen": null,
  "wartung": "Alle Motoren sind gleich und lassen sich einzeln schnell austauschen",
  "hinweis": "17 Nm ist das Spitzenmoment, dauerhaft sind es 6,9 Nm. Der Akku reicht je nach Aufgabe 30 Minuten bis 2 Stunden.",
  "quellen": [
   {
    "titel": "Mini Cheetah – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/minicheetah",
    "art": "Fachartikel"
   },
   {
    "titel": "MIT News: Mini Cheetah macht als erster Vierbeiner einen Rückwärtssalto (2019)",
    "url": "https://news.mit.edu/2019/mit-mini-cheetah-first-four-legged-robot-to-backflip-0304",
    "art": "Fachartikel"
   },
   {
    "titel": "Real-time Optimal Landing Control of the MIT Mini Cheetah (arXiv 2110.02799)",
    "url": "https://arxiv.org/pdf/2110.02799",
    "art": "Fachartikel"
   }
  ]
 },
 "unitree-a1": {
  "aktoren": "Elektrische Gelenkmotoren mit Kreuzrollenlagern (Industriequalität), bis 21 rad/s; einzeln nach Position, Tempo und Drehmoment steuerbar",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": 33.5,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "2 Bordrechner (einer für Wahrnehmung, einer für Bewegung)",
  "kameras": "1 Intel-RealSense-Tiefenkamera (1080p, Tiefe 0,3 bis 10 m); Weitwinkelkamera als Zubehör",
  "sensoren": [
   "4 Drucksensoren in den Füßen",
   "Positions-, Geschwindigkeits- und Drehmomentdaten der Motoren",
   "LiDAR (nur Explorer-Version)",
   "Ultraschall und 6 Mikrofone (Zubehör)"
  ],
  "software": "Programmierschnittstelle (API) für Einzelgelenke und fertige Bewegungen in Echtzeit; Personen folgen, Hindernisse umgehen, visuelles SLAM (Kartieren mit Kamera)",
  "schnittstellen": "4 × USB, 2 × HDMI, 2 × Ethernet; Stromeingang 24 V, Ausgänge 5 V, 12 V und 19 V",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Gelenke und Füße schnell abnehmbar und leicht zu tauschen",
  "hinweis": "Nur die Füße sind laut Hersteller wasser- und staubdicht, eine Schutzklasse für den ganzen Roboter ist nicht angegeben. Akkudaten nennt die Produktseite nicht (nur 1 bis 2,5 Stunden Laufzeit).",
  "quellen": [
   {
    "titel": "Unitree A1 – Produktseite",
    "url": "https://www.unitree.com/a1/",
    "art": "Herstellerseite"
   }
  ]
 },
 "ghost-robotics-vision-60": {
  "aktoren": "12 elektrische Motoren (3 je Bein), von außen rückwärts bewegbar und dadurch nachgiebig; läuft auch auf dem Rücken liegend weiter",
  "aktoren_anzahl": 12,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": 3,
  "akku_wechselbar": true,
  "rechner": "NVIDIA Xavier mit 32 GB Arbeitsspeicher und 2 TB SSD",
  "kameras": "5 RGB-Kameras (1080p) und 4 Tiefenkameras (Intel RealSense D435)",
  "sensoren": [
   "RTK-GPS mit 2 Antennen (sehr genaue Ortung)",
   "LiDAR (als Zusatzmodul)"
  ],
  "software": "Mission Control (Webbedienung), Schnittstellen für C/C++, ROS, ROS 2 und MAVLink; Simulator für Windows, Linux und Mac",
  "schnittstellen": "WLAN 2,4 und 5,8 GHz, 4G/LTE, 3 × Ethernet, 1 × USB 3.1, 6 × GMSL2 (Kameras); 5G-, Funk- und Satellitengeräte anschließbar",
  "schutzklasse": "IP67",
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "-40 bis 55 °C",
  "material": "Aluminium und Verbundwerkstoffe, Fußsohlen von Vibram",
  "zertifizierungen": null,
  "wartung": "Beine, Akku und Sensorköpfe vorne und hinten im Feld in wenigen Minuten tauschbar; kabellose Ladestation für Dauerbetrieb erhältlich",
  "hinweis": "Kaltstart nur bis -20 °C, Laden nur zwischen 0 und 40 °C ohne Einschränkung. Akkukapazität und Drehmoment nennt der Hersteller nicht.",
  "quellen": [
   {
    "titel": "Vision 60 – Produktseite mit technischen Daten (Ghost Robotics)",
    "url": "https://www.ghostrobotics.io/vision-60",
    "art": "Herstellerseite"
   },
   {
    "titel": "Vision 60 – Datenblatt V3.3 (PDF, Ghost Robotics)",
    "url": "https://cdn.prod.website-files.com/67b418349cd29a4f7829b4a5/6805d36620e2aad6e552bb0d_SPECSHEET_V3.3%20Black%2005-06-24%20(1)_1736981609615.pdf",
    "art": "Datenblatt"
   }
  ]
 },
 "xiaomi-cyberdog": {
  "aktoren": "12 von Xiaomi entwickelte Antriebe (3 je Bein) aus bürstenlosem Motor und Planetengetriebe",
  "aktoren_anzahl": 12,
  "max_drehmoment_nm": null,
  "akku_wh": 97.2,
  "akku_spannung_v": null,
  "akku_chemie": "Lithium-Ionen",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "NVIDIA-Rechner (Jetson-Xavier-NX-Klasse: 6 ARM-Kerne, 384 Grafikkerne), 8 GB Arbeitsspeicher, 16 GB Speicher; zwei weitere Hilfsprozessoren",
  "kameras": "Tiefenkamera Intel RealSense D430, KI-Kamera (RGB) und Fischaugenkamera",
  "sensoren": [
   "LiDAR (YDLIDAR TG30)",
   "ToF-Abstandssensoren",
   "Ultraschallsensor",
   "UWB (Ortung per Funk)",
   "IMU",
   "Berührungssensoren",
   "Winkelgeber in den Beinen",
   "4 Mikrofone"
  ],
  "software": "Ubuntu Linux und ROS 2, weitgehend quelloffen; Python, Handy-App, Sprachsteuerung",
  "schnittstellen": "WLAN (802.11ac), Bluetooth 5.0, USB-C (Laden)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Kohlefaser, Aluminium, ABS-Kunststoff",
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Der Akku reicht laut Hersteller etwa 90 Minuten. Xiaomi spricht von 19 Sensoren; Drehmoment und Ladezeit sind in den Quellen nicht genannt.",
  "quellen": [
   {
    "titel": "CyberDog 2 – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/cyberdog2",
    "art": "Fachartikel"
   },
   {
    "titel": "Xiaomi CyberDog 2 (New Atlas, 2023)",
    "url": "https://newatlas.com/robotics/xiaomi-cyberdog-2/",
    "art": "Fachartikel"
   }
  ]
 },
 "rethink-baxter": {
  "aktoren": "Seriell-elastische Antriebe: bürstenlose Motoren mit Getriebe und einer Feder in jedem Gelenk; 7 Gelenke je Arm, dazu 2 für den Kopf",
  "aktoren_anzahl": 16,
  "max_drehmoment_nm": 50,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Intel Core i7-3770 (3,4 GHz), 4 GB Arbeitsspeicher, 128 GB SSD; ARM-Steuerplatinen in den Armen",
  "kameras": "5 Kameras (1 im Kopf, 2 in der Brust, 1 in jedem Unterarm), bis 1280 × 800 Pixel, 30 Bilder/s",
  "sensoren": [
   "Kraft-, Positions- und Drehmomentmessung in jedem Gelenk",
   "Ultraschall-Ring am Kopf (erkennt Menschen in der Nähe)",
   "Infrarot-Abstandssensoren (4 bis 40 cm)"
  ],
  "software": "Linux mit ROS; Anlernen durch Führen des Arms, SDK für Forschung",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Aluminiumguss, Thermoplast, Teile aus Pulvermetall",
  "zertifizierungen": null,
  "wartung": "Für Dauerbetrieb rund um die Uhr ausgelegt; Hersteller empfiehlt eine unterbrechungsfreie Stromversorgung",
  "hinweis": "Kein Akku: Netzbetrieb 90 bis 264 V, höchstens 720 W. Die Genauigkeit ist mit ±5 mm angegeben (keine Wiederholgenauigkeit). Traglast je Arm 2,2 kg; mit Sockel wiegt Baxter 135 kg.",
  "quellen": [
   {
    "titel": "Baxter – Hardware Specifications (Rethink-SDK-Wiki, archiviert)",
    "url": "https://web.archive.org/web/2016/http://sdk.rethinkrobotics.com/wiki/Hardware_Specifications",
    "art": "Handbuch"
   },
   {
    "titel": "Baxter – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/baxter",
    "art": "Fachartikel"
   }
  ]
 },
 "rethink-sawyer": {
  "aktoren": "7 Gelenke mit seriell-elastischen Antrieben (Feder zwischen Motor und Arm)",
  "aktoren_anzahl": 7,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "2 Kameras: 1 im Kopf, 1 Cognex-Kamera im Arm",
  "sensoren": [
   "Drehmomentsensoren in jedem Gelenk (Kraftregelung)"
  ],
  "software": "Intera (Anlernen durch Vormachen, Bedienung ohne Programmierkenntnisse, Steuerung anderer Geräte)",
  "schnittstellen": "Modbus TCP, TCP/IP; Steuerung mit 8 digitalen Ein- und 8 Ausgängen, am Arm 4 digitale und 2 analoge Eingänge, 2 digitale Ausgänge",
  "schutzklasse": "IP54",
  "reichweite_mm": 1260,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "5 bis 40 °C",
  "material": "Aluminium",
  "zertifizierungen": "ISO 10218-1:2011, Sicherheitsniveau PL d Kat. 3 (TÜV Rheinland)",
  "wartung": "BLACK Edition mit haltbareren und leiseren Bauteilen; Greifer mit ClickSmart ohne Werkzeug wechselbar",
  "hinweis": "Netzbetrieb (100 bis 240 V), kein Akku. Bis 80 % Luftfeuchte. Material und Antriebsart stammen vom normalen Sawyer; eine Wiederholgenauigkeit steht nicht in der Broschüre.",
  "quellen": [
   {
    "titel": "Sawyer BLACK Edition – Broschüre (PDF, archiviert)",
    "url": "https://web.archive.org/web/2020/https://www.rethinkrobotics.com/fileadmin/user_upload/sawyer/rr-blackedition-brochure_low.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "Sawyer BLACK Edition – HAHN Rethink Robotics (archiviert, 2019)",
    "url": "https://web.archive.org/web/20191228175049/https://www.rethinkrobotics.com/sawyer",
    "art": "Herstellerseite"
   },
   {
    "titel": "Sawyer – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/sawyer",
    "art": "Fachartikel"
   }
  ]
 },
 "kuka-lbr-iiwa": {
  "aktoren": "7 elektrisch angetriebene Achsen",
  "aktoren_anzahl": 7,
  "max_drehmoment_nm": 320,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Steuerung KUKA Sunrise Cabinet mit 4-Kern-Prozessor und SSD",
  "kameras": null,
  "sensoren": [
   "Drehmomentsensor in jeder der 7 Achsen (±2 % genau)"
  ],
  "software": "KUKA Sunrise.OS",
  "schnittstellen": "USB, Ethernet, DVI-I; EtherCAT und digitale Ein-/Ausgänge je nach Flansch, Luft- und Stromleitungen innen im Arm",
  "schutzklasse": "IP54",
  "reichweite_mm": 820,
  "wiederholgenauigkeit_mm": 0.1,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Im Datenblatt sind 30.000 Betriebsstunden angegeben",
  "hinweis": "Werte für die große Version LBR iiwa 14 R820 (14 kg Traglast, 29,9 kg Eigengewicht). Die kleine LBR iiwa 7 R800: 7 kg Traglast, 800 mm Reichweite, 176 Nm. Netzbetrieb, Schaltschrank nur IP20; auch als Reinraum-Version erhältlich.",
  "quellen": [
   {
    "titel": "LBR iiwa – Produktseite (KUKA)",
    "url": "https://www.kuka.com/en-de/products/robotics-systems/industrial-robots/lbr-iiwa",
    "art": "Herstellerseite"
   },
   {
    "titel": "LBR iiwa – Technical data (KUKA-Datenblatt, PDF, archiviert)",
    "url": "https://web.archive.org/web/2022/https://www.reeco.co.uk/wp-content/uploads/2020/05/KUKA-LBR-iiwa-technical-data.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "LBR iiwa – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/lbriiwa",
    "art": "Fachartikel"
   }
  ]
 },
 "abb-yumi": {
  "aktoren": "14 wartungsfreie Wechselstrommotoren mit Getrieben (7 Achsen je Arm)",
  "aktoren_anzahl": 14,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Eingebaute Steuerung auf Basis der ABB IRC5",
  "kameras": "Optional Kameras in den Servogreifern",
  "sensoren": [],
  "software": "ABB RobotWare",
  "schnittstellen": "Ethernet und weitere Industrie-Schnittstellen",
  "schutzklasse": "IP30",
  "reichweite_mm": 559,
  "wiederholgenauigkeit_mm": 0.02,
  "betriebstemperatur": "5 bis 40 °C",
  "material": "Arme außen gepolstert, um Stöße abzufangen",
  "zertifizierungen": "Ausgelegt nach ISO 10218-1:2011 (mit dokumentierten Abweichungen); Reinraum-Version ISO 5",
  "wartung": "Wenig Wartung nötig: wartungsfreie Motoren, Getriebe mit Fettschmierung, Warnung bei schwacher Speicherbatterie; Abstände hängen von der Nutzung ab",
  "hinweis": "Netzbetrieb 100 bis 240 V, kein Akku. Unter 10 °C empfiehlt ABB eine Aufwärmphase.",
  "quellen": [
   {
    "titel": "Product specification IRB 14000 YuMi (ABB, PDF)",
    "url": "https://search.abb.com/library/Download.aspx?DocumentID=3HAC052982-001&LanguageCode=en&DocumentPartId=&Action=Launch",
    "art": "Datenblatt"
   },
   {
    "titel": "Dual-arm YuMi (IRB 14000) – Produktseite (ABB)",
    "url": "https://www.abb.com/global/en/areas/robotics/products/robots/collaborative-robots/dual-arm-yumi",
    "art": "Herstellerseite"
   },
   {
    "titel": "YuMi – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/yumi",
    "art": "Fachartikel"
   }
  ]
 },
 "amazon-kiva": {
  "aktoren": "Elektrische Radantriebe; bei Kiva hebt eine große, von einem Motor gedrehte Kugelgewindespindel das Regal an",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Bordrechner in jedem Roboter, dazu ein zentraler Server für die ganze Flotte",
  "kameras": "Kiva: 1 Kamera nach unten (liest Codes am Boden) und 1 nach oben (liest Codes am Regal); Proteus: zusätzlich Kameras für die Umgebung",
  "sensoren": [
   "Kiva: Infrarotsensoren und Stoßleisten",
   "Proteus: hochgenauer LiDAR",
   "Proteus: weitere Sensoren gegen Zusammenstöße"
  ],
  "software": "Eigene Amazon-Steuerung mit Flottenverwaltung, verbunden mit dem Lagersystem; Proteus versteht seit 2026 Aufträge in normaler Sprache",
  "schnittstellen": "Funknetz zum zentralen Rechner",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": "Proteus: Sicherheitsnorm R15.08 für mobile Industrieroboter",
  "wartung": "Kiva-Roboter wurden für 10 Jahre Betrieb ausgelegt; Proteus mit eigener Ladestation und automatischer Diagnose",
  "hinweis": "Gemischte Angaben: Der Eintrag umfasst die ursprünglichen Kiva-Roboter (bis 454 kg Last, große Version 1.362 kg, ca. 1,3 m/s) und Proteus (18 cm hoch, bewegt Wagen bis fast 400 kg). Akkudaten sind nicht veröffentlicht.",
  "quellen": [
   {
    "titel": "Kiva – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/kiva",
    "art": "Fachartikel"
   },
   {
    "titel": "Proteus – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/proteus",
    "art": "Fachartikel"
   },
   {
    "titel": "Kiva: Three Engineers, Hundreds of Robots, One Warehouse (IEEE Spectrum)",
    "url": "https://spectrum.ieee.org/three-engineers-hundreds-of-robots-one-warehouse",
    "art": "Fachartikel"
   },
   {
    "titel": "Amazon updates Proteus robot (The Robot Report)",
    "url": "https://www.therobotreport.com/amazon-updates-proteus-robot-invests-in-european-fulfillment-expansion/",
    "art": "Fachartikel"
   }
  ]
 },
 "boston-dynamics-handle": {
  "aktoren": "Elektromotoren; 10 Gelenke, zwei Beine mit Rädern und ein Gegengewicht zum Ausbalancieren; Vakuumgreifer",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Tiefenkameras",
  "sensoren": [],
  "software": "Eigene Software von Boston Dynamics (Bildverarbeitung findet Kartons und markierte Paletten; Kraftregelung beim Ablegen)",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": 2800,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Reichweite 2,8 m laut IEEE Robots Guide. Beim Gewicht widersprechen sich die Quellen: 105 kg (Boston Dynamics, 2019) oder 150 kg (Robots Guide). Der Akku ist belegt, seine Kapazität nicht.",
  "quellen": [
   {
    "titel": "Handle – Boston Dynamics (archiviert, 2019)",
    "url": "https://web.archive.org/web/20190601/https://www.bostondynamics.com/handle",
    "art": "Herstellerseite"
   },
   {
    "titel": "Handle – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/handle",
    "art": "Fachartikel"
   }
  ]
 },
 "irobot-packbot": {
  "aktoren": "Elektrischer Kettenantrieb mit drehbaren Vorketten (Flippern) und Greifarm",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": "2 oder 4 Militär-Akkus vom Typ BB-2590",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": null,
  "kameras": "3 HD-Kameras mit LED-Licht, dazu 1 Wärmebildkamera",
  "sensoren": [
   "Laser-Entfernungsmesser",
   "Mikrofon und Lautsprecher (Gegensprechen)",
   "Zusatzsensoren für chemische, biologische und radioaktive Stoffe sowie Sprengstoff"
  ],
  "software": "uPoint Multi-Robot Control: Bedienung mehrerer Roboter über ein Tablet mit Touchscreen, auf Wunsch mit Handsteuergeräten",
  "schnittstellen": "MPU5-Funkgerät im vermaschten Funknetz (Wave Relay MANET), mehrere Anschlüsse für Zubehör",
  "schutzklasse": null,
  "reichweite_mm": 1870,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Akkus können auf Wunsch im Roboter geladen und überwacht werden; in unter 2 Minuten einsatzbereit",
  "hinweis": "Reichweite des Greifarms bei vollem Ausstrecken (dann bis 5 kg Last, nah am Körper 20 kg). Mit 2 Akkus bis 4 Stunden, mit 4 Akkus bis 8 Stunden Betrieb.",
  "quellen": [
   {
    "titel": "PackBot 525 – Produktseite (Teledyne FLIR)",
    "url": "https://defense.flir.com/defense-products/packbot-525/",
    "art": "Herstellerseite"
   },
   {
    "titel": "PackBot 525 Unmanned Ground Vehicle (Army Technology)",
    "url": "https://www.army-technology.com/projects/packbot-525-unmanned-ground-vehicle-ugv-usa/",
    "art": "Fachartikel"
   },
   {
    "titel": "PackBot – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/packbot",
    "art": "Fachartikel"
   }
  ]
 },
 "irobot-roomba": {
  "aktoren": "Elektrische Antriebe für Räder, Saugmotor (35.000 Pa, 20 Liter Luft pro Sekunde), Wischwalze (300 Umdrehungen/min, 18 N Anpressdruck) und anhebbaren Wischmopp",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "KI-Kamera (PrecisionVision AI, erkennt über 300 Haushaltsgegenstände)",
  "sensoren": [
   "LiDAR mit zwei Laserlinien (ClearView Pro)",
   "automatische Teppicherkennung"
  ],
  "software": "Roomba Home App: Zeitpläne, einzelne Räume, Tierbereiche und Sprachbefehle",
  "schnittstellen": "Bedienung per App und Sprache",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Station leert den Staub bis zu 90 Tage selbst, wäscht die Walze mit 80 °C heißem Wasser und trocknet sie mit 55 °C warmer Luft",
  "hinweis": "Akkukapazität, Laufzeit und Ladezeit nennt iRobot in der Pressemitteilung nicht.",
  "quellen": [
   {
    "titel": "iRobot stellt den Roomba Max 875 Combo vor (Pressemitteilung, 2. September 2026)",
    "url": "https://media.irobot.com/2026-09-02-iRobot-Redefines-Hands-Free-Cleaning-with-its-Most-Powerful-Robot-Ever,-the-Roomba-R-Max-875-Combo",
    "art": "Herstellerseite"
   }
  ]
 },
 "willow-garage-pr2": {
  "aktoren": "32 Gleichstrommotoren; Arme mit Federn gegen das Eigengewicht ausbalanciert, Basis mit 4 lenkbaren und angetriebenen Rollen",
  "aktoren_anzahl": 32,
  "max_drehmoment_nm": null,
  "akku_wh": 1300,
  "akku_spannung_v": null,
  "akku_chemie": "Lithium-Ionen",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "2 Server mit je 4-Kern-Prozessor (Intel Xeon i7), 24 GB Arbeitsspeicher, 1,5 TB Wechselfestplatte",
  "kameras": "Stereokameras mit weitem und engem Blickwinkel, 5-Megapixel-Kamera und Microsoft Kinect im Kopf, je 1 Kamera in den Unterarmen",
  "sensoren": [
   "2 Laserscanner Hokuyo UTM-30LX (1 kippbar am Rumpf, 1 in der Basis)",
   "IMU (Microstrain 3DM-GX2)",
   "Drucksensoren in den Fingerspitzen",
   "Beschleunigungssensoren in den Greifern"
  ],
  "software": "ROS mit OpenCV und PCL (alles quelloffen)",
  "schnittstellen": "WLAN, Bluetooth, Gigabit-Ethernet, USB; intern EtherCAT",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Hartplastik und Metall, Arme mit Schaumstoff gepolstert",
  "zertifizierungen": null,
  "wartung": "Modular: Arme, Unterarme und Greifer einzeln abnehmbar; lädt und arbeitet gleichzeitig am Netz, kabelloser Not-Halt",
  "hinweis": "Der Akku reicht etwa 2 Stunden. Als Drehmoment ist nur das Handgelenk mit 4 Nm angegeben, nicht das stärkste Gelenk.",
  "quellen": [
   {
    "titel": "PR2 – Hardware Specs (Willow Garage, archiviert)",
    "url": "https://web.archive.org/web/20130106/http://www.willowgarage.com/pages/pr2/specs",
    "art": "Datenblatt"
   },
   {
    "titel": "PR2 – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/pr2",
    "art": "Fachartikel"
   }
  ]
 },
 "starship-delivery": {
  "aktoren": "Elektrischer Radantrieb mit Akku",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "12 Kameras rundum (darunter Stereo- und ToF-Tiefenkameras); erkennen Objekte bis etwa 60 m Entfernung",
  "sensoren": [
   "Radar",
   "Ultraschallsensoren",
   "ToF-Abstandssensoren",
   "GPS"
  ],
  "software": "Eigene Fahr- und Kartensoftware mit kleinen neuronalen Netzen direkt im Roboter (über 2.000 Bilder pro Sekunde); Menschen überwachen aus der Ferne; Kunden öffnen den Deckel per App",
  "schnittstellen": "Funkverbindung zur Fernüberwachung und zur Kunden-App",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Fährt bei fast jedem Wetter, auch bei Regen; bei starkem Schnee pausiert der Dienst, bis die Gehwege geräumt sind",
  "hinweis": "Beim Gewicht widersprechen sich die Quellen: ca. 38 kg leer (Starship-FAQ), 25 kg (Wikipedia) oder 20 kg (IEEE Robots Guide). Akkudaten und Rechner sind nicht veröffentlicht. Auf LiDAR verzichtete Starship laut Technikblog aus Kostengründen.",
  "quellen": [
   {
    "titel": "Starship – Häufige Fragen (FAQ)",
    "url": "https://www.starship.xyz/faq/",
    "art": "Herstellerseite"
   },
   {
    "titel": "How Neural Networks Power Robots at Starship (Starship-Technikblog)",
    "url": "https://medium.com/starshiptechnologies/how-neural-networks-power-robots-at-starship-3262cd317ec0",
    "art": "Herstellerseite"
   },
   {
    "titel": "Starship Technologies – Herstellerseite",
    "url": "https://www.starship.xyz/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Starship – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/starship",
    "art": "Fachartikel"
   }
  ]
 },
 "lego-mindstorms": {
  "aktoren": "4 mittlere Motoren mit eingebautem Drehwinkel-Sensor (aus dem SPIKE-Prime-System)",
  "aktoren_anzahl": 4,
  "max_drehmoment_nm": null,
  "akku_wh": 15.3,
  "akku_spannung_v": 7.3,
  "akku_chemie": "Lithium-Ionen-Polymer, 2.100 mAh",
  "ladezeit_h": null,
  "akku_wechselbar": true,
  "rechner": "Hub mit 100-MHz-Mikrocontroller (ARM Cortex-M4), 320 KB Arbeitsspeicher, 32 MB Speicher für Programme und Töne",
  "kameras": null,
  "sensoren": [
   "Abstandssensor",
   "Farb- und Lichtsensor",
   "6-Achsen-Bewegungssensor im Hub (Beschleunigung und Drehung)"
  ],
  "software": "LEGO-App mit Blöcken auf Scratch-Basis; auf dem Hub läuft MicroPython",
  "schnittstellen": "Bluetooth 4.2 (Classic und Low Energy), Micro-USB, 6 Anschlüsse für Motoren und Sensoren",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Kunststoff (über 900 LEGO-Technic-Teile)",
  "zertifizierungen": null,
  "wartung": "Akku ohne Werkzeug herausnehmbar; hält über 500 Ladungen (danach mindestens 30 % Restkapazität). Ladezeit hängt vom Ladegerät ab",
  "hinweis": "Hub- und Akkudaten stammen vom baugleichen LEGO-Education-Set SPIKE Prime. Akkuenergie aus 7,3 V × 2.100 mAh berechnet. LEGO versprach App-Unterstützung nur bis 2024.",
  "quellen": [
   {
    "titel": "Technic Large Hub – Technische Daten (LEGO Education, PDF)",
    "url": "https://education.lego.com/v3/assets/blt293eea581807678a/bltf512a371e82f6420/5f8801baf4f4cf0fa39d2feb/techspecs_techniclargehub.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "Akku des Technic Large Hub – Technische Daten (LEGO Education, PDF)",
    "url": "https://education.lego.com/v3/assets/blt293eea581807678a/bltb87f4ba8db36994a/5f8801b918967612e58a69a6/techspecs_techniclargehubrechargeablebattery.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "Lego Mindstorms (Wikipedia, englisch)",
    "url": "https://en.wikipedia.org/wiki/Lego_Mindstorms",
    "art": "Fachartikel"
   }
  ]
 },
 "anki-cozmo": {
  "aktoren": "4 kleine Motoren: 2 für die Raupenketten, 1 für den Kopf, 1 für den Hebearm",
  "aktoren_anzahl": 4,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "Kleiner Bordrechner; die aufwendigen Berechnungen laufen auf dem Smartphone",
  "kameras": "1 VGA-Kamera (30 Bilder/s)",
  "sensoren": [
   "Absturzsensor nach unten (Tischkante)",
   "Gyroskop",
   "Beschleunigungssensor",
   "Winkelgeber für die Bewegungen",
   "Bewegungssensoren in den 3 Leuchtwürfeln"
  ],
  "software": "Handy-App; Programmieren mit Code Lab (Scratch-Blöcke) oder dem Python-SDK",
  "schnittstellen": "WLAN (Roboter öffnet ein eigenes Netz für das Handy), Funk zu Würfeln und Ladestation",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Laut iFixit reicht eine Akkuladung etwa 45 Minuten; Akkukapazität und Ladezeit sind in den Quellen nicht genannt. Technik-Angaben stammen nicht vom Hersteller.",
  "quellen": [
   {
    "titel": "Anki Cozmo – Technische Daten (iFixit)",
    "url": "https://www.ifixit.com/Device/Anki_Cozmo",
    "art": "Fachartikel"
   },
   {
    "titel": "PyCozmo – unabhängige Python-Bibliothek mit Hardware-Übersicht",
    "url": "https://github.com/zayfod/pycozmo",
    "art": "Fachartikel"
   },
   {
    "titel": "Cozmo (Wikipedia, englisch)",
    "url": "https://en.wikipedia.org/wiki/Cozmo",
    "art": "Fachartikel"
   }
  ]
 },
 "jibo": {
  "aktoren": "3 leise Gleichstrommotoren mit Riemenantrieb drehen Fuß, Körper und Kopf gegeneinander, jeweils endlos drehbar",
  "aktoren_anzahl": 3,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "ARM-Prozessor mit 2 Lüftern",
  "kameras": "Hochauflösende Stereokameras",
  "sensoren": [
   "6 Mikrofone",
   "Berührungssensoren",
   "Touch-Display",
   "hochauflösende Winkelgeber"
  ],
  "software": "Linux, Programmierschnittstelle (SDK) für JavaScript; Spracherkennung in der Cloud",
  "schnittstellen": "WLAN, Bluetooth",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Aluminium, ABS-Kunststoff, Glas",
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Netzteil mit 18 V und eingebauter Akku; dessen Kapazität ist nicht angegeben.",
  "quellen": [
   {
    "titel": "Jibo – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/jibo",
    "art": "Fachartikel"
   },
   {
    "titel": "Bericht über Jibo mit Blick ins Innere (IEEE Spectrum)",
    "url": "https://spectrum.ieee.org/jibo-is-as-good-as-social-robots-get-but-is-that-good-enough",
    "art": "Fachartikel"
   },
   {
    "titel": "Jibo – Herstellerseite (archiviert, Januar 2018)",
    "url": "https://web.archive.org/web/20180105094416/https://www.jibo.com/",
    "art": "Herstellerseite"
   }
  ]
 },
 "omron-forpheus": {
  "aktoren": "Roboterarm mit Tischtennisschläger, gebaut aus Omrons eigenen Industrierobotern und Steuerungen (2018: 5-Achsen-Motorsystem)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": "Mehrere Kameras für Ball und Spieler (2018: 2 Kameras als Stereopaar für den Ball, bis zu 80 Messungen pro Sekunde, 1 weitere für den Spieler)",
  "sensoren": [
   "Kameras zur Messung von Bewegung, Gesichtsausdruck und Herzschlag des Spielers"
  ],
  "software": "KI schätzt Können und Gefühle der Spieler ein; die 9. Generation nutzt große Sprachmodelle (LLMs) für Vorschläge in Echtzeit",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Omron veröffentlicht kein Datenblatt. Achsen- und Kamerazahl gelten für die Version von 2018, für die 9. Generation gibt es dazu keine Angaben.",
  "quellen": [
   {
    "titel": "Omron: 9. Generation FORPHEUS (Pressemitteilung 2024, archiviert)",
    "url": "https://web.archive.org/web/2025/https://www.omron.com/global/en/media/2024/11/c1119.html",
    "art": "Herstellerseite"
   },
   {
    "titel": "FORPHEUS – Technologieseite (Omron, archiviert)",
    "url": "https://web.archive.org/web/2020/https://www.omron.com/global/en/technology/information/forpheus/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Omron’s ping-pong bot (The Robot Report, 2018)",
    "url": "https://www.therobotreport.com/omrons-ping-pong-bot-wants-soften-robot-human-interaction/",
    "art": "Fachartikel"
   }
  ]
 },
 "suidobashi-kuratas": {
  "aktoren": null,
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [
   "Kinect-Sensor (erkennt die Bewegungen des Piloten)"
  ],
  "software": "Steuerung durch den Piloten im Cockpit oder aus der Ferne über ein Smartphone mit Touchscreen",
  "schnittstellen": "3G-Mobilfunk (Fernsteuerung per Smartphone)",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "Belegt sind nur ca. 4.500 kg, 4 m Höhe, 4 Räder und 30 Gelenke. Zu Antrieb, Energieversorgung und Rechner fehlen verlässliche Herstellerangaben.",
  "quellen": [
   {
    "titel": "Kuratas (Wikipedia, englisch)",
    "url": "https://en.wikipedia.org/wiki/Kuratas",
    "art": "Fachartikel"
   },
   {
    "titel": "クラタス (Wikipedia, japanisch)",
    "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%A9%E3%82%BF%E3%82%B9",
    "art": "Fachartikel"
   }
  ]
 },
 "megabots-eagle-prime": {
  "aktoren": "V8-Verbrennungsmotor (LS3, 430 PS) als Kraftquelle",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [],
  "software": "Keine KI: zwei Personen an Bord steuern den Roboter",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "MegaBots hat kein Datenblatt veröffentlicht. Die Kickstarter-Kampagne von 2015 plante stärkere Hydraulik, ein Kettenfahrwerk und Stahlpanzerung für den Umbau des Vorgängers Mk. II; das sind Pläne, keine Messwerte für Eagle Prime.",
  "quellen": [
   {
    "titel": "Riesenroboter-Duell USA gegen Japan (CNBC, 2017)",
    "url": "https://www.cnbc.com/2017/10/16/robots-face-off-us-megabots-vs-japans-suidobashi.html",
    "art": "Fachartikel"
   },
   {
    "titel": "MegaBots Kickstarter-Kampagne (archiviert)",
    "url": "https://web.archive.org/web/2016/https://www.kickstarter.com/projects/megabots/support-team-usa-in-the-giant-robot-duel",
    "art": "Herstellerseite"
   },
   {
    "titel": "MegaBots Inc. (Wikipedia, englisch)",
    "url": "https://en.wikipedia.org/wiki/MegaBots_Inc.",
    "art": "Fachartikel"
   }
  ]
 },
 "battlebots-tombstone": {
  "aktoren": "Waffe: waagerecht rotierender Balken (Horizontal-Spinner)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [],
  "software": "Keine KI: ferngesteuert durch Ray Billings",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": null,
  "hinweis": "BattleBots und das Team nennen keine Technik-Daten zu Motoren, Akku oder Drehzahl. Belegt ist die Kampfbilanz: 25 Siege in 35 Kämpfen, davon 20 durch K.o. (im Schnitt nach 84 Sekunden).",
  "quellen": [
   {
    "titel": "Tombstone (2019) – Roboterprofil (BattleBots)",
    "url": "https://battlebots.com/robot/tombstone-2019/",
    "art": "Herstellerseite"
   },
   {
    "titel": "BattleBots Season 7 (Wikipedia, englisch)",
    "url": "https://en.wikipedia.org/wiki/BattleBots_season_7",
    "art": "Fachartikel"
   }
  ]
 },
 "paro": {
  "aktoren": "7 Motoren: 2 für den Hals, je 1 pro Vorderflosse, 1 für den Schwanz, je 1 pro Augenlid",
  "aktoren_anzahl": 7,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": "Nickel-Metallhydrid (NiMH)",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "2 × 32-Bit-RISC-Prozessor",
  "kameras": null,
  "sensoren": [
   "Tastsensoren am Körper und in den Schnurrhaaren",
   "Lichtsensor",
   "Mikrofone (erkennen Richtung der Stimme, Namen, Grüße und Lob)",
   "Temperatursensor",
   "Lagesensor (merkt, wenn er gehalten wird)"
  ],
  "software": "Eigene Software; lernt neue Namen und bevorzugtes Verhalten",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Kunststoffskelett, weiches künstliches Fell (antibakteriell, schmutzabweisend)",
  "zertifizierungen": "USA: Medizinprodukt der Klasse 2 (seit 2009)",
  "wartung": "Handgefertigt; Dauertests mit Stürzen und über 100.000 Streichelbewegungen",
  "hinweis": "Durch eine elektromagnetische Abschirmung laut Hersteller auch für Menschen mit Herzschrittmacher geeignet. Eine Akkuladung reicht etwa 1,5 Stunden, die Kapazität ist nicht angegeben.",
  "quellen": [
   {
    "titel": "PARO Therapeutic Robot – offizielle Seite",
    "url": "http://www.parorobots.com/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Paro’s Functions (Intelligent System, englisch)",
    "url": "http://www.paro.jp/english/function.html",
    "art": "Herstellerseite"
   },
   {
    "titel": "PARO – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/paro",
    "art": "Fachartikel"
   },
   {
    "titel": "Paro (Wikipedia, englisch)",
    "url": "https://en.wikipedia.org/wiki/Paro_(robot)",
    "art": "Fachartikel"
   }
  ]
 },
 "cyberdyne-hal": {
  "aktoren": "Elektromotoren (Gleichstrom) an Hüfte und Knie, unterstützen je Gelenk nach Körpersignal",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": 40,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": "Lithium-Ionen (eigener Spezialakku)",
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [
   "Hautelektroden für schwache bioelektrische Signale der Muskeln",
   "Winkelsensoren in den Gelenken",
   "Bodenkontakt-Sensoren in den Schuhen"
  ],
  "software": "Drei Betriebsarten: nach dem Willen des Trägers (CVC), automatisch (CAC) und nur reibungsausgleichend (CIC); HAL-Monitor zeigt Signale und Gangphasen",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "10 bis 30 °C",
  "material": null,
  "zertifizierungen": "CE nach EU-Medizinprodukteverordnung MDR 2017/745 (Klasse IIa); in Japan Medizinprodukt",
  "wartung": "Fachpersonal muss vor der Nutzung ein Sicherheitstraining absolvieren; größenverstellbar und mit Schuhen von 18 bis 30 cm",
  "hinweis": "Werte für HAL-ML08 (40 bis 100 kg Körpergewicht); die kleinere ML07 hat 20 Nm. Die US-Freigabe (FDA 510(k)) nennt Cyberdyne nur für ML05 und ML07. Der Akkutyp ist für das ältere Modell in den FDA-Unterlagen belegt.",
  "quellen": [
   {
    "titel": "HAL-ML07/ML08 – Produktinformation nach EU-Medizinprodukterecht (PDF, 2025)",
    "url": "https://www.cyberdyne.jp/media/23659/HT040000A-R11_r2.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "Medical HAL Lower Limb Type – Produktseite (Cyberdyne)",
    "url": "https://www.cyberdyne.jp/en/products/hal-lowerlimb-medical",
    "art": "Herstellerseite"
   },
   {
    "titel": "FDA-Zulassungsunterlagen K171909 (HAL, PDF)",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/pdf17/K171909.pdf",
    "art": "Fachartikel"
   },
   {
    "titel": "HAL – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/hal",
    "art": "Fachartikel"
   }
  ]
 },
 "ekso-bionics-ekso": {
  "aktoren": "4 elektrische Antriebe an beiden Hüft- und Kniegelenken, Fußgelenke ohne Motor",
  "aktoren_anzahl": 4,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": 48.1,
  "akku_chemie": "Lithium-Ionen",
  "ladezeit_h": 1,
  "akku_wechselbar": true,
  "rechner": "Bordrechner im Rumpfteil",
  "kameras": null,
  "sensoren": [
   "über 30 Sensoren für Position, Kraft und weitere Werte"
  ],
  "software": "Eigene Steuersoftware; Therapeut stellt Schritte und Unterstützung am Handgerät ein",
  "schnittstellen": "Handgerät für den Therapeuten, drahtlose Nutzungsaufzeichnung",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": "-12 bis 35 °C",
  "material": "Aluminium und Verbundwerkstoffe",
  "zertifizierungen": "FDA 510(k) (K200574); geprüft nach IEC 60601-1 und Akkunorm IEC 62133",
  "wartung": "Erwartete Nutzungsdauer 4 Jahre; bei Stromausfall sperren die Knie, damit der Patient nicht einsackt",
  "hinweis": "Pro Ladung etwa 1 Stunde Dauerbetrieb. Sensorzahl, Material, Akkuwechsel und drahtlose Aufzeichnung stammen aus Angaben zum älteren Ekso; dort ist der Akku noch als Lithium-Polymer beschrieben.",
  "quellen": [
   {
    "titel": "FDA-Zulassungsunterlagen K200574 (EksoNR, PDF)",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/pdf20/K200574.pdf",
    "art": "Datenblatt"
   },
   {
    "titel": "EksoNR – Produktseite (Ekso Bionics)",
    "url": "https://eksobionics.com/eksonr/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Ekso – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/ekso",
    "art": "Fachartikel"
   }
  ]
 },
 "hocoma-lokomat": {
  "aktoren": "Motorisch geführtes Bein-Exoskelett (Hüfte und Knie) über einem Laufband, dazu eine dynamische Gewichtsentlastung; das FreeD-Modul lässt das Becken zur Seite gleiten und sich drehen",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": null,
  "kameras": null,
  "sensoren": [
   "Kraftsensoren im Exoskelett (messen die Eigenleistung des Patienten)"
  ],
  "software": "Spielerische Übungen am Bildschirm (Augmented Performance Feedback); Tempo, Entlastung und Unterstützung einstellbar",
  "schnittstellen": null,
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": null,
  "zertifizierungen": null,
  "wartung": "Gurte und Beinschienen müssen vor jeder Therapie genau angepasst werden; Aufsicht durch medizinisches Fachpersonal nötig",
  "hinweis": "Geeignet für Patienten von 10 bis 135 kg und bis 2 m Größe (je nach Version 1,95 m). Drehmomente und Motordaten veröffentlicht Hocoma auf den Produktseiten nicht; das Gerät steht fest in der Klinik.",
  "quellen": [
   {
    "titel": "Lokomat – Produktseite (Hocoma)",
    "url": "https://www.hocoma.com/solutions/lokomat/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Lokomat – Module mit FreeD (Hocoma)",
    "url": "https://www.hocoma.com/solutions/lokomat/modules/",
    "art": "Herstellerseite"
   },
   {
    "titel": "Hinweise zur sicheren Nutzung des Lokomat (Hocoma)",
    "url": "https://www.hocoma.com/legal-notes/",
    "art": "Handbuch"
   }
  ]
 },
 "diligent-moxi": {
  "aktoren": "Fahrbare Basis mit nachgiebigem Greifarm und Hand (Moxi 1: Arm Kinova Jaco2, Greifer von Robotiq, Motoren von Maxon und Dynamixel)",
  "aktoren_anzahl": null,
  "max_drehmoment_nm": null,
  "akku_wh": null,
  "akku_spannung_v": null,
  "akku_chemie": null,
  "ladezeit_h": null,
  "akku_wechselbar": null,
  "rechner": "NVIDIA A2000 (10-fache Rechenleistung von Moxi 1)",
  "kameras": "Erweiterte Kameraausstattung (Anzahl nicht veröffentlicht; Moxi 1: Intel-RealSense-Tiefenkamera)",
  "sensoren": [
   "Erweiterte Sensorausstattung mit 3D-Umgebungserfassung (Typen nicht genannt)",
   "Hindernissensor von Hokuyo (Moxi 1)"
  ],
  "software": "Alle Sicherheits- und Fahrfunktionen laufen im Roboter; entwickelt mit NVIDIA Isaac Sim und Cosmos (Moxi 1: Ubuntu Linux und ROS)",
  "schnittstellen": "WLAN, bei Funklöchern Mobilfunk",
  "schutzklasse": null,
  "reichweite_mm": null,
  "wiederholgenauigkeit_mm": null,
  "betriebstemperatur": null,
  "material": "Aluminium und 3D-gedruckte Teile (Moxi 1)",
  "zertifizierungen": null,
  "wartung": "Lernt laufend aus den Daten der ganzen Flotte; Diligent begleitet Einrichtung und Betrieb",
  "hinweis": "Mit „Moxi 1“ gekennzeichnete Angaben gelten nur für die erste Version. Ein anderer Bericht nennt für Moxi 2.0 den Rechner NVIDIA IGX Thor statt A2000. Laufzeit bis 9 Stunden am Stück, Laden 30 % schneller als früher; Akkudaten fehlen. Ein 3D-LiDAR wird im Bericht nur im Zusammenhang mit der Software erwähnt, nicht als Bauteil.",
  "quellen": [
   {
    "titel": "Moxi 2.0: fünf Jahre Betrieb prägen die neue Version (The Robot Report)",
    "url": "https://www.therobotreport.com/five-years-operation-shape-diligent-robotics-rollout-moxi-2-0/",
    "art": "Fachartikel"
   },
   {
    "titel": "Diligent Robotics: Moxi 2.0 mit NVIDIA-Technik (The Robot Report)",
    "url": "https://www.therobotreport.com/diligent-robotics-moxi-2-0/",
    "art": "Fachartikel"
   },
   {
    "titel": "Moxi – Produktseite (Diligent Robotics)",
    "url": "https://www.diligentrobots.com/moxi",
    "art": "Herstellerseite"
   },
   {
    "titel": "Moxi – Technische Daten (IEEE Robots Guide)",
    "url": "https://robotsguide.com/robots/moxi",
    "art": "Fachartikel"
   }
  ]
 }
};
