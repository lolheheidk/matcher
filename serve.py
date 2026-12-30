# Runs both sites: python serve.py
import functools, os, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
here = os.path.dirname(os.path.abspath(__file__))
class H(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript", ".mjs": "text/javascript"}
    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
def make(folder, port):
    return ThreadingHTTPServer(("localhost", port), functools.partial(H, directory=os.path.join(here, folder)))
mag = make("magazine", 8081)
threading.Thread(target=mag.serve_forever, daemon=True).start()
print("Your site:    http://localhost:8080\nTiny Lantern: http://localhost:8081\nCtrl+C to stop")
make("writer", 8080).serve_forever()
