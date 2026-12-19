@echo off
rem Rebuilds the offline asset review page from the game and the catalog, then opens it in Brave.
rem The page itself needs no server: double-click "HiVE WAR Asset Review.html" any time.
cd /d "%~dp0"
python tools\build_review_page.py
set BRAVE=%ProgramFiles%\BraveSoftware\Brave-Browser\Application\brave.exe
if exist "%BRAVE%" (start "" "%BRAVE%" "%~dp0HiVE WAR Asset Review.html") else (start "" "%~dp0HiVE WAR Asset Review.html")
