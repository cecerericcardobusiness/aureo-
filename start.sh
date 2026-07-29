#!/bin/bash

echo ""
echo "==========================="
echo "  AUREO - Local Server"
echo "==========================="
echo ""

cd "$(dirname "$0")"

echo "Avvio del server su http://localhost:8000"
echo "Premi Ctrl+C per fermare"
echo ""

# Prova Python 3 prima
if command -v python3 &> /dev/null; then
    python3 -m http.server 8000 --directory "$(pwd)"
elif command -v python &> /dev/null; then
    python -m http.server 8000 --directory "$(pwd)"
else
    echo "ERRORE: Python non trovato"
    echo "Installa Python da: https://www.python.org/downloads/"
    exit 1
fi
