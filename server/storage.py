"""Git-friendly folder/JSON project storage and command engine (FR-12..FR-18)."""

from __future__ import annotations

import copy
import json
import re
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

SCHEMA_VERSION = 1


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def slugify(name: str) -> str:
    """Convert a project name into a safe filesystem slug."""
    cleaned = re.sub(r"[^a-zA-Z0-9_-]+", "-", name.strip().lower()).strip("-_")
    return cleaned or f"job-{uuid.uuid4().hex[:8]}"


class ValidationError(ValueError):
    """Raised when an atomic command fails validation."""


class ProjectStore:
    """Manages local-first Git-friendly project folders under a root jobs directory."""

    def __init__(self, jobs_root: str | Path) -> None:
        self.jobs_root = Path(jobs_root)
        self.jobs_root.mkdir(parents=True, exist_ok=True)

    def _job_dir(self, slug: str) -> Path:
        if not re.fullmatch(r"[a-zA-Z0-9_-]+", slug):
            raise ValidationError(f"Invalid project slug: {slug!r}")
        return self.jobs_root / slug

    def _cabinet_parts(
        self,
        *,
        source_element_id: str,
        page_title: str,
        cabinet_number: int,
        cabinet_type: str,
        x: float,
        y: float,
        width: float,
        height: float,
        depth: float,
        upper_y_in: float = 0.0,
        assembly_name: str = "",
        shared_faceframe_left: bool = False,
        shared_faceframe_right: bool = False,
    ) -> list[dict[str, Any]]:
        """Build a cabinet assembly using the standards in Cabinet.md."""
        prefix = f"Cabinet_{cabinet_number:02d}"
        is_base = cabinet_type in {"base_doors", "sink_base", "drawer_3", "drawer_4", "open_shelf"}
        is_upper = cabinet_type == "upper_wall"
        assembly_height = height
        assembly_depth = 24.0 if is_base else (12.0 if cabinet_type == "upper_wall" else depth)
        panel_thickness = 0.75
        interior_width = width - (panel_thickness * 2)
        parts: list[dict[str, Any]] = []

        def add_part(name: str, part_type: str, px: float, py: float, pz: float,
                     pw: float, ph: float, pl: float, material: str, color: str,
                     notes: str) -> None:
            parts.append({
                "id": str(uuid.uuid4()),
                "sourceElementId": source_element_id,
                "assemblyName": assembly_name,
                "name": name,
                "type": part_type,
                "x": round(px, 3),
                "y": round(py + (upper_y_in if is_upper else 0.0), 3),
                "z": round(pz, 3),
                "width": round(pw, 3),
                "height": round(ph, 3),
                "length": round(pl, 3),
                "material": material,
                "color": color,
                "texture": "",
                "notes": notes,
            })

        if is_base:
            toe_kick_y = 0.0
            toe_kick_z = 3.0
            toe_kick_depth = max(0.0, assembly_depth - 3.0)
            add_part(
                f"{prefix}_Toe_Kick", "Toe Kick", x, toe_kick_y, toe_kick_z,
                width, 4.0, toe_kick_depth, "Birch Plywood", "#d9c49a",
                f"Generated from {page_title}; 4-inch toe kick, 3-inch front inset",
            )
            carcass_y = 4.0
            carcass_height = assembly_height - carcass_y
            add_part(
                f"{prefix}_Side_Left", "Cabinet Carcass", x, carcass_y, 0,
                panel_thickness, carcass_height, assembly_depth, "Birch Plywood", "#e6cfa8",
                "0.75-inch birch-ply cabinet side",
            )
            add_part(
                f"{prefix}_Side_Right", "Cabinet Carcass", x + width - panel_thickness, carcass_y, 0,
                panel_thickness, carcass_height, assembly_depth, "Birch Plywood", "#e6cfa8",
                "0.75-inch birch-ply cabinet side",
            )
            add_part(
                f"{prefix}_Bottom", "Cabinet Carcass", x + panel_thickness, carcass_y, 0,
                interior_width, panel_thickness, assembly_depth, "Birch Plywood", "#e6cfa8",
                "0.75-inch birch-ply cabinet bottom",
            )
            add_part(
                f"{prefix}_Top", "Cabinet Carcass", x + panel_thickness, assembly_height - panel_thickness, 0,
                interior_width, panel_thickness, assembly_depth, "Birch Plywood", "#e6cfa8",
                "0.75-inch birch-ply cabinet top",
            )
            add_part(
                f"{prefix}_Back", "Back Panel", x + panel_thickness, carcass_y, assembly_depth - 0.25,
                interior_width, carcass_height - panel_thickness, 0.25, "UV Finished Birch", "#f0eadb",
                "0.25-inch UV-finished birch back panel, inset 0.75 inch",
            )

            ff_x = x - 0.5
            ff_width = width + 1.0
            rail_h = 1.5
            stile_w = 1.5
            if shared_faceframe_left:
                add_part(
                    f"{prefix}_Faceframe_Shared_Stile", "Faceframe", x - 1.5, carcass_y, -0.75,
                    stile_w * 2, carcass_height, panel_thickness, "Hard Maple", "#d9b382",
                    "3-inch shared hard-maple stile between cabinets; sized to cabinet carcass",
                )
            else:
                add_part(
                    f"{prefix}_Faceframe_Left", "Faceframe", ff_x, carcass_y, -0.75,
                    stile_w, carcass_height, panel_thickness, "Hard Maple", "#d9b382",
                    "Hard-maple stile; 0.5-inch scribe allowance; sized to cabinet carcass",
                )
            if not shared_faceframe_right:
                add_part(
                    f"{prefix}_Faceframe_Right", "Faceframe", x + width - stile_w + 0.5, carcass_y, -0.75,
                    stile_w, carcass_height, panel_thickness, "Hard Maple", "#d9b382",
                    "Hard-maple stile; 0.5-inch scribe allowance; sized to cabinet carcass",
                )
            for rail_name, rail_y in (
                ("Bottom", carcass_y),
                ("Middle_01", carcass_y + 10.125),
                ("Middle_02", carcass_y + 21),
                ("Top", carcass_y + carcass_height - rail_h),
            ):
                add_part(
                    f"{prefix}_Faceframe_Rail_{rail_name}", "Faceframe",
                    x + stile_w, rail_y, -0.75,
                    max(0, width - (stile_w * 2)), rail_h, panel_thickness,
                    "Hard Maple", "#d9b382", "1.5-inch hard-maple faceframe rail",
                )

            add_part(
                f"{prefix}_Countertop", "Countertop", x, assembly_height, -2.25,
                width, 1.5, assembly_depth + 2.25, "White Oak", "#c9b58f",
                "1.5-inch countertop with 1.5-inch front overhang past the faceframe",
            )

            if cabinet_type in {"drawer_3", "drawer_4"}:
                drawer_count = 3 if cabinet_type == "drawer_3" else 4
                opening_top = assembly_height - rail_h
                opening_bottom = carcass_y + rail_h
                opening_height = max(1, (opening_top - opening_bottom) / drawer_count)
                for drawer_idx in range(drawer_count):
                    front_y = opening_bottom + (drawer_idx * opening_height)
                    add_part(
                        f"{prefix}_Drawer_{drawer_idx + 1:02d}_Front", "Drawer Front",
                        x - 0.5, front_y, -1.25,
                        width + 1.0, max(1, opening_height - 0.25), 0.75,
                        "Hard Maple", "#d9b382",
                        "Drawer front with 1-inch overhang",
                    )
            elif cabinet_type == "open_shelf":
                add_part(
                    f"{prefix}_Shelf_01", "Shelf", x + panel_thickness, 14.25, 0,
                    interior_width, 0.75, assembly_depth, "Birch Plywood", "#e6cfa8",
                    "Adjustable-style open shelf",
                )
            else:
                add_part(
                    f"{prefix}_Door_Left", "Door", x - 0.5, carcass_y + rail_h, -1.25,
                    width / 2 + 0.25, carcass_height - (rail_h * 2), 0.75,
                    "Hard Maple", "#d9b382", "Full-overlay door",
                )
                add_part(
                    f"{prefix}_Door_Right", "Door", x + width / 2 - 0.25, carcass_y + rail_h, -1.25,
                    width / 2 + 0.75, carcass_height - (rail_h * 2), 0.75,
                    "Hard Maple", "#d9b382", "Full-overlay door",
                )
        else:
            carcass_y = 0.0
            depth_offset = max(0.0, depth - assembly_depth) if is_upper else 0.0
            add_part(
                f"{prefix}_Side_Left", "Cabinet Carcass", x, carcass_y, depth_offset,
                panel_thickness, assembly_height, assembly_depth, "Birch Plywood", "#e6cfa8",
                "0.75-inch birch-ply cabinet side",
            )
            add_part(
                f"{prefix}_Side_Right", "Cabinet Carcass", x + width - panel_thickness, carcass_y, depth_offset,
                panel_thickness, assembly_height, assembly_depth, "Birch Plywood", "#e6cfa8",
                "0.75-inch birch-ply cabinet side",
            )
            add_part(
                f"{prefix}_Top", "Cabinet Carcass", x + panel_thickness, assembly_height - panel_thickness, depth_offset,
                interior_width, panel_thickness, assembly_depth, "Birch Plywood", "#e6cfa8",
                "0.75-inch birch-ply cabinet top",
            )
            add_part(
                f"{prefix}_Bottom", "Cabinet Carcass", x + panel_thickness, 0, depth_offset,
                interior_width, panel_thickness, assembly_depth, "Birch Plywood", "#e6cfa8",
                "0.75-inch birch-ply cabinet bottom",
            )
            add_part(
                f"{prefix}_Back", "Back Panel", x + panel_thickness, panel_thickness,
                depth_offset + assembly_depth - 0.25, interior_width, assembly_height - panel_thickness,
                0.25, "UV Finished Birch", "#f0eadb", "0.25-inch UV-finished birch back panel",
            )
            add_part(
                f"{prefix}_Door_Left", "Door", x - 0.5, 0, depth_offset - 0.75,
                width / 2 + 0.25, assembly_height, 0.75,
                "Hard Maple", "#d9b382", "Full-overlay upper cabinet door",
            )
            add_part(
                f"{prefix}_Door_Right", "Door", x + width / 2 - 0.25, 0, depth_offset - 0.75,
                width / 2 + 0.75, assembly_height, 0.75,
                "Hard Maple", "#d9b382", "Full-overlay upper cabinet door",
            )

        return parts

    def list_projects(self) -> list[dict[str, Any]]:
        """Return metadata summaries for all valid project folders."""
        projects: list[dict[str, Any]] = []
        for entry in sorted(self.jobs_root.iterdir()):
            meta_path = entry / "project.json"
            if not entry.is_dir() or not meta_path.exists():
                continue
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            sketches_dir = entry / "sketches"
            page_count = len(list(sketches_dir.glob("page-*.json"))) if sketches_dir.exists() else 0
            projects.append(
                {
                    "id": meta["id"],
                    "slug": meta["slug"],
                    "name": meta["name"],
                    "units": meta.get("units", "in"),
                    "pageCount": page_count,
                    "updatedAt": meta.get("updatedAt", meta.get("createdAt")),
                    "path": str(entry),
                }
            )
        projects.sort(key=lambda p: p.get("updatedAt") or "", reverse=True)
        return projects

    def create_project(self, name: str, units: str = "in") -> dict[str, Any]:
        """Create a new Git-friendly project folder with initial files."""
        clean_name = name.strip()
        if not clean_name:
            raise ValidationError("Project name cannot be empty.")
        if units not in ("in", "ft", "mm", "cm"):
            raise ValidationError(f"Unsupported unit: {units!r}")

        base_slug = slugify(clean_name)
        slug = base_slug
        counter = 2
        while self._job_dir(slug).exists():
            slug = f"{base_slug}-{counter}"
            counter += 1

        job_dir = self._job_dir(slug)
        (job_dir / "sketches").mkdir(parents=True, exist_ok=True)
        (job_dir / "model").mkdir(parents=True, exist_ok=True)
        (job_dir / "history").mkdir(parents=True, exist_ok=True)

        now = _utc_now()
        project_id = str(uuid.uuid4())
        meta = {
            "schemaVersion": SCHEMA_VERSION,
            "id": project_id,
            "slug": slug,
            "name": clean_name,
            "units": units,
            "baseToUpperClearance": {
                "mode": "standard",
                "standardInches": 18,
                "customInches": None,
            },
            "createdAt": now,
            "updatedAt": now,
        }
        self._write_json(job_dir / "project.json", meta)

        page_1 = {
            "schemaVersion": SCHEMA_VERSION,
            "id": str(uuid.uuid4()),
            "pageNumber": 1,
            "title": "Page 1",
            "elements": [],
        }
        self._write_json(job_dir / "sketches" / "page-1.json", page_1)
        self._write_json(
            job_dir / "model" / "scene.json",
            {"schemaVersion": SCHEMA_VERSION, "assemblies": [], "parts": []},
        )
        self._write_json(
            job_dir / "materials-lock.json",
            {"schemaVersion": SCHEMA_VERSION, "materials": []},
        )
        (job_dir / "history" / "commands.jsonl").write_text("", encoding="utf-8")

        self._append_command(
            job_dir,
            {"type": "create_project", "projectId": project_id, "name": clean_name, "units": units},
        )
        return self.get_project(slug)

    def _generate_3d_from_sketches(self, slug: str, default_depth_in: float = 24.0) -> dict[str, Any]:
        """Generate 3D cabinets, floor slabs, and walls from 2D front-elevation sketches."""
        if default_depth_in <= 0:
            raise ValidationError("Default 3D cabinet depth must be greater than zero.")
        data = self.get_project(slug)
        px_to_in = 12.0 / 20.0  # 20 px = 1 ft = 12 in
        clearance_setting = data["project"].get("baseToUpperClearance") or {}
        clearance_mode = str(clearance_setting.get("mode") or "standard")
        if clearance_mode == "custom":
            try:
                upper_clearance_in = float(clearance_setting.get("customInches"))
            except (TypeError, ValueError):
                upper_clearance_in = 18.0
        else:
            upper_clearance_in = float(clearance_setting.get("standardInches", 18))
        upper_clearance_in = max(0.0, upper_clearance_in)

        rects: list[tuple[str, dict[str, Any]]] = []
        floor_lines: list[tuple[str, dict[str, Any]]] = []
        wall_lines: list[tuple[str, dict[str, Any]]] = []

        for page in data["pages"]:
            title = page.get("title", "Page")
            for el in page.get("elements", []):
                kind = el.get("type")
                role = el.get("role", "cabinet")
                if kind == "rect" and float(el.get("w", 0)) > 0 and float(el.get("h", 0)) > 0:
                    rects.append((title, el))
                elif kind == "line":
                    if role == "floor":
                        floor_lines.append((title, el))
                    elif role == "wall":
                        wall_lines.append((title, el))

        cabinet_x_ranges = [
            (
                float(el.get("x", 0)),
                float(el.get("x", 0)) + float(el.get("w", 0)),
            )
            for _, el in rects
            if el.get("role", "cabinet") == "cabinet"
        ]

        # Determine floor baseline Y in 2D canvas coordinates
        floor_y_candidates = [
            max(float(el.get("y1", 0)), float(el.get("y2", 0))) for _, el in floor_lines
        ] + [
            float(el.get("y", 0)) + float(el.get("h", 0))
            for _, el in rects
            if el.get("role", "cabinet") == "cabinet"
        ]
        baseline_y = max(floor_y_candidates, default=0.0)

        parts: list[dict[str, Any]] = []
        cab_idx = 1
        wall_idx = 1
        floor_idx = 1
        room_reference_thickness_in = 4.0

        base_cabinet_types = {
            "base_doors",
            "sink_base",
            "drawer_3",
            "drawer_4",
            "open_shelf",
        }

        def has_base_cabinet(el: dict[str, Any]) -> bool:
            cabinet_sections = el.get("cabinetSections")
            if isinstance(cabinet_sections, list) and cabinet_sections:
                return any(
                    section.get("cabinetType", "base_doors") in base_cabinet_types
                    for section in cabinet_sections
                )
            return el.get("cabinetType", "base_doors") in base_cabinet_types

        base_cabinets = [
            el
            for _, el in rects
            if el.get("role", "cabinet") == "cabinet" and has_base_cabinet(el)
        ]
        base_top_in = max(
            (
                round(float(el.get("h", 0)) * px_to_in, 2) + 1.5
                for el in base_cabinets
            ),
            default=36.0,
        )
        upper_bottom_y_in = base_top_in + upper_clearance_in

        for page_title, el in floor_lines:
            x1, x2 = float(el.get("x1", 0)), float(el.get("x2", 0))
            y1, y2 = float(el.get("y1", 0)), float(el.get("y2", 0))
            w_in = max(12.0, round(abs(x2 - x1) * px_to_in, 2))
            x_in = round(min(x1, x2) * px_to_in, 2)
            y_in = round((baseline_y - max(y1, y2)) * px_to_in, 2) - room_reference_thickness_in
            parts.append(
                {
                    "id": str(uuid.uuid4()),
                    "sourceElementId": el.get("id"),
                    "name": f"Floor_{floor_idx:02d}",
                    "type": "Floor",
                    "x": x_in,
                    "y": y_in,
                    "z": -float(default_depth_in),
                    "width": w_in,
                    "length": float(default_depth_in) * 2,
                    "height": room_reference_thickness_in,
                    "material": "Room Surface",
                    "color": "#d6c7b2",
                    "notes": f"Floor reference from {page_title}",
                }
            )
            floor_idx += 1

        if not floor_lines and base_cabinets:
            cabinet_left = min(float(el.get("x", 0)) for el in base_cabinets)
            cabinet_right = max(
                float(el.get("x", 0)) + float(el.get("w", 0))
                for el in base_cabinets
            )
            parts.append(
                {
                    "id": str(uuid.uuid4()),
                    "sourceElementId": base_cabinets[0].get("id"),
                    "name": f"Floor_{floor_idx:02d}",
                    "type": "Floor",
                    "x": round(cabinet_left * px_to_in, 2),
                    "y": -room_reference_thickness_in,
                    "z": -float(default_depth_in),
                    "width": round(max(12.0, cabinet_right - cabinet_left) * px_to_in, 2),
                    "length": float(default_depth_in) * 2,
                    "height": room_reference_thickness_in,
                    "material": "Room Surface",
                    "color": "#d6c7b2",
                    "notes": "Default floor for base cabinets",
                }
            )
            floor_idx += 1

        for page_title, el in wall_lines:
            x1, x2 = float(el.get("x1", 0)), float(el.get("x2", 0))
            y1, y2 = float(el.get("y1", 0)), float(el.get("y2", 0))
            dx_in = round(abs(x2 - x1) * px_to_in, 2)
            dy_in = round(abs(y2 - y1) * px_to_in, 2)
            # Horizontal wall line -> wall spanning width with standard 96" ceiling height;
            # Vertical wall line -> side wall spanning depth with line height
            is_vertical = abs(y2 - y1) > abs(x2 - x1)
            w_in = 4.0 if is_vertical else max(12.0, dx_in)
            h_in = 96.0
            l_in = 4.0
            x_in = round(min(x1, x2) * px_to_in, 2)
            if is_vertical and cabinet_x_ranges:
                wall_x = min(x1, x2)
                cabinet_left = min(left for left, _ in cabinet_x_ranges)
                cabinet_right = max(right for _, right in cabinet_x_ranges)
                if wall_x <= cabinet_left:
                    x_in = round(wall_x * px_to_in - w_in, 2)
                elif wall_x >= cabinet_right:
                    x_in = round(cabinet_right * px_to_in, 2)
            y_in = round((baseline_y - max(y1, y2)) * px_to_in, 2)
            z_in = -4.0
            parts.append(
                {
                    "id": str(uuid.uuid4()),
                    "sourceElementId": el.get("id"),
                    "name": f"Wall_{wall_idx:02d}",
                    "type": "Wall",
                    "x": x_in,
                    "y": y_in,
                    "z": z_in,
                    "width": w_in,
                    "length": l_in,
                    "height": h_in,
                    "material": "Room Surface",
                    "color": "#cbd5e1",
                    "notes": f"Wall reference from {page_title}",
                }
            )
            wall_idx += 1

        for page_title, el in rects:
            if el.get("role", "cabinet") != "cabinet":
                continue
            cabinet_sections = el.get("cabinetSections")
            if isinstance(cabinet_sections, list) and cabinet_sections:
                is_base_cabinet = any(
                    section.get("cabinetType", "base_doors") in base_cabinet_types
                    for section in cabinet_sections
                )
            else:
                is_base_cabinet = el.get("cabinetType", "base_doors") in base_cabinet_types
            if not is_base_cabinet:
                continue

            cabinet_x_in = round(float(el.get("x", 0)) * px_to_in, 2)
            cabinet_w_in = round(float(el.get("w", 0)) * px_to_in, 2)
            cabinet_y_in = round(
                (baseline_y - (float(el.get("y", 0)) + float(el.get("h", 0)))) * px_to_in,
                2,
            )
            for side in ("left", "right"):
                wall_config = el.get(f"{side}Wall")
                if not wall_config:
                    continue
                height_in = round(float(wall_config.get("heightIn", 96)), 2)
                wall_x_in = (
                    cabinet_x_in - room_reference_thickness_in
                    if side == "left"
                    else cabinet_x_in + cabinet_w_in
                )
                parts.append(
                    {
                        "id": str(uuid.uuid4()),
                        "sourceElementId": el.get("id"),
                        "name": f"Wall_{wall_idx:02d}",
                        "type": "Wall",
                        "x": wall_x_in,
                        "y": cabinet_y_in,
                        "z": -4.0,
                        "width": room_reference_thickness_in,
                        "length": float(default_depth_in),
                        "height": height_in,
                        "material": "Room Surface",
                        "color": "#cbd5e1",
                        "notes": f"{side.capitalize()} wall attached to cabinet from {page_title}",
                    }
                )
                wall_idx += 1

        for page_title, el in rects:
            role = el.get("role", "cabinet")
            w_in = round(float(el.get("w", 0)) * px_to_in, 2)
            h_in = round(float(el.get("h", 0)) * px_to_in, 2)
            x_in = round(float(el.get("x", 0)) * px_to_in, 2)
            y_in = round((baseline_y - (float(el.get("y", 0)) + float(el.get("h", 0)))) * px_to_in, 2)

            if role == "wall":
                parts.append(
                    {
                        "id": str(uuid.uuid4()),
                        "sourceElementId": el.get("id"),
                        "name": f"Wall_{wall_idx:02d}",
                        "type": "Wall",
                        "x": x_in,
                        "y": y_in,
                        "z": -4.0,
                        "width": w_in,
                        "length": 4.0,
                        "height": h_in,
                        "material": "Room Surface",
                        "color": "#cbd5e1",
                        "notes": f"Wall from {page_title}",
                    }
                )
                wall_idx += 1
            elif role == "floor":
                parts.append(
                    {
                        "id": str(uuid.uuid4()),
                        "sourceElementId": el.get("id"),
                        "name": f"Floor_{floor_idx:02d}",
                        "type": "Floor",
                        "x": x_in,
                        "y": y_in - room_reference_thickness_in,
                        "z": -4.0,
                        "width": w_in,
                        "length": max(60.0, float(default_depth_in) * 2.5),
                        "height": room_reference_thickness_in,
                        "material": "Room Surface",
                        "color": "#d6c7b2",
                        "notes": f"Floor from {page_title}",
                    }
                )
                floor_idx += 1
            else:
                cabinet_sections = el.get("cabinetSections")
                if not isinstance(cabinet_sections, list) or not cabinet_sections:
                    cabinet_sections = [{
                        "widthRatio": 1.0,
                        "cabinetType": el.get("cabinetType", "base_doors"),
                    }]

                valid_sections = []
                for section in cabinet_sections:
                    try:
                        width_ratio = float(section.get("widthRatio", 0))
                    except (TypeError, ValueError):
                        width_ratio = 0
                    if width_ratio > 0:
                        valid_sections.append((section, width_ratio))

                section_x = x_in
                for section_index, (section, width_ratio) in enumerate(valid_sections):
                    section_width = round(w_in * width_ratio, 2)
                    cabinet_type = str(section.get("cabinetType") or el.get("cabinetType") or "base_doors")
                    assembly_name = str(el.get("name") or "").strip()
                    parts.extend(
                        self._cabinet_parts(
                            source_element_id=str(el.get("id") or ""),
                            page_title=page_title,
                            cabinet_number=cab_idx,
                            cabinet_type=cabinet_type,
                            x=section_x,
                            y=y_in,
                            width=section_width,
                            height=h_in,
                            depth=float(default_depth_in),
                            upper_y_in=upper_bottom_y_in if cabinet_type == "upper_wall" else 0.0,
                            assembly_name=assembly_name,
                            shared_faceframe_left=section_index > 0,
                            shared_faceframe_right=section_index < len(valid_sections) - 1,
                        )
                    )
                    section_x += section_width
                    cab_idx += 1

        existing_model = data.get("model", {})
        existing_parts = existing_model.get("parts", [])
        existing_by_source_and_name: dict[tuple[str, str], dict[str, Any]] = {}
        existing_by_source_id: dict[str, list[dict[str, Any]]] = {}
        for part in existing_parts:
            source_id = str(part.get("sourceElementId") or "")
            if not source_id:
                continue
            existing_by_source_and_name[(source_id, str(part.get("name") or ""))] = part
            existing_by_source_id.setdefault(source_id, []).append(part)
        manual_parts = [
            copy.deepcopy(part)
            for part in existing_parts
            if not part.get("sourceElementId")
        ]
        for part in parts:
            source_id = str(part.get("sourceElementId") or "")
            existing_part = existing_by_source_and_name.get((source_id, str(part.get("name") or "")))
            if existing_part is None:
                source_parts = existing_by_source_id.get(source_id, [])
                if len(source_parts) == 1:
                    existing_part = source_parts[0]
            if not existing_part:
                continue
            part["id"] = existing_part["id"]
            for field in ("name", "material", "color", "texture", "notes"):
                if field in existing_part:
                    part[field] = copy.deepcopy(existing_part[field])

        scene = {
            "schemaVersion": SCHEMA_VERSION,
            "assemblies": existing_model.get("assemblies", []),
            "parts": [*parts, *manual_parts],
            "dimensions": existing_model.get("dimensions", []),
        }
        return self.save_model(slug, scene, command_note="generate_3d_from_sketches")

    def save_model(self, slug: str, model: dict[str, Any], command_note: str = "save_model") -> dict[str, Any]:
        """Atomically validate and save 3D model scene to model/scene.json."""
        job_dir = self._job_dir(slug)
        meta_path = job_dir / "project.json"
        if not meta_path.exists():
            raise FileNotFoundError(f"Project not found: {slug}")
        if not isinstance(model, dict):
            raise ValidationError("Model payload must be an object.")

        raw_parts = model.get("parts", [])
        if not isinstance(raw_parts, list):
            raise ValidationError("Model parts must be a list.")

        clean_parts: list[dict[str, Any]] = []
        for idx, p in enumerate(raw_parts, start=1):
            if not isinstance(p, dict):
                raise ValidationError("3D part must be an object.")
            w = float(p.get("width", 0))
            l = float(p.get("length", 0))
            h = float(p.get("height", 0))
            if w <= 0 or l <= 0 or h <= 0:
                raise ValidationError(f"Part {idx} width, length, and height must be greater than zero.")
            clean = copy.deepcopy(p)
            clean["id"] = str(clean.get("id") or uuid.uuid4())
            clean["name"] = str(clean.get("name") or f"Part_{idx:02d}").strip()
            clean["width"] = w
            clean["length"] = l
            clean["height"] = h
            clean["x"] = float(clean.get("x", 0))
            clean["y"] = float(clean.get("y", 0))
            clean["z"] = float(clean.get("z", 0))
            if clean.get("material") == "Hard Maple":
                clean["texture"] = "hard-maple"
            elif clean.get("material") == "Rift-Sawn White Oak":
                clean["texture"] = "rift-sawn-white-oak"
            clean_parts.append(clean)

        clean_scene = {
            "schemaVersion": SCHEMA_VERSION,
            "assemblies": model.get("assemblies", []),
            "parts": clean_parts,
            "dimensions": model.get("dimensions", []),
        }

        model_dir = job_dir / "model"
        model_dir.mkdir(parents=True, exist_ok=True)
        model_path = model_dir / "scene.json"
        self._write_json(model_path, clean_scene)

        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        meta["updatedAt"] = _utc_now()
        self._write_json(meta_path, meta)

        self._append_command(
            job_dir,
            {"type": command_note, "partCount": len(clean_parts)},
        )
        return self.get_project(slug)

    def get_project(self, slug: str) -> dict[str, Any]:
        """Load project metadata, sketch pages, and 3D model scene."""
        job_dir = self._job_dir(slug)
        meta_path = job_dir / "project.json"
        if not meta_path.exists():
            raise FileNotFoundError(f"Project not found: {slug}")
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        pages = self._load_pages(job_dir)
        model_path = job_dir / "model" / "scene.json"
        model = (
            json.loads(model_path.read_text(encoding="utf-8"))
            if model_path.exists()
            else {"schemaVersion": SCHEMA_VERSION, "assemblies": [], "parts": [], "dimensions": []}
        )
        return {"project": meta, "pages": pages, "model": model}

    def update_project(self, slug: str, settings: dict[str, Any]) -> dict[str, Any]:
        """Update project-level modeling settings."""
        job_dir = self._job_dir(slug)
        meta_path = job_dir / "project.json"
        if not meta_path.exists():
            raise FileNotFoundError(f"Project not found: {slug}")
        meta = json.loads(meta_path.read_text(encoding="utf-8"))

        if "baseToUpperClearance" in settings:
            raw_setting = settings["baseToUpperClearance"]
            if not isinstance(raw_setting, dict):
                raise ValidationError("Base-to-upper clearance must be an object.")
            mode = str(raw_setting.get("mode") or "standard")
            if mode not in ("standard", "custom"):
                raise ValidationError("Base-to-upper clearance mode must be standard or custom.")
            standard_inches = float(raw_setting.get("standardInches", 18))
            if standard_inches < 0:
                raise ValidationError("Standard base-to-upper clearance cannot be negative.")
            custom_inches = raw_setting.get("customInches")
            if mode == "custom":
                try:
                    custom_inches = float(custom_inches)
                except (TypeError, ValueError):
                    raise ValidationError("Custom base-to-upper clearance is required.")
                if custom_inches < 0:
                    raise ValidationError("Custom base-to-upper clearance cannot be negative.")
            else:
                custom_inches = None
            meta["baseToUpperClearance"] = {
                "mode": mode,
                "standardInches": standard_inches,
                "customInches": custom_inches,
            }

        meta["updatedAt"] = _utc_now()
        self._write_json(meta_path, meta)
        self._append_command(job_dir, {"type": "update_project", "settings": settings})
        return self.get_project(slug)

    def save_sketches(self, slug: str, pages: list[dict[str, Any]], command_note: str = "save_sketches") -> dict[str, Any]:
        """Atomically validate and save sketch pages back to the project folder."""
        job_dir = self._job_dir(slug)
        meta_path = job_dir / "project.json"
        if not meta_path.exists():
            raise FileNotFoundError(f"Project not found: {slug}")
        if not isinstance(pages, list) or len(pages) == 0:
            raise ValidationError("At least one sketch page is required.")

        validated_pages: list[dict[str, Any]] = []
        for idx, raw_page in enumerate(pages, start=1):
            validated_pages.append(self._validate_page(raw_page, idx))

        # Snapshot existing pages for rollback on unexpected write failure
        sketches_dir = job_dir / "sketches"
        sketches_dir.mkdir(parents=True, exist_ok=True)
        backup = {p.name: p.read_text(encoding="utf-8") for p in sketches_dir.glob("page-*.json")}

        try:
            for existing in sketches_dir.glob("page-*.json"):
                existing.unlink()
            for idx, page in enumerate(validated_pages, start=1):
                self._write_json(sketches_dir / f"page-{idx}.json", page)

            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            meta["updatedAt"] = _utc_now()
            self._write_json(meta_path, meta)

            self._append_command(
                job_dir,
                {
                    "type": command_note,
                    "pageCount": len(validated_pages),
                    "elementCount": sum(len(p["elements"]) for p in validated_pages),
                },
            )
        except Exception:
            # Rollback sketch files if anything fails mid-write
            for existing in sketches_dir.glob("page-*.json"):
                existing.unlink()
            for fname, content in backup.items():
                (sketches_dir / fname).write_text(content, encoding="utf-8")
            raise

        return self.get_project(slug)

    def generate_3d_from_sketches(self, slug: str, default_depth_in: float = 24.0) -> dict[str, Any]:
        """Generate 3D cabinets, floor slabs, and walls from 2D front-elevation sketches."""
        return self._generate_3d_from_sketches(slug, default_depth_in)
        if default_depth_in <= 0:
            raise ValidationError("Default 3D cabinet depth must be greater than zero.")
        data = self.get_project(slug)
        px_to_in = 12.0 / 20.0  # 20 px = 1 ft = 12 in

        rects: list[tuple[str, dict[str, Any]]] = []
        floor_lines: list[tuple[str, dict[str, Any]]] = []
        wall_lines: list[tuple[str, dict[str, Any]]] = []

        for page in data["pages"]:
            title = page.get("title", "Page")
            for el in page.get("elements", []):
                kind = el.get("type")
                role = el.get("role", "cabinet")
                if kind == "rect" and float(el.get("w", 0)) > 0 and float(el.get("h", 0)) > 0:
                    rects.append((title, el))
                elif kind == "line":
                    if role == "floor":
                        floor_lines.append((title, el))
                    elif role == "wall":
                        wall_lines.append((title, el))

        # Determine floor baseline Y in 2D canvas coordinates
        floor_y_candidates = [
            max(float(el.get("y1", 0)), float(el.get("y2", 0))) for _, el in floor_lines
        ] + [
            float(el.get("y", 0)) + float(el.get("h", 0))
            for _, el in rects
            if el.get("role", "cabinet") == "cabinet"
        ]
        baseline_y = max(floor_y_candidates, default=0.0)

        parts: list[dict[str, Any]] = []
        cab_idx = 1
        wall_idx = 1
        floor_idx = 1

        for page_title, el in floor_lines:
            x1, x2 = float(el.get("x1", 0)), float(el.get("x2", 0))
            y1, y2 = float(el.get("y1", 0)), float(el.get("y2", 0))
            w_in = max(12.0, round(abs(x2 - x1) * px_to_in, 2))
            x_in = round(min(x1, x2) * px_to_in, 2)
            y_in = round((baseline_y - max(y1, y2)) * px_to_in, 2) - 1.0
            parts.append(
                {
                    "id": str(uuid.uuid4()),
                    "sourceElementId": el.get("id"),
                    "name": f"Floor_{floor_idx:02d}",
                    "type": "Floor",
                    "x": x_in,
                    "y": y_in,
                    "z": -4.0,
                    "width": w_in,
                    "length": max(60.0, float(default_depth_in) * 2.5),
                    "height": 1.0,
                    "material": "Room Surface",
                    "color": "#d6c7b2",
                    "notes": f"Floor reference from {page_title}",
                }
            )
            floor_idx += 1

        for page_title, el in wall_lines:
            x1, x2 = float(el.get("x1", 0)), float(el.get("x2", 0))
            y1, y2 = float(el.get("y1", 0)), float(el.get("y2", 0))
            dx_in = round(abs(x2 - x1) * px_to_in, 2)
            dy_in = round(abs(y2 - y1) * px_to_in, 2)
            # Horizontal wall line -> wall spanning width with standard 96" ceiling height;
            # Vertical wall line -> side wall spanning depth with line height
            is_vertical = abs(y2 - y1) > abs(x2 - x1)
            w_in = 4.0 if is_vertical else max(12.0, dx_in)
            h_in = max(24.0, dy_in) if is_vertical else 96.0
            l_in = max(48.0, float(default_depth_in) + 8.0) if is_vertical else 4.0
            x_in = round(min(x1, x2) * px_to_in, 2)
            y_in = round((baseline_y - max(y1, y2)) * px_to_in, 2)
            z_in = 0.0 if is_vertical else -4.0
            parts.append(
                {
                    "id": str(uuid.uuid4()),
                    "sourceElementId": el.get("id"),
                    "name": f"Wall_{wall_idx:02d}",
                    "type": "Wall",
                    "x": x_in,
                    "y": y_in,
                    "z": z_in,
                    "width": w_in,
                    "length": l_in,
                    "height": h_in,
                    "material": "Room Surface",
                    "color": "#cbd5e1",
                    "notes": f"Wall reference from {page_title}",
                }
            )
            wall_idx += 1

        for page_title, el in rects:
            role = el.get("role", "cabinet")
            w_in = round(float(el.get("w", 0)) * px_to_in, 2)
            h_in = round(float(el.get("h", 0)) * px_to_in, 2)
            x_in = round(float(el.get("x", 0)) * px_to_in, 2)
            y_in = round((baseline_y - (float(el.get("y", 0)) + float(el.get("h", 0)))) * px_to_in, 2)

            if role == "wall":
                parts.append(
                    {
                        "id": str(uuid.uuid4()),
                        "sourceElementId": el.get("id"),
                        "name": f"Wall_{wall_idx:02d}",
                        "type": "Wall",
                        "x": x_in,
                        "y": y_in,
                        "z": -4.0,
                        "width": w_in,
                        "length": 4.0,
                        "height": h_in,
                        "material": "Room Surface",
                        "color": "#cbd5e1",
                        "notes": f"Wall from {page_title}",
                    }
                )
                wall_idx += 1
            elif role == "floor":
                parts.append(
                    {
                        "id": str(uuid.uuid4()),
                        "sourceElementId": el.get("id"),
                        "name": f"Floor_{floor_idx:02d}",
                        "type": "Floor",
                        "x": x_in,
                        "y": y_in - 1.0,
                        "z": -4.0,
                        "width": w_in,
                        "length": max(60.0, float(default_depth_in) * 2.5),
                        "height": max(1.0, h_in),
                        "material": "Room Surface",
                        "color": "#d6c7b2",
                        "notes": f"Floor from {page_title}",
                    }
                )
                floor_idx += 1
            else:
                cabinet_sections = el.get("cabinetSections")
                if not isinstance(cabinet_sections, list) or not cabinet_sections:
                    cabinet_sections = [{
                        "widthRatio": 1.0,
                        "cabinetType": el.get("cabinetType", "base_doors"),
                    }]

                section_x = x_in
                for section in cabinet_sections:
                    try:
                        width_ratio = float(section.get("widthRatio", 0))
                    except (TypeError, ValueError):
                        width_ratio = 0
                    if width_ratio <= 0:
                        continue
                    section_width = round(w_in * width_ratio, 2)
                    cabinet_type = str(section.get("cabinetType") or el.get("cabinetType") or "base_doors")
                    parts.extend(
                        self._cabinet_parts(
                            source_element_id=str(el.get("id") or ""),
                            page_title=page_title,
                            cabinet_number=cab_idx,
                            cabinet_type=cabinet_type,
                            x=section_x,
                            y=y_in,
                            width=section_width,
                            height=h_in,
                            depth=float(default_depth_in),
                        )
                    )
                    section_x += section_width
                    cab_idx += 1

        existing_model = data.get("model", {})
        existing_parts = existing_model.get("parts", [])
        existing_by_source_id = {
            str(part.get("sourceElementId")): part
            for part in existing_parts
            if part.get("sourceElementId")
        }
        manual_parts = [
            copy.deepcopy(part)
            for part in existing_parts
            if not part.get("sourceElementId")
        ]

        preserved_sources: set[str] = set()
        for part in parts:
            source_id = str(part.get("sourceElementId") or "")
            existing_part = existing_by_source_id.get(source_id)
            if not existing_part or source_id in preserved_sources:
                continue
            part["id"] = existing_part["id"]
            for field in ("name", "material", "color", "texture", "notes"):
                if field in existing_part:
                    part[field] = copy.deepcopy(existing_part[field])
            preserved_sources.add(source_id)

        scene = {
            "schemaVersion": SCHEMA_VERSION,
            "assemblies": existing_model.get("assemblies", []),
            "parts": [*parts, *manual_parts],
            "dimensions": existing_model.get("dimensions", []),
        }
        return self.save_model(slug, scene, command_note="generate_3d_from_sketches")

    def save_model(self, slug: str, model: dict[str, Any], command_note: str = "save_model") -> dict[str, Any]:
        """Atomically validate and save 3D model scene to model/scene.json."""
        job_dir = self._job_dir(slug)
        meta_path = job_dir / "project.json"
        if not meta_path.exists():
            raise FileNotFoundError(f"Project not found: {slug}")
        if not isinstance(model, dict):
            raise ValidationError("Model payload must be an object.")

        raw_parts = model.get("parts", [])
        if not isinstance(raw_parts, list):
            raise ValidationError("Model parts must be a list.")

        clean_parts: list[dict[str, Any]] = []
        for idx, p in enumerate(raw_parts, start=1):
            if not isinstance(p, dict):
                raise ValidationError("3D part must be an object.")
            w = float(p.get("width", 0))
            l = float(p.get("length", 0))
            h = float(p.get("height", 0))
            if w <= 0 or l <= 0 or h <= 0:
                raise ValidationError(f"Part {idx} width, length, and height must be greater than zero.")
            clean = copy.deepcopy(p)
            clean["id"] = str(clean.get("id") or uuid.uuid4())
            clean["name"] = str(clean.get("name") or f"Part_{idx:02d}").strip()
            clean["width"] = w
            clean["length"] = l
            clean["height"] = h
            clean["x"] = float(clean.get("x", 0))
            clean["y"] = float(clean.get("y", 0))
            clean["z"] = float(clean.get("z", 0))
            if clean.get("material") == "Hard Maple":
                clean["texture"] = "hard-maple"
            elif clean.get("material") == "Rift-Sawn White Oak":
                clean["texture"] = "rift-sawn-white-oak"
            clean_parts.append(clean)

        clean_scene = {
            "schemaVersion": SCHEMA_VERSION,
            "assemblies": model.get("assemblies", []),
            "parts": clean_parts,
            "dimensions": model.get("dimensions", []),
        }

        model_dir = job_dir / "model"
        model_dir.mkdir(parents=True, exist_ok=True)
        model_path = model_dir / "scene.json"
        self._write_json(model_path, clean_scene)

        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        meta["updatedAt"] = _utc_now()
        self._write_json(meta_path, meta)

        self._append_command(
            job_dir,
            {"type": command_note, "partCount": len(clean_parts)},
        )
        return self.get_project(slug)

    def _validate_page(self, raw_page: dict[str, Any], page_number: int) -> dict[str, Any]:
        if not isinstance(raw_page, dict):
            raise ValidationError("Sketch page must be an object.")
        title = str(raw_page.get("title") or f"Page {page_number}").strip()
        elements = raw_page.get("elements", [])
        if not isinstance(elements, list):
            raise ValidationError(f"Page {page_number} elements must be a list.")

        clean_elements = []
        for el in elements:
            clean_elements.append(self._validate_element(el))

        return {
            "schemaVersion": SCHEMA_VERSION,
            "id": str(raw_page.get("id") or uuid.uuid4()),
            "pageNumber": page_number,
            "title": title,
            "elements": clean_elements,
        }

    def _validate_element(self, el: dict[str, Any]) -> dict[str, Any]:
        if not isinstance(el, dict):
            raise ValidationError("Sketch element must be an object.")
        kind = el.get("type")
        if kind not in ("line", "rect", "circle", "pen", "text", "note"):
            raise ValidationError(f"Unsupported sketch element type: {kind!r}")

        clean = copy.deepcopy(el)
        clean["id"] = str(clean.get("id") or uuid.uuid4())
        if kind == "circle":
            radius = float(clean.get("r", 0))
            if radius <= 0:
                raise ValidationError("Circle radius must be greater than zero.")
        elif kind == "rect":
            width = float(clean.get("w", 0))
            height = float(clean.get("h", 0))
            if width <= 0 or height <= 0:
                raise ValidationError("Rectangle width and height must be greater than zero.")
        return clean

    def _load_pages(self, job_dir: Path) -> list[dict[str, Any]]:
        sketches_dir = job_dir / "sketches"
        if not sketches_dir.exists():
            return []
        pages = []
        for path in sorted(sketches_dir.glob("page-*.json"), key=lambda p: p.name):
            pages.append(json.loads(path.read_text(encoding="utf-8")))
        pages.sort(key=lambda p: p.get("pageNumber", 0))
        return pages

    def _append_command(self, job_dir: Path, payload: dict[str, Any]) -> None:
        log_path = job_dir / "history" / "commands.jsonl"
        entry = {"timestamp": _utc_now(), **payload}
        with log_path.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(entry, sort_keys=True) + "\n")

    @staticmethod
    def _write_json(path: Path, data: Any) -> None:
        path.write_text(json.dumps(data, indent=2, sort_keys=False) + "\n", encoding="utf-8")
