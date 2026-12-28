# SketchUp Shop Documents

## Purpose

Create a replacement for sketchup that let me design cabinets directly in the app from a basic Draw.io UI in 2D sketches. It then needs to create a 3d model that can be used to visualize the cabinet and from that create a reliable cut list and a shop-ready build book. The app should run as a standalone application, provide its own UI, and produce both PDF and HTML documents.

This README is the initial requirements brief. Items marked **Proposed** are sensible starting assumptions, not decisions confirmed by the user.

1. Product Vision & Goals
Build a fast, lightweight 3D modeling tool tailored for woodworking, cabinetry, and sheet-goods fabrication. It combines SketchUp-style direct manipulation with parametric component metadata, automated 2D cut-list optimization, and a headless command API so both humans and AI agents can edit the same project safely.

2. Non-Goals (v1):

Full mechanical CAD / NURBS surfacing / organic sculpting.
Photorealistic ray-traced rendering or animation.
Multi-user real-time cloud collaboration (local-first single-user files first).

## Product Goals

- Create a custom UI for creating cabinets. 
- Provide the ability to visualize cabinets with the correct colors and styling. 
- Provide the ability to do 3D exploded views for reviewing jointery. 
- Provide a custom extension UI for reviewing model data and generating documents.
- Produce a cut list with part names, quantities, dimensions, materials, and manufacturing notes.
- Produce a build book with useful model views, assembly information, hardware, and notes.
- Export a printable PDF and an HTML version from the same underlying project data.

## Intended User Workflow and target users

1. Open a project in the Custom application.
2. User has the option to draw 2D sketch of project
3. User can view 3D mockup of the project
4. Area for viewing the cut list. 
5. User can view the 3D exploded view of the project for in depth understanding of joinery.
6. User is able to export into a build book as either HTML or PDF versions. 

Woodworkers / Cabinetmakers / Makers: Quickly mock up furniture or shop fixtures, assign sheet goods/lumber, verify fit, and export accurate cut sheets + nesting layouts.
AI Coding/Design Agents: Programmatically generate, modify, validate, and optimize assemblies via structured tool calls (e.g., MCP) without driving a GUI canvas.

## UI
- It should have an opening page that allows me to see all open projects. 
- It needs to have a page where i can draw with an interface like draw.io lines and cirlces. the interface needs to allow me to set dimensions in the lines (i.e. 20 ft on the line or 20ft diameter). It needs to allow me to also do the following: add text, erase, move, add notes that you take into account later, clear page, and clear the sketch. The drawing area should allow for more than 1 page area. I should also be able to do a pen feature for anything that a circle or a line won't be able to easily capture. The pages should be able to save back to a project (i.e. Job)
- It should have a new area that I can open a 3d of model which was generated using an interface you describe from 2D models. The 3D view should have stadard view with front, back, left/right, bottom,top. It should allow for dimensionsto be added and able to measure. It should have the abilty to zoom in and out. 
- It should have another option for an exploded view where a single piece of the project can be selected and an option for how much of an exploded view is shown. If i click on any piece in the exploded view it should give me detailed information such as: size, material, Notes, 2D part view, joinery notes. 
- Another screen should allow for a floor plan layout so i can see everythign as a full layout. for example, if i'm doing a kictch i'd like to see all the parts together and see the full dimensions from the top and front for reference. 
- Another screen should have Sections that break down how the assemblies work and joinery to assemble. This cuts the parts so it's easier to see how parts go together since cabinets are hard to see with all the faceframes and sizes / tops are on. So for example, if a base cabinet has a section it would show that there is a 3/4" offset groove for the backpannel to slide in or if i have dowels for adjustableshelves. 
- This next screen is Critical which is the list. the list should have every individual piece that needs to be cut or used in assembly such as bisuits or screws or pin nails assumed. It should have the dimensions (wxlxthickeness), material, Notes, Quantity. It should also allow for selection of Cut / Built to track the progress toward final assembly. The individual parts should be grouped with their larger assembly. For example, for a single cabinet all the parts should be listed for that together and the next cabinet should be separate. At the top should be "types" that can be selected for easy navigation such as Cabinet boxes would be together, drawers together, doors, etc as those parts will get cut at similar times. 
- The next area is also critical which is optimizing how each of cuts will be done with material. There needs to be an option for for what the first cut should be for plywood, what the buffer should be between cuts with default set to 1/8", a visual representation of the parts on the final material that can be referenced during cutting. 
- An area to allow for a material purchas using the material shown in the material cut list screen. This should be a checklist with parts organized together such as plywood together, hardwood, fasteners, edge banding, handles/ hingers, etc. 

# AI Agent & Automation Interface
FR-12 (Headless Command API / MCP): Every mutating UI action must map 1:1 to a typed, serializable command (e.g., create_component_def, place_instance, set_material, run_nesting).
FR-13 (Stable Semantic IDs): Definitions, instances, assemblies, and materials expose persistent UUIDs/slugs—never fragile mesh/triangle indices.
FR-14 (Spatial Queries & Validation): Expose read-only tools for list_parts, get_bounding_boxes, check_collisions, verify_sheet_fit, and get_cut_list.
FR-15 (Atomic Transactions): Support grouping multi-step edits into a single undoable transaction that rolls back cleanly if a constraint (e.g., non-manifold geometry, negative thickness, part larger than stock sheet) fails.
FR-16 (Headless Visual Verification): Render on-demand orthographic/isometric/section PNGs of the current state so an agent can visually inspect proportions and grain orientation.
E. Persistence & Desktop Integration
FR-17 (Local-First Project Format): Save projects as a self-contained single file (SQLite or versioned JSON bundle) containing geometry, metadata, material library, and undo history snapshot.
FR-18 (Undo / Redo): Full deterministic undo/redo stack powered by the command log.

## Materials Catalog

The user must be able to create and modify material definitions, then reuse them across multiple  projects.
- Preload one Birch Plywood material with 4×8 ft stock sizes at 3/4 in, 1/2 in, and 1/4 in thickness.
- Preload one material each for Hard Maple, Poplar, and White Oak, with 6 ft board sizes at 4/6/8/10/12 in widths and 1 in thickness.
- Provide UI actions to add, edit, duplicate, and remove materials, and to select a catalog material for each part.
- The material editor uses one shared stock-dimension unit selector (in, ft, mm, or cm) for length, width, and thickness. Purchase units are inferred from material type for new entries; existing catalog values are preserved.
- A material definition should include a name and type, such as lumber, sheet good, solid stock, or hardware, and may have multiple stock sizes. Stock sizes are used only to estimate what must be purchased; a part is assigned to the material, not to a particular size.
- Project-specific part assignments and quantities must not overwrite the shared catalog definition.

## Cut List Requirements

The cut-list view and exported report must contain two related but distinct sections: a **part list** for fabrication and a **material buy list** for purchasing.

The part list should support:

- Part name or ID and quantity.
- Parent hierarchy and depth-first model order; only deepest nested groups/components appear as parts.
- Assigned catalog material and finished dimensions, with units displayed consistently.
- Manufacturing notes such as grain direction and edge treatment when provided.
- Grouping or sorting by material and dimensions.
- A pre-export validation summary for missing or inferred data.

The material buy list should:

- Aggregate required materials across all parts in the current project, grouped by catalog material.
- Show the required amount and a suggested amount or number of purchase units to buy, using part dimensions and the material's configured stock dimensions and purchase unit when available. Required area is informational and does not determine the suggested quantity.
- For purchase estimates, select the narrowest configured board size that fits each part, or the thinnest configured sheet size that accommodates it. Group buy-list estimates by material and selected stock size; the fabrication part list continues to show only the material.
- Identify estimates and missing stock/yield information; do not imply an optimized or guaranteed purchase quantity when the needed rules or dimensions are absent.
- Estimate sheet and board quantities by fitting the actual part dimensions to configured stock sizes, including a selectable cut buffer (none, 1/8, 3/16, or 1/4 in, plus custom; default 1/8 in); label the layout as heuristic rather than optimized.
- Normalize legacy wrapped cut-buffer preferences; reset invalid saved values to 1/8 in and show a warning rather than blocking model analysis.
- Use required area only as reference; it does not override stock-dimension fit counts. The catalog waste percentage is not applied to those fit counts.
- **Proposed:** Allow configurable kerf, trim allowance, and waste allowance to affect purchase estimates. A cut/nesting optimizer is a separate future capability unless explicitly included in the first version.

## Build Book Requirements

The build book should be organized for use in a workshop and may include:

- Project title and project-level notes.
- Assembly overview and model views, including scenes where available.
- Part references that connect labels or IDs in drawings to the cut list.
- Assembly sequence, hardware, and step-specific notes.
- The cut list as part of the packet or as a clearly referenced section.

**Proposed:** Assembly steps are supplied by the user, rather than inferred automatically from geometry. SketchUp scenes can provide views, but do not by themselves define an assembly sequence.

## Output Requirements

- Generate PDF and HTML from the same validated project data so their part names, quantities, and dimensions agree.
- The PDF is the printable shop packet. The HTML version is a convenient on-screen companion.
- **Proposed:** Make the HTML output usable offline and include required images locally rather than relying on a network connection.
- Never silently overwrite existing output files; ask for a destination or confirm the chosen overwrite behavior.
- Do not silently save or modify the user's model just to generate a report.

## Validation and Acceptance Criteria


## Out of Scope for the First Version


## Decisions to Confirm


## Technical Direction


## First Build


## Installing


## Running Unit Tests

Generate your own unit tests and run after every update. 

# Non-Functional Requirements
Performance: Maintain 60 FPS viewport interaction for assemblies up to 2,000 component instances; complete 2D guillotine nesting for 200 parts in under 500 ms via WASM/Rust worker.
Cross-Platform Footprint: Native desktop builds (Linux, macOS, Windows) via Tauri v2, keeping binary size and idle memory well below Electron equivalents.
Accuracy: Dimensional tolerances accurate to 0.01 mm internally; no floating-point drift across repeated edits or unit conversions.
Offline Capability: 100% of modeling, persistence, cut-list generation, and exporting must work without an internet connection.
Extensibility: Schema versioning with automatic migration hooks for future releases.
# Technical Architecture & Constraints
Frontend / Viewport: TypeScript + React + Three.js (WebGPU with WebGL2 fallback).
Kernel & Cut-List Engine: Headless Rust crate compiled to WASM (for in-browser/Tauri UI) and native binary (for CLI/MCP server), ensuring identical math for humans and agents.
Data Layer: Command-driven ECS/scene graph backed by SQLite (or versioned JSON) with a local IPC/HTTP/stdio MCP bridge.

# Phased Acceptance Criteria
Phase	Scope	Exit Criteria
Phase 1: MVP	Boxes, extrude, component/instance tree, materials, Imperial/Metric, basic guillotine 2D nesting, CSV/SVG export.	User can design a simple cabinet, see live sheet count & waste %, and export a valid SVG cut map + CSV.
Phase 2: Shop-Ready	Inference snapping, section planes, edge banding, grain lock, 1D linear optimizer, DXF/PDF exports, local Tauri v2 desktop app.	Generated cut list matches real-world shop dimensions including kerf, trim, and edge banding allowances.
Phase 3: Agent-Native	Headless CLI + MCP server, collision/fit validators, atomic transactions, headless snapshot renderer.	An AI agent can build a 10+ part bookshelf from a text prompt, verify zero collisions, and return a nested cut sheet.

# Open Questions to Resolve Before Coding
Leave the Joinery build up until the very end for us to work out. It's not needed in the early versions of the app development. 
File sync strategy: a folder/JSON format that plays nicely with Git version control