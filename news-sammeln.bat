@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo RoboterWelt: sammle neue Roboter-News ...
python tools\sammler.py
echo.
pause
