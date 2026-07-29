@echo off
title Aureo Server
echo.
echo ===========================
echo   AUREO - Local Server
echo ===========================
echo.

cd /d "%~dp0"

echo Avvio del server su http://localhost:8000
echo Premi Ctrl+C per fermare
echo.

python -m http.server 8000 --directory "%~dp0"

if errorlevel 1 (
    echo.
    echo ERRORE: Python non trovato o non installato
    echo Scarica Python da: https://www.python.org/downloads/
    pause
)
