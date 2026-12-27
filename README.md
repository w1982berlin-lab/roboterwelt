# RoboterWelt – die 3D-Welt der Roboter

## Starten
- **Einfach:** `index.html` doppelklicken (Internet nötig für den 3D-Globus).
- **Mit frischen News:** `start.bat` doppelklicken → sammelt News und öffnet http://localhost:8877

## Seiten
| Seite | Inhalt |
|---|---|
| 01 Top-Roboter | Bester Roboter oben, Roboter nach Formen (Humanoide, Vierbeiner, Industrie, Service, Medizin) mit echten Fotos, Videos, Datenblättern und 3D-Modell; Lebensqualität weltweit (Glück, Einkommen, Löhne, Steuern & Abgaben, Lebenserwartung, Sicherheit) mit eigenen Gewichtungs-Reglern |
| 02 Geburtskarte | Wann und wo neue Roboter vorgestellt, in Serie gebaut oder eingesetzt wurden – mit Zeitleiste ▶ und News |
| 03 Technik | Technische Daten, sortierbar; 🔒 = vom Hersteller nicht veröffentlicht |
| 04 News & Infos | Bis zu 600 Nachrichten aus ~10 öffentlichen Quellen, Filter nach Roboter/Quelle/Sprache/Zeitraum, Wikipedia-Infos je Roboter |

🎨 Oben rechts: Farbwähler (6 Farbthemen, 4 Globus-Looks) – wird im Browser gespeichert.

## Punkte (Rangliste)
Punkte = (Technik × 30 % + KI × 30 % + Reife × 20 % + Verfügbarkeit × 20 %) × 10

## Daten
| Datei | Was | Wie aktualisieren |
|---|---|---|
| `data/robots.js` | Roboter, Ereignisse (Karte), Roboterdichte | von Hand / per Recherche |
| `data/news.js` | aktuelle Meldungen (IEEE, Robohub, New Atlas, ScienceDaily, TechCrunch, heise, Google News, Suche je Roboter) | `news-sammeln.bat` (automatisch, kein API-Key) |
| `data/infos.js` | Wikipedia-Zusammenfassungen je Roboter (CC BY-SA) | `news-sammeln.bat` (7 Tage zwischengespeichert; `python tools/sammler.py --frisch` = neu holen) |
| `data/lebensqualitaet.js` | 67 Länder: WHR 2026, Weltbank, OECD, UNDP HDR 2026, GPI 2026 | einmal im Jahr neu recherchieren |
| `data/medien.js` | Fotos (Wikimedia Commons, freie Lizenz), YouTube-Videos, Datenblätter | `python tools/medien.py` (~5 Min.) |
| `data/laender.js` | Ländergrenzen (Natural Earth, gemeinfrei) | nie nötig |

Neuer Roboter = neuer Eintrag in `window.ROBOTS` in `data/robots.js`. Die Rangliste sortiert sich selbst.
