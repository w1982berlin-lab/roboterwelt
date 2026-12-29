"""Lokaler Webserver für RoboterWelt (http://localhost:8877).

Wie "python -m http.server", aber mit größerer Warteschlange: Der Standard nimmt nur
5 wartende Verbindungen an, dadurch fehlten beim Laden manchmal einzelne Skripte.
"""
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class Server(ThreadingHTTPServer):
    request_queue_size = 128
    daemon_threads = True


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")   # neue Daten sofort sichtbar
        super().end_headers()


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8877
    with Server(("127.0.0.1", port), partial(Handler, directory=str(ROOT))) as srv:
        print(f"RoboterWelt läuft auf http://localhost:{port}  (Strg+C = beenden)", flush=True)
        try:
            srv.serve_forever()
        except KeyboardInterrupt:
            pass
