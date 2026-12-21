# The library imports
import json
import os
import re
import secrets
import sqlite3
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

# Variables and constants
ROOT = Path(__file__).resolve().parent
DATABASE = ROOT / "urls.sqlite3"
CODE_PATTERN = re.compile(r"^[A-Za-z0-9_-]{2,16}$")
MAX_BODY_SIZE = 16_384


def valid_destination(value):
    if not isinstance(value, str) or not value or len(value) > 2048:
        return False
    if any(ord(character) < 32 or ord(character) == 127 for character in value):
        return False
    try:
        parsed = urlsplit(value)
        return (
            parsed.scheme in ("http", "https")
            and parsed.hostname is not None
            and parsed.port != 0
        )
    except ValueError:
        return False

# The database initialization function
def initialize_database():
    with sqlite3.connect(DATABASE) as connection: 
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS urls (
                code TEXT PRIMARY KEY,
                destination TEXT NOT NULL
            )
            """
        )


class ShortenerHandler(BaseHTTPRequestHandler):
    def send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/":
            self.send_file("index.html", "text/html; charset=utf-8")
            return
        if path == "/app.js":
            self.send_file("app.js", "text/javascript; charset=utf-8")
            return
        if path == "/api/urls":
            with sqlite3.connect(DATABASE) as connection:
                rows = connection.execute(
                    "SELECT code FROM urls ORDER BY code"
                ).fetchall()
            self.send_json(HTTPStatus.OK, {"codes": [row[0] for row in rows]})
            return
        if path == "/api/domains":
            with sqlite3.connect(DATABASE) as connection:
                rows = connection.execute(
                    "SELECT destination FROM urls"
                ).fetchall()

            domain_counts = {}
            for (destination,) in rows:
                try:
                    domain = urlsplit(destination).hostname
                except (TypeError, ValueError):
                    self.send_json(
                        HTTPStatus.INTERNAL_SERVER_ERROR,
                        {"error": "Could not read a stored destination domain"},
                    )
                    return
                if not domain:
                    self.send_json(
                        HTTPStatus.INTERNAL_SERVER_ERROR,
                        {"error": "A stored destination has no domain"},
                    )
                    return

                domain = domain.lower().removeprefix("www.")
                domain_counts[domain] = domain_counts.get(domain, 0) + 1

            domains = [
                {"domain": domain, "count": count}
                for domain, count in sorted(
                    domain_counts.items(), key=lambda item: (-item[1], item[0])
                )
            ]
            self.send_json(HTTPStatus.OK, {"domains": domains})
            return

        code = path.removeprefix("/")
        if "/" in code or not CODE_PATTERN.fullmatch(code):
            self.send_error(HTTPStatus.NOT_FOUND)
            return

        with sqlite3.connect(DATABASE) as connection:
            row = connection.execute(
                "SELECT destination FROM urls WHERE code = ?", (code,)
            ).fetchone()
        if row is None:
            self.send_error(HTTPStatus.NOT_FOUND, "Short URL not found You can create one at the home page")
            return

        self.send_response(HTTPStatus.FOUND)
        self.send_header("Location", row[0])
        self.end_headers()

    def do_POST(self):
        if urlsplit(self.path).path != "/api/shorten":
            self.send_json(HTTPStatus.NOT_FOUND, {"error": "Endpoint not found"})
            return

        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid request body"})
            return
        if content_length <= 0 or content_length > MAX_BODY_SIZE:
            self.send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid request size"})
            return

        try:
            payload = json.loads(self.rfile.read(content_length))
        except (json.JSONDecodeError, UnicodeDecodeError):
            self.send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid JSON"})
            return
        if not isinstance(payload, dict):
            self.send_json(HTTPStatus.BAD_REQUEST, {"error": "Expected a JSON object"})
            return

        destination = payload.get("url")
        if not valid_destination(destination):
            self.send_json(
                HTTPStatus.BAD_REQUEST,
                {"error": "Enter a valid URL beginning with http:// or https://"},
            )
            return

        alias = payload.get("alias", "")
        if not isinstance(alias, str):
            self.send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid alias"})
            return
        alias = alias.strip()
        if alias and not CODE_PATTERN.fullmatch(alias):
            self.send_json(
                HTTPStatus.BAD_REQUEST,
                {"error": "Alias must be 2-16 letters, numbers, hyphens, or underscores"},
            )
            return

        with sqlite3.connect(DATABASE) as connection:
            for _ in range(5):
                code = alias or secrets.token_urlsafe(6)
                try:
                    connection.execute(
                        "INSERT INTO urls (code, destination) VALUES (?, ?)",
                        (code, destination),
                    )
                    break
                except sqlite3.IntegrityError:
                    if alias:
                        self.send_json(
                            HTTPStatus.CONFLICT, {"error": "That alias is already in use"}
                        )
                        return
            else:
                self.send_json(
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                    {"error": "Could not generate a unique short URL"},
                )
                return

        self.send_json(HTTPStatus.CREATED, {"code": code})

    def send_file(self, filename, content_type):
        body = (ROOT / filename).read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    initialize_database()
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("0.0.0.0", port), ShortenerHandler)
    print(f"URL shortener running on http://localhost:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server")
        server.server_close()
