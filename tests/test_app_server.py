import json
import os
import sys
import tempfile
import threading
import unittest
import urllib.request
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT_DIR / "server"))

import app_server  # noqa: E402
from storage import ProjectStore  # noqa: E402


class TestAppServer(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.store = ProjectStore(Path(self.tmp.name))
        self.store.create_project("Kitchen", units="in")

        class TestHandler(app_server.ShopAppHandler):
            store = self.store

        self.server = app_server.ShopAppServer(("127.0.0.1", 0), TestHandler)
        self.port = self.server.server_address[1]
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self) -> None:
        self.server.shutdown()
        self.server.server_close()
        self.tmp.cleanup()

    def test_post_project_updates_base_to_upper_clearance(self) -> None:
        req = urllib.request.Request(
            f"http://127.0.0.1:{self.port}/api/projects/kitchen",
            data=json.dumps(
                {
                    "baseToUpperClearance": {
                        "mode": "standard",
                        "standardInches": 18,
                        "customInches": None,
                    }
                }
            ).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req) as resp:
            self.assertEqual(resp.status, 200)
            payload = json.loads(resp.read().decode("utf-8"))

        self.assertEqual(
            payload["project"]["baseToUpperClearance"],
            {"mode": "standard", "standardInches": 18.0, "customInches": None},
        )

    def test_windows_server_disables_reuse_address(self) -> None:
        if os.name == "nt":
            self.assertFalse(app_server.ShopAppServer.allow_reuse_address)
