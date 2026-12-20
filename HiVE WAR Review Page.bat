@echo off
rem HiVE WAR asset review: starts the review server hidden (if it is not running yet), rebuilds the page from
rem the game and the catalog, and opens it in Brave. Approve / Disapprove save the moment you press them.
rem The page also opens on its own (double-click "HiVE WAR Asset Review.html"); clicks made while the
rem server is off wait in the browser and save by themselves once it runs.
cd /d "%~dp0"
netstat -ano | findstr /R /C:"127.0.0.1:3466 .*LISTENING" >nul
if errorlevel 1 start "" /b pythonw tools\art_review.py
python tools\build_review_page.py >nul
set BRAVE=%ProgramFiles%\BraveSoftware\Brave-Browser\Application\brave.exe
if not exist "%BRAVE%" set BRAVE=%LocalAppData%\BraveSoftware\Brave-Browser\Application\brave.exe
if exist "%BRAVE%" (start "" "%BRAVE%" "%~dp0HiVE WAR Asset Review.html") else (start "" "%~dp0HiVE WAR Asset Review.html")
