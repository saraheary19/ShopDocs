# SketchUp Shop Documents

## Purpose

Create a SketchUp extension that turns a woodworking model into a reliable cut list and a shop-ready build book. The extension should run inside SketchUp, provide its own UI, and produce both PDF and HTML documents.

This README is the initial requirements brief. Items marked **Proposed** are sensible starting assumptions, not decisions confirmed by the user.

## Product Goals

- Work directly with the currently open SketchUp model.
- Provide a custom extension UI for reviewing model data and generating documents.
- Produce a cut list with part names, quantities, dimensions, materials, and manufacturing notes.
- Produce a build book with useful model views, assembly information, hardware, and notes.
- Export a printable PDF and an HTML version from the same underlying project data.
- Flag incomplete or ambiguous model data so the user can review it before relying on shop documents.

## Intended User Workflow

1. Open a project in SketchUp and launch the extension from its menu or toolbar.
2. Maintain or select materials in the reusable materials catalog.
3. Analyze the model and review the detected parts and any data warnings.
4. Assign catalog materials to parts and edit or complete part and project information.
5. Review the part cut list, material buy list, and build-book content.
6. Generate the PDF and HTML outputs in a user-selected folder.

## Extension and UI

- The tool is a SketchUp Ruby extension, not a standalone application that reads `.skp` files outside SketchUp.
- **Proposed:** Add a menu command and toolbar button that open a custom `UI::HtmlDialog` interface.
- Add an extension command to SketchUp's context menu when the user right-clicks a selected component or group. The command should open the extension UI focused on that selected instance, allowing the user to review or edit its manufacturing data.
- When the Shop Docs dialog is already open, changing the model selection updates the Parts view, Cut List, purchase summary, and part-specific warnings; global model warnings remain visible. The Parts and Cut List rows mark inferred dimensions and material warnings inline, with other part warnings in the Parts warning column. The Parts tab can still toggle to the full register.
- The context-menu command must also work for groups/components that are not currently included in the cut list, so users can configure them without first finding them in the full-model list.
- **Proposed:** Organize the interface into **Parts**, **Cut List**, and **Build Book** views.
- The UI should support reviewing and editing manufacturing metadata, displaying validation warnings, and choosing output options.
- Model inspection and mutations must use the SketchUp Ruby API. Any API calls that touch the model must follow SketchUp's threading requirements.

## Model Data and Part Identification

SketchUp geometry alone does not reliably communicate manufacturing intent. Shop Docs treats the deepest nested groups and components (those without child groups/components) as cut-list parts; parent objects containing nested groups/components are treated as assemblies.

- Deepest nested groups and components are included automatically; users do not need to mark them as parts.
- **Proposed:** Store manufacturing properties in a namespaced SketchUp attribute dictionary, with instance-level values available for variations between instances.
- **Proposed minimum part fields:** part name or ID, material, finished length, finished width, finished thickness, quantity behavior, and notes.
- Materials assigned to the part instance or its faces are detected from SketchUp and matched to one reusable catalog material. When a part with an uncatalogued SketchUp material is edited, Shop Docs adds it to the catalog and warns that purchase stock sizes still need to be configured. Stock sizes belong to that catalog material; they do not create separate part materials. Mixed SketchUp materials are shown with a warning.
- **Proposed optional fields:** grain direction, edge treatment, stock dimensions, hardware, part number, and assembly-step reference.
- Where explicit dimensions are absent, bounding-box dimensions may be treated as reliable when all three extents are positive and all eight bounding-box corners are present in the part geometry. Otherwise, affected dimensions are marked as inferred for review.
- Nested components and groups must be traversed with their transformations applied so the report represents placed instances and quantities correctly.
- Repeated component instances should be counted correctly. Differences in instance scale or instance-level metadata must not be lost when aggregating parts.

## Materials Catalog

The user must be able to create and modify material definitions, then reuse them across multiple SketchUp projects.

- **Proposed:** Keep the catalog in extension-level local storage, separate from any single `.skp` file, so it persists between projects on the same workstation.
- Preload one Birch Plywood material with 4×8 ft stock sizes at 3/4 in, 1/2 in, and 1/4 in thickness.
- Preload one material each for Hard Maple, Poplar, and White Oak, with 6 ft board sizes at 4/6/8/10/12 in widths and 1 in thickness.
- Provide UI actions to add, edit, duplicate, and remove materials, and to select a catalog material for each part.
- The material editor uses one shared stock-dimension unit selector (in, ft, mm, or cm) for length, width, and thickness. Purchase units are inferred from material type for new entries; existing catalog values are preserved.
- A material definition should include a name and type, such as lumber, sheet good, solid stock, or hardware, and may have multiple stock sizes. Stock sizes are used only to estimate what must be purchased; a part is assigned to the material, not to a particular size.
- Project-specific part assignments and quantities must not overwrite the shared catalog definition.
- **Proposed:** Support catalog backup or transfer through import/export so the user can reuse definitions on another workstation. Cloud synchronization is not assumed.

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

**Proposed:** Keep cut-list generation separate from stock optimization. A future optimizer will need explicit shop settings such as stock sizes, saw kerf, trim allowance, and optimization rules.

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
- **Proposed:** Use the LayOut Ruby API for document layout and PDF publishing, subject to confirming the target SketchUp/LayOut versions and installation setup.
- Never silently overwrite existing output files; ask for a destination or confirm the chosen overwrite behavior.
- Do not silently save or modify the user's SketchUp model just to generate a report.

## Validation and Acceptance Criteria

The first usable version should satisfy these checks:

- The extension can be installed and launched in the agreed SketchUp version.
- Right-clicking a selected component or group exposes the extension command and opens the UI with the correct selection focused.
- The context-menu flow allows users to edit a selected group's or component's manufacturing data; deepest nested objects are included automatically.
- The UI can analyze a representative model and show detected parts, quantities, and warnings.
- Materials can be added or edited in the catalog and are still available when a different project is opened.
- Parts can be assigned catalog materials without changing the shared definition for other projects.
- The part list reports correct quantities, and the buy list totals material requirements by catalog material with clear estimate warnings.
- Nested instances and repeated components produce correct counts for deepest nested parts, without counting their parent assemblies.
- Explicit manufacturing dimensions take precedence over geometry-derived estimates.
- Missing required data is visible before export.
- PDF and HTML outputs contain matching part data and are written to the selected location.
- The build book can include model views and user-provided assembly information without changing the source model unexpectedly.

## Out of Scope for the First Version

- Automatic inference of joinery, fastening methods, or assembly order from arbitrary geometry.
- CNC toolpaths or machine-specific fabrication output.
- Stock optimization until shop stock, kerf, and trim rules are defined.
- A cloud service or a separate model-processing application.

## Decisions to Confirm

Before implementation is considered production-ready, confirm:

1. SketchUp version(s), operating system(s), and whether LayOut is installed and available.
2. Units, rounding precision, and preferred dimension format.
3. Confirm that both groups and components may be parts; deepest nested instances are included automatically.
4. Required part-list fields, material definitions, purchase units, standard stock dimensions, and whether cut/nesting optimization is wanted.
5. Build-book page size, branding, view style, and whether an editable `.layout` file is also required.
6. How assembly steps and hardware are entered and associated with parts or scenes.
7. Whether HTML should be a single self-contained file or a folder of linked files, and whether offline use is required.

## Technical Direction

- SketchUp Ruby API: inspect the active model, traverse entities and component instances, access attributes, and capture model views.
- `UI::HtmlDialog`: provide the custom extension interface and bridge UI actions to Ruby.
- LayOut Ruby API: create a formatted document and export PDF, after compatibility is verified.
- Shared report data: create one normalized representation of project, part, scene, and assembly information; use it to render both output formats.

## First Build

The first implementation is a Windows-first SketchUp extension prototype targeting SketchUp 2019 or newer. It provides:

- An Extensions menu command, toolbar button, and right-click command for selected groups/components.
- A custom dialog with Parts, Materials, Cut List, and Build Book views.
- Automatic deepest-component detection and editable name, number, material, dimensions, grain, edge treatment, and notes.
- The part editor accepts explicit finished cut dimensions to override geometry estimates; reliable box-like geometry is used without an inferred warning, while ambiguous bounds are marked for review. Explicit overrides do not resize model geometry.
- A local reusable materials catalog with JSON import/export.
- Part aggregation, inferred-dimension warnings, sheet area estimates, and lumber length estimates.
- A self-contained HTML report plus an editable LayOut document and PDF export.
- A snapshot of the current model view. If the source model is saved and unchanged, the PDF also includes scene-linked LayOut viewports; otherwise the packet lists available scenes without saving or changing the model.

The first build does not optimize sheet nesting or lumber cut yield. Hardware purchase quantities are not inferred from part counts, and must be confirmed by the user. Estimated buy quantities are labeled as estimates. The extension stores project fields as model attributes, but does not silently save the model.

## Installing

Use the generated `ShopDocs.rbz` package in SketchUp's Extension Manager with **Install Extension**. The source layout is `shop_docs.rb` plus the matching `shop_docs/` folder. After installation, launch **Shop Docs** from the Extensions menu or toolbar, or right-click a group/component and choose **Shop Docs: Edit selected object**.

## Running Unit Tests

Open SketchUp's Ruby Console and run:

```ruby
load 'C:/Git/Sketchup/test/run_tests.rb'
```

The suite tests catalog decoding and migration, multi-size stock normalization, cut-buffer recovery, material-level matching and stock-size purchase allocation, repeated-part grouping, stock-fit estimates, material-form fields, and report output. It does not modify the active model or saved extension preferences.

Runtime verification still needs to be performed in SketchUp. Editor diagnostics and JavaScript syntax checks do not replace testing the extension and PDF export in the target SketchUp/LayOut installation.
