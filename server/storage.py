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

    def generate_3d_from_sketches(self, slug: str, default_depth_in: float = 24.0) -> dict[str, Any]:
        """Generate 3D cabinets, floor slabs, and walls from 2D front-elevation sketches."""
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
                cabinet_type = el.get("cabinetType", "base_doors")
                is_base_cabinet = cabinet_type in {
                    "base_doors",
                    "sink_base",
                    "drawer_3",
                    "drawer_4",
                }
                parts.append(
                    {
                        "id": str(uuid.uuid4()),
                        "sourceElementId": el.get("id"),
                        "name": f"Cabinet_{cab_idx:02d}",
                        "type": "Cabinet Box",
                        "x": x_in,
                        "y": y_in,
                        "z": 0.0,
                        "width": w_in,
                        "length": float(default_depth_in),
                        "height": 30.0 if is_base_cabinet else h_in,
                        "material": "Birch Plywood",
                        "color": "#e6cfa8",
                        "texture": "",
                        "notes": (
                            f"Generated from {page_title}; standard 24-inch-deep "
                            f"{cabinet_type.replace('_', ' ')} base cabinet"
                            if is_base_cabinet
                            else f"Generated from {page_title}"
                        ),
                    }
                )
                cab_idx += 1

        scene = {
            "schemaVersion": SCHEMA_VERSION,
            "assemblies": [],
            "parts": parts,
            "dimensions": [],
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
                cabinet_type = el.get("cabinetType", "base_doors")
                is_base_cabinet = cabinet_type in {
                    "base_doors",
                    "sink_base",
                    "drawer_3",
                    "drawer_4",
                }
                parts.append(
                    {
                        "id": str(uuid.uuid4()),
                        "sourceElementId": el.get("id"),
                        "name": f"Cabinet_{cab_idx:02d}",
                        "type": "Cabinet Box",
                        "x": x_in,
                        "y": y_in,
                        "z": 0.0,
                        "width": w_in,
                        "length": float(default_depth_in),
                        "height": 30.0 if is_base_cabinet else h_in,
                        "material": "Birch Plywood",
                        "color": "#e6cfa8",
                        "texture": "",
                        "notes": (
                            f"Generated from {page_title}; standard 24-inch-deep "
                            f"{cabinet_type.replace('_', ' ')} base cabinet"
                            if is_base_cabinet
                            else f"Generated from {page_title}"
                        ),
                    }
                )
                cab_idx += 1

        scene = {
            "schemaVersion": SCHEMA_VERSION,
            "assemblies": [],
            "parts": parts,
            "dimensions": [],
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
