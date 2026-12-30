"""Unit tests for Git-friendly project storage and 2D sketch persistence."""

import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "server"))

from storage import ProjectStore, ValidationError  # noqa: E402


class TestProjectStore(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.store = ProjectStore(self.tmp.name)

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def test_create_and_list_git_friendly_project(self) -> None:
        created = self.store.create_project("Kitchen Base Run", units="in")
        slug = created["project"]["slug"]
        self.assertEqual(slug, "kitchen-base-run")

        job_dir = Path(self.tmp.name) / slug
        self.assertTrue((job_dir / "project.json").exists())
        self.assertTrue((job_dir / "sketches" / "page-1.json").exists())
        self.assertTrue((job_dir / "model" / "scene.json").exists())
        self.assertTrue((job_dir / "materials-lock.json").exists())
        self.assertTrue((job_dir / "history" / "commands.jsonl").exists())

        listed = self.store.list_projects()
        self.assertEqual(len(listed), 1)
        self.assertEqual(listed[0]["name"], "Kitchen Base Run")
        self.assertEqual(listed[0]["pageCount"], 1)

    def test_save_multi_page_sketches_and_command_log(self) -> None:
        created = self.store.create_project("Shop Cabinet", units="ft")
        slug = created["project"]["slug"]

        pages = [
            {
                "title": "Wall Run",
                "elements": [
                    {"type": "line", "x1": 20, "y1": 20, "x2": 420, "y2": 20, "dimensionLabel": "20 ft"},
                    {"type": "circle", "cx": 200, "cy": 200, "r": 200, "dimensionLabel": "Dia: 20 ft"},
                    {"type": "note", "x": 40, "y": 80, "text": "Use 3/4 in Birch Ply"},
                ],
            },
            {
                "title": "Island",
                "elements": [
                    {"type": "pen", "points": [{"x": 10, "y": 10}, {"x": 50, "y": 40}]},
                    {"type": "text", "x": 60, "y": 60, "text": "Island overhang"},
                ],
            },
        ]

        saved = self.store.save_sketches(slug, pages)
        self.assertEqual(len(saved["pages"]), 2)
        self.assertEqual(saved["pages"][0]["title"], "Wall Run")
        self.assertEqual(len(saved["pages"][0]["elements"]), 3)

        # Verify command log recorded both create_project and save_sketches
        log_lines = (Path(self.tmp.name) / slug / "history" / "commands.jsonl").read_text(encoding="utf-8").splitlines()
        self.assertEqual(len(log_lines), 2)
        last_cmd = json.loads(log_lines[-1])
        self.assertEqual(last_cmd["type"], "save_sketches")
        self.assertEqual(last_cmd["elementCount"], 5)

    def test_invalid_element_rejects_atomically_without_clobbering(self) -> None:
        created = self.store.create_project("Atomic Test", units="in")
        slug = created["project"]["slug"]

        valid_pages = [{"title": "Page 1", "elements": [{"type": "text", "x": 10, "y": 10, "text": "Keep me"}]}]
        self.store.save_sketches(slug, valid_pages)

        bad_pages = [{"title": "Page 1", "elements": [{"type": "circle", "cx": 50, "cy": 50, "r": -10}]}]
        with self.assertRaises(ValidationError):
            self.store.save_sketches(slug, bad_pages)

        # Original valid page must still be intact
        loaded = self.store.get_project(slug)
        self.assertEqual(loaded["pages"][0]["elements"][0]["text"], "Keep me")

    def test_rectangle_element_save_and_validation(self) -> None:
        created = self.store.create_project("Rect Test", units="in")
        slug = created["project"]["slug"]

        pages = [
            {
                "title": "Cabinet Footprint",
                "elements": [
                    {
                        "type": "rect",
                        "x": 40,
                        "y": 40,
                        "w": 60,
                        "h": 40,
                        "widthLabel": "36 in",
                        "heightLabel": "24 in",
                    }
                ],
            }
        ]
        saved = self.store.save_sketches(slug, pages)
        self.assertEqual(saved["pages"][0]["elements"][0]["type"], "rect")
        self.assertEqual(saved["pages"][0]["elements"][0]["widthLabel"], "36 in")

        bad_rect = [{"title": "Page 1", "elements": [{"type": "rect", "x": 10, "y": 10, "w": 0, "h": 20}]}]
        with self.assertRaises(ValidationError):
            self.store.save_sketches(slug, bad_rect)


if __name__ == "__main__":
    unittest.main()
