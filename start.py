#!/usr/bin/env python3
"""
Avvia Aureo localmente su http://localhost:8000
"""
import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def log_message(self, format, *args):
        print(f"[{self.log_date_time_string()}] {format % args}")

def main():
    os.chdir(DIRECTORY)
    
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        url = f"http://localhost:{PORT}"
        print(f"\n✅ Aureo avviato su {url}")
        print(f"📁 Cartella: {DIRECTORY}")
        print(f"🛑 Premi Ctrl+C per fermare il server\n")
        
        try:
            webbrowser.open(url)
        except:
            print(f"Apri manualmente: {url}")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n👋 Server fermato")

if __name__ == "__main__":
    main()
