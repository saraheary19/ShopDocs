# SketchUp Shop Documents

## Purpose

A standalone, local-first desktop application for designing wood cabinets and furniture—replacing SketchUp for shop workflows. Design projects in a 2D Draw.io-style sketcher, inspect them in 3D, generate a fabrication cut list with heuristic material layouts and a purchase checklist, and export a shop-ready Build Book in both printable **PDF** and offline **HTML** formats.

Both humans (via the custom UI) and AI agents (via a headless Command API / MCP) operate on the same underlying project data.

---

## Scope: v1 vs. v2

### v1 (Base Application)
- **Standalone Desktop App**: Local-first, 100% offline (no SketchUp dependency or extension UI).
- **2D Sketching**: Multi-page Draw.io-style canvas with lines, circles, freehand pen, dimensions, text, and notes.
- **3D Visualization**: Generated 3D model with standard orthographic views, zoom, measurement/dimensioning, colors/styling, full-project floor plan layout, and an adjustable exploded view for part inspection.
- **Materials & Hardware Catalog**: Cross-project catalog preloaded with common sheet goods, hardwoods, and typical cabinet fasteners/hardware.
- **Cut List & Heuristic Layout**: Deepest-part fabrication list with Cut/Built tracking, heuristic stock fitting (with configurable cut buffer and first-cut direction), and a categorized material buy list.
- **Build Book Export**: Offline HTML and printable PDF generated from the same validated project data.
- **Git-Friendly Storage & Agent API**: Folder/JSON project format, deterministic undo/redo, and headless MCP/CLI commands.

### Out of Scope / Deferred to v2
- **Joinery Build-Up (v2)**: Modeling and inspecting cabinet joinery (dadoes, back-panel grooves, shelf-pin dowels, biscuits, mortises, and cutaway section views) is deferred until the base application is complete.
- **Full Cut / Nesting Optimizer (v2)**: Advanced 2D guillotine nesting and 1D linear optimization are future capabilities; v1 uses heuristic fitting only.
- **Non-Goals**: Full mechanical CAD / NURBS surfacing / organic sculpting, photorealistic ray-traced rendering or animation, and multi-user real-time cloud collaboration.

---

## Target Users

- **Woodworkers / Cabinetmakers / Makers**: Mock up cabinets or shop fixtures, assign sheet goods/lumber/hardware, verify fit, track cuts, and print shop-ready build books.
- **AI Coding / Design Agents**: Programmatically generate, modify, validate, and inspect assemblies via structured tool calls (MCP/CLI) without driving the GUI.

---

## User Workflow & UI Screens

1. **Opening Page (Project Hub)**
   - View, create, and open projects (Jobs) stored in the local workspace.

2. **2D Sketch Workspace (Draw.io-style)**
   - Multi-page 2D drawing area saved back to the project.
   - Tools: lines, rectangles, circles, freehand pen (for shapes lines/rectangles/circles cannot easily capture), text, and design notes.
   - Supports setting explicit dimensions on geometry (e.g., `20 ft` line, `36 in × 34.5 in` rectangle width/height front elevation, or `20 ft` circle diameter), tagging lines/rectangles as **Floor** or **Wall** references for 3D generation, assigning a **Cabinet Type** preset (Base Doors, Sink Base, 3/4-Drawer Bank, Open Shelf, Tall Pantry, Upper Wall) to 2D rectangles without drawing internal doors/drawers, and dividing a cabinet rectangle into a configured number of equal or unequal cabinet sections with an explicit type and width for each section, single or multi-select (`Shift+Click` or drag-box) to move or delete multiple elements, erasing, clearing a single page, and clearing the sketch.

3. **3D Model View**
   - Generates and displays the 3D model from the 2D sketches with accurate colors and styling.
   - Standard views: Front, Back, Left, Right, Top, Bottom.
   - Interactive zoom, measurement tool, and 3D dimension annotations.

4. **Floor Plan Layout**
   - Full-project top and front layout views with overall dimensions for reference (e.g., viewing an entire kitchen run together).

5. **Exploded View**
   - Adjustable explosion slider to separate parts for inspection.
   - Clicking any piece displays part details: finished dimensions, material, 2D part view, and notes. *(Joinery-specific notes and cutaway section views are deferred to v2.)*

6. **Cut List (Fabrication Part List)**
   - Lists every individual part to cut plus assumed assembly fasteners/hardware.
   - **Hierarchy & Grouping**: Deepest nested groups/components appear as parts, grouped under their parent assembly (e.g., each cabinet's parts grouped together).
   - **Top Navigation Filters**: Filter by part type (Cabinet Boxes, Drawers, Doors, etc.) for batch cutting.
   - **Fields**: Part name/ID, parent assembly, dimensions (`W × L × Thickness` in consistent units), assigned catalog material, quantity, manufacturing notes (grain direction, edge treatment), and a **Cut / Built** progress toggle.
   - **Validation**: Pre-export validation summary flagging missing or inferred data.

7. **Heuristic Material Layout**
   - Visual representation of parts laid out on stock sheets/boards for shop cutting reference, explicitly labeled as **heuristic** (not optimized).
   - Configurable **first-cut direction** for plywood.
   - Selectable **cut buffer**: `none`, `1/8"`, `3/16"`, `1/4"`, or custom (default `1/8"`).
   - Legacy wrapped cut-buffer preferences are normalized on load; invalid saved values reset to `1/8"` with a non-blocking warning.

8. **Material Buy List (Purchase Checklist)**
   - Aggregates required materials across the project, grouped by catalog material and selected stock size.
   - **Stock Selection Heuristic**: Selects the narrowest configured board size or thinnest configured sheet size that accommodates each part.
   - Shows required amount (informational area/length) alongside suggested purchase units based on actual part-to-stock fit counts (catalog waste percentage is not applied to fit counts). Missing stock/yield rules are clearly flagged rather than implying guaranteed quantities.
   - Presented as a categorized purchase checklist: Plywood, Hardwood, Fasteners, Edge Banding, Handles/Hinges, etc.
   - **Proposed**: Optional configurable kerf, trim allowance, and waste allowance modifiers for purchase estimates.

9. **Build Book Export (PDF & HTML)**
   - Generates a printable **PDF** shop packet and an offline **HTML** companion (with local embedded/bundled images and assets) from the exact same validated project data so names, quantities, and dimensions always agree.
   - **Contents**: Project title, project-level notes, assembly overview, model views/saved camera views, part callouts linking drawings to the cut list, user-supplied assembly sequence, hardware list, and cut list.
   - **Safety Rules**: Never silently overwrite existing output files (prompt for destination or overwrite confirmation), and never silently save or modify the user's model to generate a report.

---

## Materials & Hardware Catalog

Users can add, edit, duplicate, and remove catalog entries, then assign them to parts across multiple projects. Project-specific part assignments and quantities never overwrite the shared catalog definition.

- **Preloaded Sheet Goods**:
  - **Birch Plywood**: `4 × 8 ft` sheets at `3/4"`, `1/2"`, and `1/4"` thicknesses.
- **Preloaded Hardwood / Lumber**:
  - **Hard Maple**, **Poplar**, and **White Oak**: `6 ft` boards at `4"`, `6"`, `8"`, `10"`, and `12"` widths × `1"` thickness.
- **Preloaded Cabinet Fasteners & Hardware** *(editable defaults for standard wood cabinetry)*:
  - Cabinet assembly screws (`#8 × 1-1/4"`, `#8 × 2-1/2"`)
  - Pocket-hole screws (`1-1/4"` coarse/fine)
  - Brad / pin nails (`18ga × 1-1/4"`)
  - Wood biscuits (`#20`) and alignment dowels (`8 mm`)
  - Edge banding (`3/4"` birch/maple/oak)
  - Concealed cabinet hinges, drawer slides, and pulls/handles
- **Catalog Rules**:
  - Material definitions include `name`, `type` (`sheet good`, `lumber`, `solid stock`, `hardware`), and optional multiple `stock sizes`.
  - Parts are assigned to a **material**, not to a specific stock size; stock sizes are used only for purchase estimation.
  - The material editor uses one shared stock-dimension unit selector (`in`, `ft`, `mm`, or `cm`) for length, width, and thickness. Purchase units are inferred from material type for new entries while preserving existing catalog values.

---

## AI Agent & Automation Interface

- **FR-12 (Headless Command API / MCP)**: Every mutating UI action maps 1:1 to a typed, serializable command (e.g., `create_component_def`, `place_instance`, `set_material`, `generate_layout`).
- **FR-13 (Stable Semantic IDs)**: Definitions, instances, assemblies, and materials expose persistent UUIDs/slugs—never fragile mesh/triangle indices.
- **FR-14 (Spatial Queries & Validation)**: Read-only tools for `list_parts`, `get_bounding_boxes`, `check_collisions`, `verify_sheet_fit`, and `get_cut_list`.
- **FR-15 (Atomic Transactions)**: Multi-step edits execute as a single undoable transaction that rolls back cleanly if any constraint fails (e.g., non-manifold geometry, negative thickness, part larger than stock sheet).
- **FR-16 (Headless Visual Verification)**: On-demand orthographic/isometric PNG renders so an agent can visually inspect proportions and grain orientation.

---

## Persistence & Technical Architecture

- **FR-17 (Git-Friendly Local-First Storage)**: Projects are saved as a structured folder containing versioned JSON files (2D sketches, 3D geometry/scene graph, metadata, material references, and command/undo history) designed for clean Git diffs and version control.
- **FR-18 (Deterministic Undo / Redo)**: Full deterministic undo/redo stack powered by the command log.
- **Frontend / Viewport**: TypeScript + React + Three.js (WebGPU with WebGL2 fallback).
- **Core Engine**: Headless Rust crate compiled to WASM (for UI/Tauri) and native binary (for CLI/MCP server), ensuring identical geometry and cut-list math for humans and agents.
- **Desktop Shell**: Tauri v2 (Linux, macOS, Windows) for low binary size and memory footprint.
- **Data Bridge**: Local IPC / HTTP / stdio MCP bridge.

### Non-Functional Requirements
- **Performance**: 60 FPS viewport interaction for assemblies up to 2,000 component instances; heuristic layout generation for 200 parts in under 500 ms via WASM/Rust worker.
- **Accuracy**: Dimensional tolerances accurate to `0.01 mm` internally; no floating-point drift across repeated edits or unit conversions.
- **Offline Capability**: 100% of modeling, persistence, cut-list generation, and exporting works without an internet connection.
- **Extensibility**: Schema versioning with automatic migration hooks for future releases.
- **Testing**: Generate and run unit tests after every update.

---

## Phased Acceptance Criteria

| Phase | Scope | Exit Criteria |
| :--- | :--- | :--- |
| **Phase 1: MVP** | 2D Draw.io sketcher, boxes/extrude, component/instance tree, materials & preloaded hardware catalog, Imperial/Metric units, heuristic sheet/board layout, CSV/SVG export, Git-friendly folder/JSON project format. | User can sketch and model a simple cabinet, see heuristic sheet count, cut list with Cut/Built tracking, and export valid SVG cut maps + CSV. |
| **Phase 2: Shop-Ready** | Inference snapping, floor plan & exploded views, edge banding, grain lock, PDF & offline HTML Build Book export, Tauri v2 desktop app. | Generated cut list and Build Book match real-world shop dimensions (including cut buffer/allowances) and export cleanly to PDF and offline HTML. |
| **Phase 3: Agent-Native** | Headless CLI + MCP server, collision/fit validators, atomic transactions, headless snapshot renderer. | An AI agent can build a 10+ part cabinet/bookshelf from a prompt, verify zero collisions, and return a validated cut list and buy list. |
| **v2 (Future)** | Joinery build-up (dadoes, grooves, dowels, section cutaway views) and full 2D guillotine / 1D linear cut optimization. | Full joinery inspection and optimized nesting integrated into the existing project format. |
