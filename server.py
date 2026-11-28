#!/usr/bin/env python3
"""TalcoMusimix : serveur local. Lancer : python3 server.py  -> http://localhost:8000
Déposez des fichiers audio dans ./music pour les voir apparaître dans les decks."""
import http.server, json, os, socketserver
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml'}
    def do_GET(self):
        if self.path == '/api/tracks':
            os.makedirs('music', exist_ok=True)
            l = sorted(f for f in os.listdir('music') if f.lower().endswith(('.mp3', '.wav', '.ogg', '.flac', '.m4a')))
            b = json.dumps(l).encode()
            self.send_response(200); self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b); return
        super().do_GET()
if __name__ == '__main__':
    with socketserver.ThreadingTCPServer(('', 8000), H) as s:
        print('TalcoMusimix -> http://localhost:8000'); s.serve_forever()
