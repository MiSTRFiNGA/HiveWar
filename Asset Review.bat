@echo off
rem Asset review page: approve or disapprove every game asset. Verdicts save to art_review\catalog.json.
cd /d "%~dp0"
start "" pythonw tools\art_review.py
timeout /t 2 /nobreak >nul
start "" http://127.0.0.1:3466/
