from __future__ import annotations

import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

from muljeung.core import EvidenceLedger, build_demo_store


ROOT = Path(__file__).parent
STATIC = ROOT / "static"
PORT = 3000


store = build_demo_store()
ledger = EvidenceLedger(store)


class Handler(BaseHTTPRequestHandler):
    def do_HEAD(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/":
            self._send_file_headers(STATIC / "index.html", "text/html; charset=utf-8")
        elif parsed.path == "/app.js":
            self._send_file_headers(STATIC / "app.js", "application/javascript; charset=utf-8")
        elif parsed.path == "/styles.css":
            self._send_file_headers(STATIC / "styles.css", "text/css; charset=utf-8")
        else:
            self.send_error(404)

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/":
            self._send_file(STATIC / "index.html", "text/html; charset=utf-8")
        elif parsed.path == "/app.js":
            self._send_file(STATIC / "app.js", "application/javascript; charset=utf-8")
        elif parsed.path == "/styles.css":
            self._send_file(STATIC / "styles.css", "text/css; charset=utf-8")
        elif parsed.path == "/api/state":
            self._send_json(ledger.state())
        elif parsed.path.startswith("/api/report/"):
            incident_id = parsed.path.rsplit("/", 1)[-1]
            self._send_html(ledger.report_html(incident_id))
        else:
            self.send_error(404)

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/alert/replay":
            self._send_json(ledger.replay_alert())
        elif parsed.path == "/api/actions/oxygen":
            self._send_json(ledger.record_oxygen_response())
        elif parsed.path == "/api/sync":
            self._send_json(ledger.sync_offline_queue())
        else:
            self.send_error(404)

    def log_message(self, fmt: str, *args: object) -> None:
        print("%s - %s" % (self.address_string(), fmt % args))

    def _send_json(self, body: dict, status: int = 200) -> None:
        payload = json.dumps(body, ensure_ascii=False, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def _send_html(self, body: str, status: int = 200) -> None:
        payload = body.encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def _send_file(self, path: Path, content_type: str) -> None:
        if not path.exists():
            self.send_error(404)
            return
        payload = path.read_bytes()
        self._send_file_headers(path, content_type, len(payload))
        self.wfile.write(payload)

    def _send_file_headers(
        self, path: Path, content_type: str, content_length: int | None = None
    ) -> None:
        if not path.exists():
            self.send_error(404)
            return
        if content_length is None:
            content_length = path.stat().st_size
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(content_length))
        self.end_headers()


def main() -> None:
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print(f"물증 데모 서버: http://localhost:{PORT}")
    server.serve_forever()


if __name__ == "__main__":
    main()
