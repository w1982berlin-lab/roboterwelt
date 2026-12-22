@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo RoboterWelt startet ...
python tools\sammler.py
start "" http://localhost:8877/
echo Webseite laeuft auf http://localhost:8877  (Fenster schliessen = beenden)
python -m http.server 8877 --bind 127.0.0.1
