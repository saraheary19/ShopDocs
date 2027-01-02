"""Local offline HTTP server for SketchUp Shop Documents (Project Hub + 2D Sketch)."""

from __future__ import annotations

import json
import mimetypes
import os
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

from storage import ProjectStore, ValidationError

ROOT_DIR = Path(__file__).resolve().parent.parent
APP_DIR = ROOT_DIR / "app"
JOBS_DIR = ROOT_DIR / "jobs"


class ShopAppHandler(BaseHTTPRequestHandler):
    """Serves static UI files from app/ and JSON project APIs."""

    store = ProjectStore(JOBS_DIR)

    def log_message(self, format: str, *args: object) -> None:  # noqa: A002
        return

    def _send_json(self, status: int, payload: object) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf-8"))

    def do_GET(self) -> None:  # noqa: N802
        parsed = urlparse(self.path)
        path = unquote(parsed.path)

        if path == "/api/projects":
            self._send_json(HTTPStatus.OK, {"projects": self.store.list_projects()})
            return

        if path.startswith("/api/projects/"):
            slug = path[len("/api/projects/"):].strip("/")
            try:
                data = self.store.get_project(slug)
                self._send_json(HTTPStatus.OK, data)
            except FileNotFoundError:
                self._send_json(HTTPStatus.NOT_FOUND, {"error": f"Project {slug!r} not found"})
            except ValidationError as exc:
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})
            return

        rel = "index.html" if path in ("", "/") else path.lstrip("/")
        target = (APP_DIR / rel).resolve()
        if not str(target).startswith(str(APP_DIR.resolve())) or not target.is_file():
            self.send_error(HTTPStatus.NOT_FOUND, "File not found")
            return

        content_type, _ = mimetypes.guess_type(str(target))
        data = target.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", content_type or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self) -> None:  # noqa: N802
        parsed = urlparse(self.path)
        path = unquote(parsed.path)
        print(f"POST {path!r}", flush=True)

        try:
            body = self._read_json_body()
            if path == "/api/projects":
                created = self.store.create_project(
                    name=str(body.get("name", "")),
                    units=str(body.get("units", "in")),
                )
                self._send_json(HTTPStatus.CREATED, created)
                return

            if path.startswith("/api/projects/"):
                slug = path[len("/api/projects/"):].strip("/")
                print(f"DEBUG project POST path={path!r} slug={slug!r}", flush=True)
                if slug and "/" not in slug:
                    updated = self.store.update_project(slug=slug, settings=body)
                    self._send_json(HTTPStatus.OK, updated)
                    return

            if path.startswith("/api/projects/") and path.endswith("/sketches"):
                slug = path[len("/api/projects/"):-len("/sketches")].strip("/")
                updated = self.store.save_sketches(
                    slug=slug,
                    pages=body.get("pages", []),
                    command_note=str(body.get("commandNote", "save_sketches")),
                )
                self._send_json(HTTPStatus.OK, updated)
                return

            if path.startswith("/api/projects/") and path.endswith("/generate-3d"):
                slug = path[len("/api/projects/"):-len("/generate-3d")].strip("/")
                updated = self.store.generate_3d_from_sketches(
                    slug=slug,
                    default_depth_in=float(body.get("defaultDepthIn", 24.0)),
                )
                self._send_json(HTTPStatus.OK, updated)
                return

            if path.startswith("/api/projects/") and path.endswith("/model"):
                slug = path[len("/api/projects/"):-len("/model")].strip("/")
                updated = self.store.save_model(
                    slug=slug,
                    model=body.get("model", {}),
                    command_note=str(body.get("commandNote", "save_model")),
                )
                self._send_json(HTTPStatus.OK, updated)
                return

            self._send_json(HTTPStatus.NOT_FOUND, {"error": "Unknown API endpoint"})
        except FileNotFoundError as exc:
            self._send_json(HTTPStatus.NOT_FOUND, {"error": str(exc)})
        except (ValidationError, ValueError, json.JSONDecodeError) as exc:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})


class ShopAppServer(ThreadingHTTPServer):
    """HTTP server that avoids silent port shadowing on Windows."""

    allow_reuse_address = os.name != "nt"


def run_server(host: str = "127.0.0.1", port: int = 8765) -> None:
    try:
        server = ShopAppServer((host, port), ShopAppHandler)
    except OSError as exc:
        print(
            f"Could not bind http://{host}:{port} ({exc}). "
            "Another process is already listening on that port; stop it and try again.",
            flush=True,
        )
        raise SystemExit(1) from exc
    print(f"SketchUp Shop Documents running at http://{host}:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    run_server()
