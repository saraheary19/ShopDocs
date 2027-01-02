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

    def test_update_project_base_to_upper_clearance(self) -> None:
        created = self.store.create_project("Upper Cabinets", units="in")
        slug = created["project"]["slug"]
        self.assertEqual(created["project"]["baseToUpperClearance"]["mode"], "standard")

        updated = self.store.update_project(
            slug,
            {
                "baseToUpperClearance": {
                    "mode": "custom",
                    "standardInches": 18,
                    "customInches": 20,
                },
            },
        )
        self.assertEqual(updated["project"]["baseToUpperClearance"]["customInches"], 20)

        with self.assertRaises(ValidationError):
            self.store.update_project(
                slug,
                {
                    "baseToUpperClearance": {
                        "mode": "custom",
                        "customInches": -1,
                    },
                },
            )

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

    def test_save_attached_note_metadata(self) -> None:
        created = self.store.create_project("Attached Note", units="in")
        slug = created["project"]["slug"]
        note = {
            "type": "note",
            "x": 40,
            "y": 80,
            "text": "Use 3/4 in Birch Ply",
            "targetId": "cabinet-element-1",
            "scope": "element",
            "category": "material",
            "status": "reviewed",
        }

        saved = self.store.save_sketches(slug, [{"title": "Elevation", "elements": [note]}])
        saved_note = saved["pages"][0]["elements"][0]

        self.assertEqual(saved_note["targetId"], "cabinet-element-1")
        self.assertEqual(saved_note["scope"], "element")
        self.assertEqual(saved_note["category"], "material")
        self.assertEqual(saved_note["status"], "reviewed")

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

    def test_generate_3d_from_sketches_and_validate_model(self) -> None:
        created = self.store.create_project("Kitchen 3D", units="in")
        slug = created["project"]["slug"]

        # 60 px = 36 in width; the standard base cabinet height is 30 in.
        self.store.save_sketches(
            slug,
            [{"title": "Page 1", "elements": [{"type": "rect", "x": 20, "y": 20, "w": 60, "h": 57.5}]}],
        )
        generated = self.store.generate_3d_from_sketches(slug, default_depth_in=24.0)
        parts = generated["model"]["parts"]
        self.assertGreater(len(parts), 1)
        self.assertTrue(all(part["width"] > 0 for part in parts))
        self.assertTrue(any(part["type"] == "Toe Kick" for part in parts))
        self.assertTrue(any(part["type"] == "Faceframe" for part in parts))
        self.assertTrue(any(part["type"] == "Countertop" for part in parts))
        cabinet_parts = [part for part in parts if part["type"] == "Cabinet Carcass"]
        self.assertTrue(cabinet_parts)
        self.assertEqual(cabinet_parts[0]["length"], 24.0)
        countertop = next(part for part in parts if part["type"] == "Countertop")
        faceframe = next(part for part in parts if part["type"] == "Faceframe")
        self.assertEqual(faceframe["z"] - countertop["z"], 1.5)
        self.assertEqual(countertop["z"] + countertop["length"], 24.0)

        # Reject invalid 3D height <= 0
        with self.assertRaises(ValidationError):
            self.store.save_model(slug, {"parts": [{"name": "Bad", "width": 36, "length": 24, "height": 0}]})

    def test_generate_3d_places_upper_cabinets_at_configured_clearance(self) -> None:
        created = self.store.create_project("Kitchen Upper", units="in")
        slug = created["project"]["slug"]
        self.store.save_sketches(
            slug,
            [{
                "title": "Elevation",
                "elements": [
                    {
                        "type": "rect",
                        "x": 20,
                        "y": 20,
                        "w": 60,
                        "h": 57.5,
                        "cabinetType": "base_doors",
                    },
                    {
                        "type": "rect",
                        "x": 20,
                        "y": 80,
                        "w": 60,
                        "h": 50,
                        "cabinetType": "upper_wall",
                    },
                ],
            }],
        )

        standard = self.store.generate_3d_from_sketches(slug)
        base_side = next(
            part for part in standard["model"]["parts"]
            if part["name"] == "Cabinet_01_Side_Left"
        )
        upper_side = next(
            part for part in standard["model"]["parts"]
            if part["name"] == "Cabinet_02_Side_Left"
        )
        self.assertEqual(upper_side["y"], 54)
        self.assertEqual(upper_side["z"], 12)
        self.assertEqual(
            upper_side["z"] + upper_side["length"],
            base_side["z"] + base_side["length"],
        )

        self.store.update_project(
            slug,
            {
                "baseToUpperClearance": {
                    "mode": "custom",
                    "standardInches": 18,
                    "customInches": 20,
                },
            },
        )
        custom = self.store.generate_3d_from_sketches(slug)
        upper_side = next(
            part for part in custom["model"]["parts"]
            if part["name"] == "Cabinet_02_Side_Left"
        )
        self.assertEqual(upper_side["y"], 56)
        self.assertEqual(upper_side["z"], 12)

    def test_generate_3d_floor_and_wall_from_2d_roles(self) -> None:
        created = self.store.create_project("Room Context", units="in")
        slug = created["project"]["slug"]

        self.store.save_sketches(
            slug,
            [
                {
                    "title": "Elevation",
                    "elements": [
                        {"type": "line", "x1": 0, "y1": 200, "x2": 200, "y2": 200, "role": "floor"},
                        {"type": "line", "x1": 0, "y1": 40, "x2": 200, "y2": 40, "role": "wall"},
                        {"type": "rect", "x": 20, "y": 142.5, "w": 60, "h": 57.5, "role": "cabinet"},
                    ],
                }
            ],
        )
        generated = self.store.generate_3d_from_sketches(slug, default_depth_in=24.0)
        types = [p["type"] for p in generated["model"]["parts"]]
        self.assertIn("Floor", types)
        self.assertIn("Wall", types)
        self.assertIn("Cabinet Carcass", types)
        self.assertIn("Faceframe", types)
        self.assertIn("Countertop", types)
        floor = next(part for part in generated["model"]["parts"] if part["type"] == "Floor")
        wall = next(part for part in generated["model"]["parts"] if part["type"] == "Wall")
        self.assertEqual(floor["height"], 4.0)
        self.assertEqual(wall["length"], 4.0)
        self.assertEqual(wall["height"], 96.0)

    def test_generate_3d_adds_default_floor_for_base_cabinets(self) -> None:
        created = self.store.create_project("Default Floor", units="in")
        slug = created["project"]["slug"]

        self.store.save_sketches(
            slug,
            [{
                "title": "Elevation",
                "elements": [
                    {"type": "rect", "x": 20, "y": 142.5, "w": 60, "h": 57.5, "role": "cabinet"},
                ],
            }],
        )
        generated = self.store.generate_3d_from_sketches(slug, default_depth_in=24.0)
        floors = [part for part in generated["model"]["parts"] if part["type"] == "Floor"]

        self.assertEqual(len(floors), 1)
        self.assertEqual(floors[0]["height"], 4.0)
        self.assertEqual(floors[0]["x"], 12.0)
        self.assertEqual(floors[0]["width"], 36.0)
        self.assertEqual(floors[0]["z"], -24.0)
        self.assertEqual(floors[0]["length"], 48.0)

    def test_generate_3d_uses_walls_attached_to_base_cabinet(self) -> None:
        created = self.store.create_project("Cabinet Walls", units="in")
        slug = created["project"]["slug"]

        self.store.save_sketches(
            slug,
            [{
                "title": "Elevation",
                "elements": [{
                    "type": "rect",
                    "x": 20,
                    "y": 142.5,
                    "w": 60,
                    "h": 57.5,
                    "role": "cabinet",
                    "cabinetType": "base_doors",
                    "leftWall": {"heightIn": 96},
                    "rightWall": {"heightIn": 96},
                }],
            }],
        )
        generated = self.store.generate_3d_from_sketches(slug, default_depth_in=24.0)
        walls = [part for part in generated["model"]["parts"] if part["type"] == "Wall"]

        self.assertEqual(len(walls), 2)
        self.assertTrue(all(wall["height"] == 96.0 for wall in walls))
        left_wall = min(walls, key=lambda wall: wall["x"])
        right_wall = max(walls, key=lambda wall: wall["x"])
        self.assertEqual(left_wall["x"] + left_wall["width"], 12.0)
        self.assertEqual(right_wall["x"], 48.0)
        self.assertTrue(all(wall["length"] == 24.0 for wall in walls))

    def test_generate_3d_places_vertical_line_walls_outside_cabinet_run(self) -> None:
        created = self.store.create_project("Wall Clearance", units="in")
        slug = created["project"]["slug"]

        self.store.save_sketches(
            slug,
            [{
                "title": "Elevation",
                "elements": [
                    {"type": "rect", "x": 60, "y": 20, "w": 60, "h": 57.5, "role": "cabinet"},
                    {"type": "line", "x1": 60, "y1": 20, "x2": 60, "y2": 77.5, "role": "wall"},
                    {"type": "line", "x1": 120, "y1": 20, "x2": 120, "y2": 77.5, "role": "wall"},
                ],
            }],
        )
        generated = self.store.generate_3d_from_sketches(slug, default_depth_in=24.0)
        walls = [part for part in generated["model"]["parts"] if part["type"] == "Wall"]
        cabinet = next(part for part in generated["model"]["parts"] if part["type"] == "Cabinet Carcass")

        self.assertEqual(len(walls), 2)
        left_wall = min(walls, key=lambda part: part["x"])
        right_wall = max(walls, key=lambda part: part["x"])
        left_faceframe = next(
            part
            for part in generated["model"]["parts"]
            if part["type"] == "Faceframe" and part["name"].endswith("_Faceframe_Left")
        )
        left_carcass = next(
            part
            for part in generated["model"]["parts"]
            if part["type"] == "Cabinet Carcass" and part["name"].endswith("_Side_Left")
        )
        self.assertEqual(left_wall["x"] + left_wall["width"], left_carcass["x"])
        self.assertLess(left_faceframe["x"], left_carcass["x"])
        right_faceframe = next(
            part
            for part in generated["model"]["parts"]
            if part["type"] == "Faceframe" and part["name"].endswith("_Faceframe_Right")
        )
        right_carcass = next(
            part
            for part in generated["model"]["parts"]
            if part["type"] == "Cabinet Carcass" and part["name"].endswith("_Side_Right")
        )
        self.assertEqual(right_wall["x"], right_carcass["x"] + right_carcass["width"])
        self.assertLess(right_faceframe["x"], right_wall["x"])
        self.assertTrue(all(wall["length"] == 4.0 for wall in walls))
        self.assertTrue(all(wall["z"] == -4.0 for wall in walls))

    def test_base_cabinet_doors_stay_within_carcass(self) -> None:
        created = self.store.create_project("Door Cabinet", units="in")
        slug = created["project"]["slug"]
        self.store.save_sketches(
            slug,
            [{
                "title": "Door Cabinet",
                "elements": [{
                    "type": "rect",
                    "x": 20,
                    "y": 20,
                    "w": 66,
                    "h": 80,
                    "cabinetType": "base_doors",
                }],
            }],
        )

        generated = self.store.generate_3d_from_sketches(slug)
        parts = generated["model"]["parts"]
        carcass = next(part for part in parts if part["name"] == "Cabinet_01_Side_Left")
        doors = [part for part in parts if part["type"] == "Door"]

        self.assertEqual(len(doors), 2)
        for door in doors:
            self.assertGreaterEqual(door["y"], carcass["y"])
            self.assertLessEqual(door["y"] + door["height"], carcass["y"] + carcass["height"])

    def test_generate_3d_expands_unequal_cabinet_run_sections(self) -> None:
        created = self.store.create_project("Cabinet Run", units="in")
        slug = created["project"]["slug"]
        self.store.save_sketches(
            slug,
            [{
                "title": "Base Run",
                "elements": [{
                    "type": "rect",
                    "x": 20,
                    "y": 20,
                    "w": 120,
                    "h": 57.5,
                    "name": "Kitchen Base Run",
                    "role": "cabinet",
                    "cabinetSections": [
                        {"widthRatio": 0.25, "cabinetType": "base_doors"},
                        {"widthRatio": 0.75, "cabinetType": "drawer_3"},
                    ],
                }],
            }],
        )

        generated = self.store.generate_3d_from_sketches(slug, default_depth_in=24.0)
        toe_kicks = [
            part for part in generated["model"]["parts"]
            if part["type"] == "Toe Kick"
        ]
        self.assertEqual(len(toe_kicks), 2)
        self.assertEqual([part["width"] for part in toe_kicks], [18.0, 54.0])
        self.assertTrue(all(part["assemblyName"] == "Kitchen Base Run" for part in generated["model"]["parts"]))

    def test_generate_3d_matches_faceframe_and_drawers_to_cabinet(self) -> None:
        created = self.store.create_project("Drawer Cabinet", units="in")
        slug = created["project"]["slug"]
        self.store.save_sketches(
            slug,
            [{
                "title": "Base Run",
                "elements": [{
                    "type": "rect",
                    "x": 20,
                    "y": 20,
                    "w": 66,
                    "h": 50,
                    "cabinetType": "drawer_3",
                }],
            }],
        )

        generated = self.store.generate_3d_from_sketches(slug)
        parts = generated["model"]["parts"]
        cabinet = next(part for part in parts if part["name"] == "Cabinet_01_Side_Left")
        faceframe_left = next(part for part in parts if part["name"] == "Cabinet_01_Faceframe_Left")
        faceframe_right = next(part for part in parts if part["name"] == "Cabinet_01_Faceframe_Right")
        rails = [part for part in parts if part["name"].startswith("Cabinet_01_Faceframe_Rail_")]
        drawers = [part for part in parts if part["name"].startswith("Cabinet_01_Drawer_")]

        self.assertEqual(cabinet["width"], 0.75)
        self.assertEqual(faceframe_left["x"], cabinet["x"] - 0.5)
        self.assertEqual(faceframe_left["y"], cabinet["y"])
        self.assertEqual(faceframe_left["height"], cabinet["height"])
        self.assertEqual(faceframe_right["x"] + faceframe_right["width"], cabinet["x"] + 39.6 + 0.5)
        self.assertEqual([rail["width"] for rail in rails], [36.6, 36.6, 36.6, 36.6])
        self.assertEqual([drawer["width"] for drawer in drawers], [40.6, 40.6, 40.6])

    def test_base_cabinet_uses_drawing_height_minus_toe_kick_for_faceframe(self) -> None:
        created = self.store.create_project("Tall Drawer Cabinet", units="in")
        slug = created["project"]["slug"]
        self.store.save_sketches(
            slug,
            [{
                "title": "Tall Cabinet",
                "elements": [{
                    "type": "rect",
                    "x": 20,
                    "y": 20,
                    "w": 66,
                    "h": 80,
                    "cabinetType": "drawer_3",
                }],
            }],
        )

        generated = self.store.generate_3d_from_sketches(slug)
        parts = generated["model"]["parts"]
        carcass = next(part for part in parts if part["name"] == "Cabinet_01_Side_Left")
        faceframe = next(part for part in parts if part["name"] == "Cabinet_01_Faceframe_Left")

        self.assertEqual(carcass["height"], 44)
        self.assertEqual(faceframe["y"], 4)
        self.assertEqual(faceframe["height"], carcass["height"])

    def test_generate_3d_uses_shared_three_inch_stile_between_cabinets(self) -> None:
        created = self.store.create_project("Cabinet Run", units="in")
        slug = created["project"]["slug"]
        self.store.save_sketches(
            slug,
            [{
                "title": "Base Run",
                "elements": [{
                    "type": "rect",
                    "x": 20,
                    "y": 20,
                    "w": 132,
                    "h": 50,
                    "cabinetSections": [
                        {"widthRatio": 0.5, "cabinetType": "drawer_3"},
                        {"widthRatio": 0.5, "cabinetType": "drawer_3"},
                    ],
                }],
            }],
        )

        generated = self.store.generate_3d_from_sketches(slug)
        parts = generated["model"]["parts"]
        shared_stiles = [part for part in parts if "Shared_Stile" in part["name"]]

        self.assertEqual(len(shared_stiles), 1)
        self.assertEqual(shared_stiles[0]["width"], 3.0)
        self.assertEqual(shared_stiles[0]["x"], 50.1)
        self.assertEqual(shared_stiles[0]["y"], 4)
        self.assertEqual(shared_stiles[0]["height"], 26)
        self.assertFalse(any(part["name"] == "Cabinet_01_Faceframe_Right" for part in parts))
        self.assertFalse(any(part["name"] == "Cabinet_02_Faceframe_Left" for part in parts))

    def test_generate_3d_preserves_matching_parts_when_multiple_parts_share_source(self) -> None:
        created = self.store.create_project("Preserve Drawer Parts", units="in")
        slug = created["project"]["slug"]
        saved = self.store.save_sketches(
            slug,
            [{
                "title": "Page 1",
                "elements": [{
                    "type": "rect",
                    "x": 20,
                    "y": 20,
                    "w": 66,
                    "h": 50,
                    "cabinetType": "drawer_3",
                }],
            }],
        )
        source_id = saved["pages"][0]["elements"][0]["id"]
        self.store.save_model(
            slug,
            {
                "parts": [
                    {
                        "id": "custom-toe-kick",
                        "sourceElementId": source_id,
                        "name": "Cabinet_01_Toe_Kick",
                        "type": "Toe Kick",
                        "x": 0,
                        "y": 0,
                        "z": 0,
                        "width": 39.6,
                        "height": 4,
                        "length": 21,
                        "material": "Hard Maple",
                        "notes": "Custom toe kick",
                    },
                    {
                        "id": "custom-drawer",
                        "sourceElementId": source_id,
                        "name": "Cabinet_01_Drawer_01_Front",
                        "type": "Drawer Front",
                        "x": 0,
                        "y": 0,
                        "z": 0,
                        "width": 40.6,
                        "height": 6.5,
                        "length": 0.75,
                        "material": "Hard Maple",
                        "notes": "Custom drawer",
                    },
                ]
            },
        )

        generated = self.store.generate_3d_from_sketches(slug)
        toe_kick = next(part for part in generated["model"]["parts"] if part["name"] == "Cabinet_01_Toe_Kick")
        drawer = next(part for part in generated["model"]["parts"] if part["name"] == "Cabinet_01_Drawer_01_Front")
        self.assertEqual(toe_kick["id"], "custom-toe-kick")
        self.assertEqual(toe_kick["material"], "Hard Maple")
        self.assertEqual(toe_kick["notes"], "Custom toe kick")
        self.assertEqual(drawer["id"], "custom-drawer")
        self.assertEqual(drawer["notes"], "Custom drawer")

    def test_generate_3d_preserves_manual_parts_and_part_customizations(self) -> None:
        created = self.store.create_project("Preserve 3D Edits", units="in")
        slug = created["project"]["slug"]

        saved = self.store.save_sketches(
            slug,
            [{"title": "Page 1", "elements": [{"type": "rect", "x": 20, "y": 20, "w": 60, "h": 57.5}]}],
        )
        source_id = saved["pages"][0]["elements"][0]["id"]
        self.store.save_model(
            slug,
            {
                "parts": [
                    {
                        "id": "generated-custom",
                        "sourceElementId": source_id,
                        "name": "My Cabinet",
                        "type": "Cabinet Box",
                        "x": 12,
                        "y": 0,
                        "z": 0,
                        "width": 36,
                        "length": 24,
                        "height": 30,
                        "material": "Hard Maple",
                        "color": "#123456",
                        "notes": "Keep this",
                    },
                    {
                        "id": "manual-part",
                        "name": "Manual Part",
                        "type": "Cabinet Box",
                        "x": 100,
                        "y": 0,
                        "z": 0,
                        "width": 12,
                        "length": 12,
                        "height": 12,
                        "material": "Birch Plywood",
                    },
                ]
            },
        )

        generated = self.store.generate_3d_from_sketches(slug)
        parts = generated["model"]["parts"]
        generated_cabinet = next(part for part in parts if part.get("sourceElementId") == source_id)
        manual_part = next(part for part in parts if part["id"] == "manual-part")

        self.assertEqual(generated_cabinet["id"], "generated-custom")
        self.assertEqual(generated_cabinet["name"], "My Cabinet")
        self.assertEqual(generated_cabinet["material"], "Hard Maple")
        self.assertEqual(generated_cabinet["notes"], "Keep this")
        self.assertEqual(generated_cabinet["width"], 36)
        self.assertEqual(manual_part["name"], "Manual Part")


if __name__ == "__main__":
    unittest.main()
