# RoboterWelt – die 3D-Welt der Roboter

Hier sammeln wir **nur Daten über Roboter**.

## Starten
- **Einfach:** `index.html` doppelklicken (Internet nötig für den 3D-Globus).
- **Mit frischen News:** `start.bat` doppelklicken → sammelt News und öffnet http://localhost:8877

## Seiten
| Seite | Inhalt |
|---|---|
| 01 Top | Platz 1 groß, darunter der Sieger jeder Kategorie; Globus: wo Roboter gebaut werden und wo sie arbeiten |
| 🏭 Industrie · 🍽️ Bedienung · 🎮 Hobby · ⚽ Sport · ⚕️ Medizin | je eine eigene Seite: Bester der Kategorie, Zahlen, Rangliste mit einem Profil je Roboter (eigenes Foto oder 3D-Modell, Daten, Bewertung, 📘 Anleitung, Datenblatt); Videos nur im Info-Fenster (ℹ️) |
| ⚽ Sport → 🥊 Wettkämpfe | Roboter gegen Roboter: Kämpfe, Boxen, Fußball, Robot Games … mit Ort, Sieger, Quellen, Videos; orange Punkte auf dem Globus |
| 02 Geburtskarte | Wann und wo neue Roboter vorgestellt, in Serie gebaut oder eingesetzt wurden – mit Zeitleiste ▶ und News |
| 03 Technik | Technische Daten, sortierbar; 🔒 = vom Hersteller nicht veröffentlicht |
| 04 Firmen | Roboter-Firmen weltweit: Umsatz pro Jahr (€/$), Gewinn, Mitarbeiter, Investoren-Geld, Status; sortierbar, Filter nach Land/Bereich; 🔒 = nicht veröffentlicht |
| 05 News & Infos | Bis zu 600 Nachrichten aus ~10 öffentlichen Quellen, Filter nach Roboter/Quelle/Sprache/Zeitraum, Wikipedia-Infos je Roboter |

🎨 Oben rechts: Farbwähler (6 Farbthemen, 4 Globus-Looks) – wird im Browser gespeichert.

## Punkte (Rangliste)
Punkte = (Technik × 30 % + KI × 30 % + Reife × 20 % + Verfügbarkeit × 20 %) × 10

## Daten
| Datei | Was | Wie aktualisieren |
|---|---|---|
| `data/robots.js` | Roboter, Ereignisse (Karte), Roboterdichte | von Hand / per Recherche |
| `data/news.js` | aktuelle Meldungen (IEEE, Robohub, New Atlas, ScienceDaily, TechCrunch, heise, Google News, Suche je Roboter) | `news-sammeln.bat` (automatisch, kein API-Key) |
| `data/infos.js` | Wikipedia-Zusammenfassungen je Roboter (CC BY-SA) | `news-sammeln.bat` (7 Tage zwischengespeichert; `python tools/sammler.py --frisch` = neu holen) |
| `data/medien.js` | Fotos (Wikimedia Commons, freie Lizenz), YouTube-Videos, Datenblätter, Bedienungsanleitungen (`typ: "anleitung"`) | `python tools/medien.py` (~5 Min.) |
| `data/wettkaempfe.js` | Roboter-Sport: Wettkämpfe & Kämpfe mit Quellen | von Hand / per Recherche |
| `data/technik.js` | Technik im Detail je Roboter (Aktoren, Akku, Rechner, Sensoren …) mit Quellen | per Recherche |
| `data/versionen.js` | Geschichte: alle Versionen je Roboter seit 2000 mit Quellen | per Recherche |
| `data/firmen.js` | Roboter-Firmen, Umsätze je Jahr mit Quellen, Zählungen weltweit | per Recherche |

Neuer Roboter = neuer Eintrag in `window.ROBOTS` in `data/robots.js`. Die Rangliste sortiert sich selbst.
