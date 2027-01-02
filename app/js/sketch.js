import { getProject, listProjects, saveSketches, updateProject } from "./api.js";

const PX_PER_FT = 20;

const canvas = document.getElementById("sketchCanvas");
const ctx = canvas.getContext("2d");
const jobMeta = document.getElementById("jobMeta");
const sketchTitle = document.getElementById("sketchTitle");
const sketchNotice = document.getElementById("sketchNotice");
const toolBar = document.getElementById("toolBar");
const btnUndo = document.getElementById("btnUndo");
const btnRedo = document.getElementById("btnRedo");
const btnCopy = document.getElementById("btnCopy");
const btnPaste = document.getElementById("btnPaste");
const btnDelete = document.getElementById("btnDelete");
const btnSave = document.getElementById("btnSave");
const btnClearPage = document.getElementById("btnClearPage");
const btnClearSketch = document.getElementById("btnClearSketch");
const btnAddPage = document.getElementById("btnAddPage");
const btnRenamePage = document.getElementById("btnRenamePage");
const pageTitleInput = document.getElementById("pageTitleInput");
const pageTabs = document.getElementById("pageTabs");
const chkSnap = document.getElementById("chkSnap");
const chkEqualLength = document.getElementById("chkEqualLength");
const snapStatus = document.getElementById("snapStatus");
const radUpperClearanceStandard = document.getElementById("radUpperClearanceStandard");
const radUpperClearanceCustom = document.getElementById("radUpperClearanceCustom");
const upperClearanceCustom = document.getElementById("upperClearanceCustom");
const standardUpperClearanceLabel = document.getElementById("standardUpperClearanceLabel");
const btnApplyUpperClearance = document.getElementById("btnApplyUpperClearance");

const noSelectionMsg = document.getElementById("noSelectionMsg");
const multiSelectionMsg = document.getElementById("multiSelectionMsg");
const multiSelectionCount = document.getElementById("multiSelectionCount");
const btnDeleteSelected = document.getElementById("btnDeleteSelected");
const btnClearSelection = document.getElementById("btnClearSelection");
const inspectorFields = document.getElementById("inspectorFields");
const propType = document.getElementById("propType");
const propElementName = document.getElementById("propElementName");
const btnApplyElementName = document.getElementById("btnApplyElementName");
const dimensionGroup = document.getElementById("dimensionGroup");
const dimensionLabel = document.getElementById("dimensionLabel");
const propDimension = document.getElementById("propDimension");
const btnApplyDim = document.getElementById("btnApplyDim");
const rectDimGroup = document.getElementById("rectDimGroup");
const propRectWidth = document.getElementById("propRectWidth");
const propRectHeight = document.getElementById("propRectHeight");
const btnApplyRectDim = document.getElementById("btnApplyRectDim");
const standardHeightOption = document.getElementById("standardHeightOption");
const chkStandardHeight = document.getElementById("chkStandardHeight");
const cabinetRunGroup = document.getElementById("cabinetRunGroup");
const propCabinetCount = document.getElementById("propCabinetCount");
const btnDivideCabinetRun = document.getElementById("btnDivideCabinetRun");
const cabinetSectionList = document.getElementById("cabinetSectionList");
const btnApplyCabinetRun = document.getElementById("btnApplyCabinetRun");
const cabinetWallGroup = document.getElementById("cabinetWallGroup");
const btnToggleLeftWall = document.getElementById("btnToggleLeftWall");
const btnToggleRightWall = document.getElementById("btnToggleRightWall");
const textGroup = document.getElementById("textGroup");
const propText = document.getElementById("propText");
const btnApplyText = document.getElementById("btnApplyText");
const noteGroup = document.getElementById("noteGroup");
const propNoteCategory = document.getElementById("propNoteCategory");
const propNoteTarget = document.getElementById("propNoteTarget");
const propNoteStatus = document.getElementById("propNoteStatus");
const btnReviewNote = document.getElementById("btnReviewNote");
const noteTargetSummary = document.getElementById("noteTargetSummary");

let activeSlug = null;
let projectMeta = null;
let pages = [];
let currentPageIdx = 0;
let activeTool = "select";
let selectedIds = new Set();

let undoStack = [];
let redoStack = [];
let copiedElements = [];
let pasteOffsetCount = 0;

// Pointer interaction state
let isDrawing = false;
let isMarquee = false;
let marqueeRect = null;
let dragStart = null;
let dragLast = null;
let draftElement = null;
let activeSnapGuide = null;
let schematicDividerDrag = null;

const GRID_SNAP_PX = 5;
const POINT_SNAP_PX = 12;
const ANGLE_SNAP_DEG = 15;
const EQUAL_LENGTH_SNAP_PX = 12;

function getSingleSelected() {
  if (selectedIds.size !== 1) return null;
  const onlyId = selectedIds.values().next().value;
  return currentPage()?.elements.find((item) => item.id === onlyId) || null;
}

const CABINET_LABELS = {
  base_doors: "Base (Doors)",
  sink_base: "Sink Base",
  drawer_3: "3-Drawer Bank",
  drawer_4: "4-Drawer Bank",
  open_shelf: "Open Shelf",
  tall_pantry: "Tall Pantry",
  upper_wall: "Upper Wall",
};

const REFERENCE_THICKNESS_PX = (4 * 20) / 12;

const BASE_CABINET_TYPES = new Set([
  "base_doors",
  "sink_base",
  "drawer_3",
  "drawer_4",
  "open_shelf",
]);

const STANDARD_CABINET_HEIGHT_IN = {
  base_doors: 34.5,
  sink_base: 34.5,
  drawer_3: 30,
  drawer_4: 34.5,
  open_shelf: 34.5,
  tall_pantry: 84,
  upper_wall: 30,
};

function applyStandardCabinetHeight(el) {
  const cabinetType = el.cabinetType || "base_doors";
  const heightIn = STANDARD_CABINET_HEIGHT_IN[cabinetType] || STANDARD_CABINET_HEIGHT_IN.base_doors;
  const parsed = parseDimensionToPx(`${heightIn} in`, "in");
  el.h = parsed.px;
  el.heightLabel = formatPxToDim(parsed.px, projectMeta?.units || "ft");
}

function isBaseCabinetElement(el) {
  if (!el || el.type !== "rect" || (el.role || "cabinet") !== "cabinet") return false;
  const sections = getCabinetSections(el);
  return sections.some((section) => BASE_CABINET_TYPES.has(section.cabinetType || "base_doors"));
}

function getCabinetSections(el) {
  if (Array.isArray(el.cabinetSections) && el.cabinetSections.length > 0) return el.cabinetSections;
  return [{
    id: uid(),
    widthRatio: 1,
    widthLabel: el.widthLabel || formatPxToDim(el.w, projectMeta?.units || "ft"),
    cabinetType: el.cabinetType || "base_doors",
  }];
}

function getCabinetDividerRatio(el, sectionIdx) {
  const ratios = Array.isArray(el.cabinetDividerRatios) ? el.cabinetDividerRatios : [];
  const ratio = Number(ratios[sectionIdx]);
  return Number.isFinite(ratio) ? Math.max(0.15, Math.min(0.85, ratio)) : 0.5;
}

function setCabinetDividerRatio(el, sectionIdx, ratio) {
  const ratios = Array.isArray(el.cabinetDividerRatios)
    ? [...el.cabinetDividerRatios]
    : [];
  ratios[sectionIdx] = Math.max(0.15, Math.min(0.85, ratio));
  el.cabinetDividerRatios = ratios;
}

function hitCabinetDivider(pt) {
  const elements = currentPage().elements;
  for (let i = elements.length - 1; i >= 0; i--) {
    const el = elements[i];
    if (el.type !== "rect" || (el.role || "cabinet") !== "cabinet") continue;
    if (pt.y < el.y + 4 || pt.y > el.y + el.h - 4) continue;

    let sectionX = el.x;
    const sections = getCabinetSections(el);
    for (let sectionIdx = 0; sectionIdx < sections.length; sectionIdx++) {
      const section = sections[sectionIdx];
      const sectionW = el.w * Math.max(0, Number(section.widthRatio) || 0);
      const cabinetType = section.cabinetType || "base_doors";
      if (cabinetType === "base_doors" || cabinetType === "tall_pantry" || cabinetType === "upper_wall") {
        const dividerX = sectionX + sectionW * getCabinetDividerRatio(el, sectionIdx);
        if (Math.abs(pt.x - dividerX) <= 8) {
          return { el, sectionIdx, sectionX, sectionW };
        }
      }
      sectionX += sectionW;
    }
  }
  return null;
}

function getCabinetSectionOptions(selected) {
  return Object.entries(CABINET_LABELS)
    .map(([value, label]) => `<option value="${value}" ${value === selected ? "selected" : ""}>${label}</option>`)
    .join("");
}

function drawCabinetSchematic(el) {
  if (el.w < 20 || el.h < 20) return;
  ctx.save();
  ctx.strokeStyle = "rgba(180, 83, 9, 0.35)";
  ctx.setLineDash([4, 3]);
  ctx.lineWidth = 1.5;

  const sections = getCabinetSections(el);
  let sectionX = el.x;
  sections.forEach((section, sectionIdx) => {
    const sectionW = el.w * Math.max(0, Number(section.widthRatio) || 0);
    const cType = section.cabinetType || "base_doors";
    if (sectionIdx > 0) {
      ctx.beginPath();
      ctx.moveTo(sectionX, el.y + 4);
      ctx.lineTo(sectionX, el.y + el.h - 4);
      ctx.stroke();
    }

    if (cType === "base_doors" || cType === "tall_pantry" || cType === "upper_wall") {
      ctx.beginPath();
      const dividerX = sectionX + sectionW * getCabinetDividerRatio(el, sectionIdx);
      ctx.moveTo(dividerX, el.y + 4);
      ctx.lineTo(dividerX, el.y + el.h - 4);
      ctx.stroke();
    } else if (cType === "sink_base") {
      const ffY = el.y + Math.min(18, el.h * 0.25);
      ctx.beginPath();
      ctx.moveTo(sectionX + 4, ffY);
      ctx.lineTo(sectionX + sectionW - 4, ffY);
      ctx.moveTo(sectionX + sectionW / 2, ffY);
      ctx.lineTo(sectionX + sectionW / 2, el.y + el.h - 4);
      ctx.stroke();
    } else if (cType === "drawer_3" || cType === "drawer_4" || cType === "open_shelf") {
      const count = cType === "drawer_4" ? 4 : 3;
      for (let i = 1; i < count; i++) {
        const ly = el.y + (el.h * i) / count;
        ctx.beginPath();
        ctx.moveTo(sectionX + 4, ly);
        ctx.lineTo(sectionX + sectionW - 4, ly);
        ctx.stroke();
      }
    }
    sectionX += sectionW;
  });
  ctx.restore();
}
function getNoteLayout(el) {
  ctx.save();
  ctx.font = "12px -apple-system, Segoe UI, sans-serif";
  const maxContentW = 280;
  const paragraphs = String(el.text || "").split(/\r?\n/);
  const lines = [];
  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxContentW) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  if (lines.length === 0) lines.push("");
  const maxLineW = Math.max(...lines.map((l) => ctx.measureText(l).width), 80);
  ctx.restore();
  return {
    lines,
    w: Math.max(170, Math.ceil(maxLineW) + 18),
    h: 22 + lines.length * 16 + 8,
  };
}

function inferNoteCategory(text) {
  const value = String(text || "").toLowerCase();
  const categories = [
    ["hardware", /\b(hinge|drawer slide|slide|handle|pull|fastener|screw|nail|dowel|biscuit|hardware)\b/],
    ["finish", /\b(paint|stain|finish|edge band|edge-banding|veneer|clear coat)\b/],
    ["dimension", /\b(width|height|depth|dimension|overhang|clearance|wide|tall|deep|inch|inches|feet|ft|mm|cm)\b/],
    ["construction", /\b(cabinet box|face frame|back panel|toe kick|drawer|door|dovetail|dado|rabbet|joint|construction)\b/],
    ["material", /\b(plywood|birch|maple|oak|poplar|pine|wood|lumber|solid stock|material)\b/],
  ];
  return categories.find(([, pattern]) => pattern.test(value))?.[0] || "reference";
}

function describeElement(el) {
  if (!el) return "No attached element";
  if (el.type === "rect") {
    const role = el.role || "cabinet";
    return role === "cabinet" ? "Cabinet rectangle" : `${role.charAt(0).toUpperCase()}${role.slice(1)} rectangle`;
  }
  if (el.type === "line") {
    const role = el.role || "line";
    return role === "line" ? "Line" : `${role.charAt(0).toUpperCase()}${role.slice(1)} reference line`;
  }
  if (el.type === "circle") return "Circle";
  if (el.type === "pen") return "Freehand drawing";
  if (el.type === "text") return "Text label";
  if (el.type === "note") return "Note";
  return el.type || "Element";
}

function findElementById(id) {
  return currentPage()?.elements.find((item) => item.id === id) || null;
}

function drawNoteTargetConnector(note) {
  const target = findElementById(note.targetId);
  if (!target || target.id === note.id) return;

  const noteLayout = getNoteLayout(note);
  const noteBounds = {
    minX: note.x,
    minY: note.y - 16,
    maxX: note.x + noteLayout.w,
    maxY: note.y - 16 + noteLayout.h,
  };
  const targetBounds = getElementBounds(target);
  const noteCenter = {
    x: (noteBounds.minX + noteBounds.maxX) / 2,
    y: (noteBounds.minY + noteBounds.maxY) / 2,
  };
  const targetCenter = {
    x: (targetBounds.minX + targetBounds.maxX) / 2,
    y: (targetBounds.minY + targetBounds.maxY) / 2,
  };

  ctx.save();
  ctx.strokeStyle = "#9a6700";
  ctx.fillStyle = "#9a6700";
  ctx.lineWidth = 1.25;
  ctx.setLineDash([4, 5]);
  ctx.beginPath();
  ctx.moveTo(noteCenter.x, noteCenter.y);
  ctx.lineTo(targetCenter.x, targetCenter.y);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(targetCenter.x, targetCenter.y, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function getElementBounds(el) {
  if (el.type === "line") {
    return {
      minX: Math.min(el.x1, el.x2), minY: Math.min(el.y1, el.y2),
      maxX: Math.max(el.x1, el.x2), maxY: Math.max(el.y1, el.y2),
    };
  }
  if (el.type === "rect") {
    return { minX: el.x, minY: el.y, maxX: el.x + el.w, maxY: el.y + el.h };
  }
  if (el.type === "circle") {
    return { minX: el.cx - el.r, minY: el.cy - el.r, maxX: el.cx + el.r, maxY: el.cy + el.r };
  }
  if (el.type === "pen" && el.points.length) {
    const xs = el.points.map((p) => p.x);
    const ys = el.points.map((p) => p.y);
    return { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) };
  }
  if (el.type === "note") {
    const box = getNoteLayout(el);
    return { minX: el.x, minY: el.y - 16, maxX: el.x + box.w, maxY: el.y - 16 + box.h };
  }
  const w = Math.max(80, (el.text || "").length * 7.5);
  return { minX: el.x, minY: el.y - 16, maxX: el.x + w, maxY: el.y + 4 };
}

function rectsIntersect(a, b) {
  return a.minX <= b.maxX && a.maxX >= b.minX && a.minY <= b.maxY && a.maxY >= b.minY;
}

function uid() {
  return (crypto.randomUUID ? crypto.randomUUID() : `el-${Date.now()}-${Math.random().toString(16).slice(2)}`);
}

function clonePages(src) {
  return JSON.parse(JSON.stringify(src));
}

function cloneElementWithNewIds(element) {
  const clone = JSON.parse(JSON.stringify(element));
  const replaceIds = (value) => {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      value.forEach(replaceIds);
      return;
    }
    if (Object.prototype.hasOwnProperty.call(value, "id")) value.id = uid();
    Object.values(value).forEach(replaceIds);
  };
  replaceIds(clone);
  return clone;
}

function offsetElement(element, offset) {
  if (element.type === "line") {
    element.x1 += offset;
    element.y1 += offset;
    element.x2 += offset;
    element.y2 += offset;
  } else if (element.type === "circle") {
    element.cx += offset;
    element.cy += offset;
  } else if (element.type === "pen") {
    element.points.forEach((point) => {
      point.x += offset;
      point.y += offset;
    });
  } else {
    element.x += offset;
    element.y += offset;
  }
}

function pushUndoSnapshot() {
  undoStack.push({ pages: clonePages(pages), currentPageIdx });
  if (undoStack.length > 50) undoStack.shift();
  redoStack = [];
  updateHistoryButtons();
}

function updateHistoryButtons() {
  btnUndo.disabled = undoStack.length === 0;
  btnRedo.disabled = redoStack.length === 0;
}

function showNotice(msg, isError = false) {
  sketchNotice.textContent = msg;
  sketchNotice.style.display = "block";
  sketchNotice.style.borderColor = isError ? "#dc2626" : "#f59e0b";
  sketchNotice.style.background = isError ? "#fef2f2" : "#fffbeb";
}

function currentPage() {
  return pages[currentPageIdx];
}

function parseDimensionToPx(input, defaultUnit = "ft") {
  const m = String(input || "").trim().toLowerCase().match(/^([0-9]+(?:\.[0-9]+)?)\s*(ft|in|mm|cm|'|")?$/);
  if (!m) return null;
  const val = parseFloat(m[1]);
  if (!(val > 0)) return null;
  const unit = m[2] === "'" ? "ft" : m[2] === '"' ? "in" : (m[2] || defaultUnit);
  const feet =
    unit === "ft" ? val :
    unit === "in" ? val / 12 :
    unit === "cm" ? val / 30.48 :
    unit === "mm" ? val / 304.8 : val;
  return { px: feet * PX_PER_FT, label: `${val} ${unit}` };
}

function formatPxToDim(px, unit = "ft") {
  const feet = px / PX_PER_FT;
  if (unit === "in") return `${(feet * 12).toFixed(1)} in`;
  if (unit === "mm") return `${(feet * 304.8).toFixed(0)} mm`;
  if (unit === "cm") return `${(feet * 30.48).toFixed(1)} cm`;
  return `${feet.toFixed(2)} ft`;
}

function parseClearanceToInches(input) {
  const match = String(input || "").trim().toLowerCase().match(/^([0-9]+(?:\.[0-9]+)?)\s*(ft|in|mm|cm|'|")?$/);
  if (!match) return null;
  const value = parseFloat(match[1]);
  const unit = match[2] === "'" ? "ft" : match[2] === '"' ? "in" : (match[2] || projectMeta?.units || "ft");
  if (unit === "ft") return value * 12;
  if (unit === "in") return value;
  if (unit === "cm") return value / 2.54;
  if (unit === "mm") return value / 25.4;
  return null;
}

function configureUpperClearanceControls() {
  const setting = projectMeta?.baseToUpperClearance || {};
  const standardInches = Number(setting.standardInches) || 18;
  standardUpperClearanceLabel.textContent = formatPxToDim(
    (standardInches / 12) * PX_PER_FT,
    projectMeta?.units || "ft",
  );

  const customInches = Number(setting.customInches);
  const isCustom = setting.mode === "custom";
  radUpperClearanceStandard.checked = !isCustom;
  radUpperClearanceCustom.checked = isCustom;
  upperClearanceCustom.disabled = !isCustom;
  upperClearanceCustom.value = isCustom && customInches >= 0
    ? formatPxToDim((customInches / 12) * PX_PER_FT, projectMeta?.units || "ft")
    : formatPxToDim((standardInches / 12) * PX_PER_FT, projectMeta?.units || "ft");
}

function getCanvasPoint(evt) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (evt.clientX - rect.left) * scaleX,
    y: (evt.clientY - rect.top) * scaleY,
  };
}

function getLineLength(el) {
  return Math.hypot(el.x2 - el.x1, el.y2 - el.y1);
}

function getSnapAnchors() {
  const anchors = [];
  for (const el of currentPage()?.elements || []) {
    if (el.type === "line") {
      anchors.push({ x: el.x1, y: el.y1, label: "endpoint" });
      anchors.push({ x: el.x2, y: el.y2, label: "endpoint" });
      anchors.push({ x: (el.x1 + el.x2) / 2, y: (el.y1 + el.y2) / 2, label: "midpoint" });
    } else if (el.type === "rect") {
      anchors.push({ x: el.x, y: el.y, label: "corner" });
      anchors.push({ x: el.x + el.w, y: el.y, label: "corner" });
      anchors.push({ x: el.x, y: el.y + el.h, label: "corner" });
      anchors.push({ x: el.x + el.w, y: el.y + el.h, label: "corner" });
      anchors.push({ x: el.x + el.w / 2, y: el.y + el.h / 2, label: "center" });
    } else if (el.type === "circle") {
      anchors.push({ x: el.cx, y: el.cy, label: "center" });
    }
  }
  return anchors;
}

function findNearestAnchor(pt) {
  let nearest = null;
  let nearestDist = POINT_SNAP_PX;
  for (const anchor of getSnapAnchors()) {
    const d = Math.hypot(pt.x - anchor.x, pt.y - anchor.y);
    if (d < nearestDist) {
      nearest = anchor;
      nearestDist = d;
    }
  }
  return nearest;
}

function snapPoint(pt, origin = null) {
  activeSnapGuide = null;
  if (!chkSnap.checked) return pt;

  const anchor = findNearestAnchor(pt);
  if (anchor) {
    activeSnapGuide = { kind: "point", label: anchor.label, point: anchor };
    return { x: anchor.x, y: anchor.y };
  }

  const snapped = {
    x: Math.round(pt.x / GRID_SNAP_PX) * GRID_SNAP_PX,
    y: Math.round(pt.y / GRID_SNAP_PX) * GRID_SNAP_PX,
  };

  if (!origin) {
    activeSnapGuide = { kind: "grid", label: "grid", point: snapped };
    return snapped;
  }

  const dx = snapped.x - origin.x;
  const dy = snapped.y - origin.y;
  const length = Math.hypot(dx, dy);
  if (length < 4) return snapped;

  let angle = Math.atan2(dy, dx);
  const snapStep = (ANGLE_SNAP_DEG * Math.PI) / 180;
  const snappedAngle = Math.round(angle / snapStep) * snapStep;
  const angleDelta = Math.abs(angle - snappedAngle) * 180 / Math.PI;
  let finalPoint = snapped;
  if (angleDelta <= ANGLE_SNAP_DEG / 2) {
    finalPoint = {
      x: origin.x + Math.cos(snappedAngle) * length,
      y: origin.y + Math.sin(snappedAngle) * length,
    };
    activeSnapGuide = { kind: "angle", label: `${Math.round(snappedAngle * 180 / Math.PI)}°`, point: finalPoint };
  }

  if (chkEqualLength.checked) {
    const candidateLength = Math.hypot(finalPoint.x - origin.x, finalPoint.y - origin.y);
    let best = null;
    let bestDelta = EQUAL_LENGTH_SNAP_PX;
    for (const el of currentPage()?.elements || []) {
      if (el.type !== "line") continue;
      const existingLength = getLineLength(el);
      const delta = Math.abs(candidateLength - existingLength);
      if (delta < bestDelta) {
        best = el;
        bestDelta = delta;
      }
    }
    if (best) {
      const ux = (finalPoint.x - origin.x) / candidateLength;
      const uy = (finalPoint.y - origin.y) / candidateLength;
      finalPoint = {
        x: origin.x + ux * getLineLength(best),
        y: origin.y + uy * getLineLength(best),
      };
      activeSnapGuide = { kind: "equal", label: "equal length", point: finalPoint, element: best };
    }
  }

  return finalPoint;
}

function distToSegment(p, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(p.x - a.x, p.y - a.y);
  let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

function hitTest(pt) {
  const elements = currentPage().elements;
  for (let i = elements.length - 1; i >= 0; i--) {
    const el = elements[i];
    if (el.type === "line") {
      if (distToSegment(pt, { x: el.x1, y: el.y1 }, { x: el.x2, y: el.y2 }) <= 8) return el;
    } else if (el.type === "rect") {
      if (pt.x >= el.x - 4 && pt.x <= el.x + el.w + 4 && pt.y >= el.y - 4 && pt.y <= el.y + el.h + 4) return el;
    } else if (el.type === "circle") {
      const d = Math.hypot(pt.x - el.cx, pt.y - el.cy);
      if (Math.abs(d - el.r) <= 8 || d <= el.r) return el;
    } else if (el.type === "pen") {
      for (let j = 1; j < el.points.length; j++) {
        if (distToSegment(pt, el.points[j - 1], el.points[j]) <= 8) return el;
      }
    } else if (el.type === "text" || el.type === "note") {
      const b = getElementBounds(el);
      if (pt.x >= b.minX - 4 && pt.x <= b.maxX + 4 && pt.y >= b.minY - 4 && pt.y <= b.maxY + 4) return el;
    }
  }
  return null;
}

function moveElement(el, dx, dy) {
  if (el.type === "line") {
    el.x1 += dx; el.y1 += dy; el.x2 += dx; el.y2 += dy;
  } else if (el.type === "rect") {
    el.x += dx; el.y += dy;
  } else if (el.type === "circle") {
    el.cx += dx; el.cy += dy;
  } else if (el.type === "pen") {
    el.points.forEach((p) => { p.x += dx; p.y += dy; });
  } else if (el.type === "text" || el.type === "note") {
    el.x += dx; el.y += dy;
  }
}

function drawGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#f5f1eb";
  ctx.lineWidth = 1;
  for (let x = 0; x <= canvas.width; x += GRID_SNAP_PX) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += GRID_SNAP_PX) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }
  ctx.strokeStyle = "#ede6da";
  ctx.lineWidth = 1;
  for (let x = 0; x <= canvas.width; x += 20) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += 20) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }
}

function drawSnapGuides() {
  if (!activeSnapGuide) return;
  const guide = activeSnapGuide;
  ctx.save();
  ctx.strokeStyle = guide.kind === "equal" ? "#15803d" : "#2563eb";
  ctx.fillStyle = guide.kind === "equal" ? "#15803d" : "#2563eb";
  ctx.lineWidth = 1.5;
  ctx.setLineDash(guide.kind === "equal" ? [5, 3] : []);

  if (guide.element) {
    ctx.beginPath();
    ctx.moveTo(guide.element.x1, guide.element.y1);
    ctx.lineTo(guide.element.x2, guide.element.y2);
    ctx.stroke();
  }

  const p = guide.point;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = "600 11px ui-monospace, Consolas, monospace";
  ctx.fillText(guide.kind === "equal" ? "= same length" : guide.label, p.x + 8, p.y - 8);
  ctx.restore();
}

function drawElement(el, isSelected) {
  ctx.save();
  const role = el.role || "cabinet";
  const accent = isSelected
    ? "#b45309"
    : role === "floor"
    ? "#7c5a3c"
    : role === "wall"
    ? "#475569"
    : "#231f1c";
  ctx.strokeStyle = accent;
  ctx.fillStyle = accent;
  ctx.lineWidth = role !== "cabinet"
    ? REFERENCE_THICKNESS_PX
    : isSelected
    ? 2.5
    : 1.75;

  if (el.type === "line") {
    ctx.beginPath();
    ctx.moveTo(el.x1, el.y1);
    ctx.lineTo(el.x2, el.y2);
    ctx.stroke();

    const lenPx = Math.hypot(el.x2 - el.x1, el.y2 - el.y1);
    const dimText = el.dimensionLabel || formatPxToDim(lenPx, projectMeta?.units || "ft");
    const equalTag = el.equalLengthOfId ? "= " : "";
    const label = role === "cabinet" ? `${equalTag}${dimText}` : "";
    const mx = (el.x1 + el.x2) / 2;
    const my = (el.y1 + el.y2) / 2 - 8;
    if (label) {
      ctx.font = "600 12px ui-monospace, Consolas, monospace";
      ctx.fillStyle = role === "wall" ? "#475569" : "#b45309";
      ctx.fillText(label, mx + 4, my);
    }
  } else if (el.type === "rect") {
    ctx.fillStyle = isSelected
      ? "rgba(180, 83, 9, 0.08)"
      : role === "wall"
      ? "rgba(71, 85, 105, 0.12)"
      : role === "floor"
      ? "rgba(124, 90, 60, 0.12)"
      : "rgba(35, 31, 28, 0.03)";
    ctx.fillRect(el.x, el.y, el.w, el.h);
    ctx.strokeRect(el.x, el.y, el.w, el.h);

    if (role === "cabinet" && isBaseCabinetElement(el)) {
      ctx.fillStyle = "rgba(124, 90, 60, 0.18)";
      ctx.strokeStyle = "#7c5a3c";
      ctx.lineWidth = 1;
      ctx.fillRect(el.x, el.y + el.h, el.w, REFERENCE_THICKNESS_PX);
      ctx.strokeRect(el.x, el.y + el.h, el.w, REFERENCE_THICKNESS_PX);
    }

    const wLabel = el.widthLabel || formatPxToDim(el.w, projectMeta?.units || "ft");
    const hLabel = el.heightLabel || el.lengthLabel || formatPxToDim(el.h, projectMeta?.units || "ft");
    if (role === "cabinet") drawCabinetSchematic(el);
    if (role === "cabinet") {
      ctx.font = "600 12px ui-monospace, Consolas, monospace";
      ctx.fillStyle = "#b45309";
      ctx.fillText(`${wLabel} × ${hLabel}`, el.x + 6, el.y + 16);

      const wallWidthPx = (4 * PX_PER_FT) / 12;
      const wallHeightPx = 8 * PX_PER_FT;
      const wallBottomPx = el.y + el.h;
      const wallTopPx = wallBottomPx - wallHeightPx;
      if (el.leftWall) {
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = wallWidthPx;
        ctx.beginPath();
        ctx.moveTo(el.x - wallWidthPx / 2, wallBottomPx);
        ctx.lineTo(el.x - wallWidthPx / 2, wallTopPx);
        ctx.stroke();
      }
      if (el.rightWall) {
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = wallWidthPx;
        ctx.beginPath();
        ctx.moveTo(el.x + el.w + wallWidthPx / 2, wallBottomPx);
        ctx.lineTo(el.x + el.w + wallWidthPx / 2, wallTopPx);
        ctx.stroke();
      }
    }
  } else if (el.type === "circle") {
    ctx.beginPath();
    ctx.arc(el.cx, el.cy, el.r, 0, Math.PI * 2);
    ctx.stroke();

    const label = el.dimensionLabel || `Dia: ${formatPxToDim(el.r * 2, projectMeta?.units || "ft")}`;
    ctx.font = "600 12px ui-monospace, Consolas, monospace";
    ctx.fillStyle = "#b45309";
    ctx.fillText(label, el.cx - 32, el.cy + 4);
  } else if (el.type === "pen" && el.points.length > 1) {
    ctx.beginPath();
    ctx.moveTo(el.points[0].x, el.points[0].y);
    for (let i = 1; i < el.points.length; i++) ctx.lineTo(el.points[i].x, el.points[i].y);
    ctx.stroke();
  } else if (el.type === "text") {
    ctx.font = "600 14px -apple-system, Segoe UI, sans-serif";
    ctx.fillText(el.text || "Text", el.x, el.y);
  } else if (el.type === "note") {
    drawNoteTargetConnector(el);
    const layout = getNoteLayout(el);
    ctx.fillStyle = "#fffbeb";
    ctx.strokeStyle = isSelected ? "#b45309" : "#f59e0b";
    ctx.lineWidth = isSelected ? 2 : 1.25;
    ctx.fillRect(el.x, el.y - 16, layout.w, layout.h);
    ctx.strokeRect(el.x, el.y - 16, layout.w, layout.h);
    ctx.fillStyle = "#231f1c";
    ctx.font = "600 11px -apple-system, Segoe UI, sans-serif";
    ctx.fillText("NOTE:", el.x + 8, el.y);
    ctx.font = "12px -apple-system, Segoe UI, sans-serif";
    layout.lines.forEach((line, idx) => {
      ctx.fillText(line, el.x + 8, el.y + 16 + idx * 16);
    });
  }
  ctx.restore();
}

function renderCanvas() {
  drawGrid();
  const page = currentPage();
  if (!page) return;
  for (const el of page.elements) {
    drawElement(el, selectedIds.has(el.id));
  }
  if (draftElement) drawElement(draftElement, true);
  drawSnapGuides();
  if (isMarquee && marqueeRect) {
    ctx.save();
    ctx.strokeStyle = "#b45309";
    ctx.fillStyle = "rgba(180, 83, 9, 0.10)";
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.5;
    ctx.fillRect(marqueeRect.x, marqueeRect.y, marqueeRect.w, marqueeRect.h);
    ctx.strokeRect(marqueeRect.x, marqueeRect.y, marqueeRect.w, marqueeRect.h);
    ctx.restore();
  }
}

function renderPageTabs() {
  pageTitleInput.value = currentPage().title;
  pageTabs.innerHTML = pages
    .map(
      (p, idx) =>
        `<button class="btn ${idx === currentPageIdx ? "active" : ""}" data-page-idx="${idx}" type="button">${p.title} (${p.elements.length})</button>`
    )
    .join("");
}

function syncInspector() {
  if (selectedIds.size > 1) {
    noSelectionMsg.style.display = "none";
    multiSelectionMsg.style.display = "block";
    multiSelectionCount.textContent = `${selectedIds.size} elements selected`;
    inspectorFields.style.display = "none";
    return;
  }

  multiSelectionMsg.style.display = "none";
  const el = getSingleSelected();
  if (!el) {
    noSelectionMsg.style.display = "block";
    inspectorFields.style.display = "none";
    return;
  }
  noSelectionMsg.style.display = "none";
  inspectorFields.style.display = "block";
  propType.value = `${el.type.toUpperCase()} (${el.id.slice(0, 8)})`;
  propElementName.value = el.name || "";

  if (el.type === "line" || el.type === "circle") {
    dimensionGroup.style.display = "flex";
    rectDimGroup.style.display = "none";
    dimensionLabel.textContent = el.type === "circle" ? "Diameter (e.g. 20 ft, 36 in)" : "Length (e.g. 20 ft, 24 in)";
    const px = el.type === "circle" ? el.r * 2 : Math.hypot(el.x2 - el.x1, el.y2 - el.y1);
    propDimension.value = el.dimensionLabel || formatPxToDim(px, projectMeta?.units || "ft");
  } else if (el.type === "rect") {
    dimensionGroup.style.display = "none";
    rectDimGroup.style.display = "flex";
    propRectWidth.value = el.widthLabel || formatPxToDim(el.w, projectMeta?.units || "ft");
    propRectHeight.value = el.heightLabel || el.lengthLabel || formatPxToDim(el.h, projectMeta?.units || "ft");
    const isCabinet = (el.role || "cabinet") === "cabinet";
    standardHeightOption.style.display = isCabinet ? "flex" : "none";
    chkStandardHeight.checked = Boolean(el.useStandardHeight);
    propRectHeight.readOnly = isCabinet && el.useStandardHeight;
  } else {
    dimensionGroup.style.display = "none";
    rectDimGroup.style.display = "none";
    standardHeightOption.style.display = "none";
  }

  if (el.type === "line" || el.type === "rect") {
    if (el.type === "rect" && (el.role || "cabinet") === "cabinet") {
      cabinetRunGroup.style.display = "flex";
      const sections = getCabinetSections(el);
      propCabinetCount.value = String(sections.length);
      cabinetSectionList.innerHTML = sections
        .map((section, idx) => `
          <div data-cabinet-section="${idx}" style="display:grid; grid-template-columns:44px minmax(0,1fr) minmax(0,1.35fr); gap:6px; align-items:center;">
            <span class="badge">${idx + 1}</span>
            <input class="input-wire mono section-width" type="text"
              value="${section.widthLabel || formatPxToDim(el.w * section.widthRatio, projectMeta?.units || "ft")}"
              aria-label="Cabinet ${idx + 1} width" />
            <select class="input-wire section-type" aria-label="Cabinet ${idx + 1} type">
              ${getCabinetSectionOptions(section.cabinetType || "base_doors")}
            </select>
          </div>
        `)
        .join("");
    } else {
      cabinetRunGroup.style.display = "none";
    }
  } else {
    cabinetRunGroup.style.display = "none";
  }

  const isBaseCabinet = isBaseCabinetElement(el);
  cabinetWallGroup.style.display = isBaseCabinet ? "flex" : "none";
  if (isBaseCabinet) {
    const hasLeftWall = Boolean(el.leftWall);
    const hasRightWall = Boolean(el.rightWall);
    btnToggleLeftWall.textContent = hasLeftWall ? "Remove Left Wall" : "Add Left Wall";
    btnToggleRightWall.textContent = hasRightWall ? "Remove Right Wall" : "Add Right Wall";
  }

  if (el.type === "text" || el.type === "note") {
    textGroup.style.display = "flex";
    propText.value = el.text || "";
    document.getElementById("textLabel").textContent =
      el.type === "note" ? "Note Text" : "Text Label";
  } else {
    textGroup.style.display = "none";
  }

  if (el.type === "note") {
    noteGroup.style.display = "flex";
    propNoteCategory.value = el.category || "reference";
    const target = findElementById(el.targetId);
    propNoteTarget.value = target
      ? `${describeElement(target)} (${el.targetId.slice(0, 8)})`
      : "Page-level / no element";
    propNoteStatus.value = el.status || "draft";
    noteTargetSummary.textContent = el.targetId
      ? `Attached to ${describeElement(target)}. The dotted line identifies that target on the page.`
      : "Page-level note with no element attachment.";
    btnReviewNote.disabled = el.status === "reviewed";
  } else {
    noteGroup.style.display = "none";
  }
}

function renderAll() {
  renderPageTabs();
  renderCanvas();
  syncInspector();
  updateHistoryButtons();
}

// Tool selection
function setActiveTool(tool) {
  const btn = toolBar.querySelector(`[data-tool="${tool}"]`);
  if (!btn) return;
  activeTool = btn.dataset.tool;
  toolBar.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("active", b === btn));
  renderAll();
}

toolBar.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-tool]");
  if (btn) setActiveTool(btn.dataset.tool);
});

chkSnap.addEventListener("change", () => {
  snapStatus.textContent = chkSnap.checked ? "Snap: grid + points" : "Snap: off";
  renderCanvas();
});

chkEqualLength.addEventListener("change", () => {
  snapStatus.textContent = chkSnap.checked
    ? `Snap: grid + points${chkEqualLength.checked ? " + equal" : ""}`
    : "Snap: off";
  renderCanvas();
});

// Canvas interactions
canvas.addEventListener("mousedown", (e) => {
  let pt = getCanvasPoint(e);
  if (activeTool === "select") {
    const dividerHit = hitCabinetDivider(pt);
    if (dividerHit) {
      pushUndoSnapshot();
      selectedIds = new Set([dividerHit.el.id]);
      schematicDividerDrag = dividerHit;
      isDrawing = true;
      dragLast = pt;
      renderAll();
      return;
    }

    const hit = hitTest(pt);
    if (hit) {
      if (e.shiftKey) {
        if (selectedIds.has(hit.id)) selectedIds.delete(hit.id);
        else selectedIds.add(hit.id);
        renderAll();
        return;
      }
      if (!selectedIds.has(hit.id)) {
        selectedIds = new Set([hit.id]);
      }
      pushUndoSnapshot();
      isDrawing = true;
      dragLast = pt;
      renderAll();
      return;
    }

    if (!e.shiftKey) selectedIds.clear();
    isDrawing = true;
    isMarquee = true;
    dragStart = pt;
    marqueeRect = { x: pt.x, y: pt.y, w: 0, h: 0 };
    renderAll();
    return;
  }

  if (activeTool === "erase") {
    const hit = hitTest(pt);
    if (hit) {
      pushUndoSnapshot();
      currentPage().elements = currentPage().elements.filter((el) => el.id !== hit.id);
      selectedIds.delete(hit.id);
      renderAll();
    }
    return;
  }

  if (activeTool === "text") {
    const content = window.prompt("Enter text label:", "Base Cabinet");
    if (!content) return;
    pushUndoSnapshot();
    const el = { id: uid(), type: "text", x: pt.x, y: pt.y, text: content.trim() };
    currentPage().elements.push(el);
    selectedIds = new Set([el.id]);
    renderAll();
    return;
  }

  if (activeTool === "note") {
    const selected = getSingleSelected();
    const target = selected && selected.type !== "note" ? selected : null;
    pushUndoSnapshot();
    const el = {
      id: uid(),
      type: "note",
      x: pt.x,
      y: pt.y,
      text: "",
      targetId: target?.id || null,
      scope: target ? "element" : "page",
      category: "reference",
      status: "draft",
    };
    currentPage().elements.push(el);
    selectedIds = new Set([el.id]);
    activeTool = "select";
    toolBar.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("active", b.dataset.tool === "select"));
    renderAll();
    propText.focus();
    propText.select();
    showNotice("Note created. Enter its text and category in the inspector, then mark it reviewed.");
    return;
  }

  pushUndoSnapshot();
  isDrawing = true;
  pt = snapPoint(pt);
  dragStart = pt;
  if (activeTool === "line") {
    draftElement = { id: uid(), type: "line", x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y };
  } else if (activeTool === "rect") {
    draftElement = { id: uid(), type: "rect", x: pt.x, y: pt.y, w: 0, h: 0 };
  } else if (activeTool === "circle") {
    draftElement = { id: uid(), type: "circle", cx: pt.x, cy: pt.y, r: 5 };
  } else if (activeTool === "pen") {
    draftElement = { id: uid(), type: "pen", points: [pt] };
  }
});

canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;
  let pt = getCanvasPoint(e);

  if (schematicDividerDrag) {
    const ratio = (pt.x - schematicDividerDrag.sectionX) / schematicDividerDrag.sectionW;
    setCabinetDividerRatio(schematicDividerDrag.el, schematicDividerDrag.sectionIdx, ratio);
    renderCanvas();
    return;
  }

  if (activeTool === "select" && isMarquee && dragStart) {
    marqueeRect = {
      x: Math.min(dragStart.x, pt.x),
      y: Math.min(dragStart.y, pt.y),
      w: Math.abs(pt.x - dragStart.x),
      h: Math.abs(pt.y - dragStart.y),
    };
    renderCanvas();
    return;
  }

  if (activeTool === "select" && selectedIds.size > 0 && dragLast) {
    const dx = pt.x - dragLast.x;
    const dy = pt.y - dragLast.y;
    currentPage().elements.forEach((el) => {
      if (selectedIds.has(el.id)) moveElement(el, dx, dy);
    });
    dragLast = pt;
    renderCanvas();
    return;
  }

  if (!draftElement) return;
  if (draftElement.type === "line") {
    pt = snapPoint(pt, dragStart);
    draftElement.x2 = pt.x;
    draftElement.y2 = pt.y;
  } else if (draftElement.type === "rect") {
    pt = snapPoint(pt);
    draftElement.x = Math.min(dragStart.x, pt.x);
    draftElement.y = Math.min(dragStart.y, pt.y);
    draftElement.w = Math.abs(pt.x - dragStart.x);
    draftElement.h = Math.abs(pt.y - dragStart.y);
  } else if (draftElement.type === "circle") {
    pt = snapPoint(pt);
    draftElement.r = Math.max(5, Math.hypot(pt.x - dragStart.x, pt.y - dragStart.y));
  } else if (draftElement.type === "pen") {
    pt = snapPoint(pt);
    draftElement.points.push(pt);
  }
  snapStatus.textContent = activeSnapGuide
    ? `Snap: ${activeSnapGuide.kind === "equal" ? "equal length" : activeSnapGuide.label}`
    : chkSnap.checked ? "Snap: grid + points" : "Snap: off";
  renderCanvas();
});

window.addEventListener("mouseup", () => {
  if (!isDrawing) return;
  isDrawing = false;
  dragLast = null;
  schematicDividerDrag = null;

  if (isMarquee) {
    isMarquee = false;
    if (marqueeRect && (marqueeRect.w > 4 || marqueeRect.h > 4)) {
      const box = {
        minX: marqueeRect.x,
        minY: marqueeRect.y,
        maxX: marqueeRect.x + marqueeRect.w,
        maxY: marqueeRect.y + marqueeRect.h,
      };
      currentPage().elements.forEach((el) => {
        if (rectsIntersect(box, getElementBounds(el))) selectedIds.add(el.id);
      });
    }
    marqueeRect = null;
    renderAll();
    return;
  }

  if (draftElement) {
    if (draftElement.type === "line" && activeSnapGuide?.kind === "equal") {
      draftElement.equalLengthOfId = activeSnapGuide.element.id;
    }
    const valid =
      (draftElement.type === "line" && Math.hypot(draftElement.x2 - draftElement.x1, draftElement.y2 - draftElement.y1) > 4) ||
      (draftElement.type === "rect" && draftElement.w > 4 && draftElement.h > 4) ||
      (draftElement.type === "circle" && draftElement.r >= 5) ||
      (draftElement.type === "pen" && draftElement.points.length > 2);

    if (valid) {
      currentPage().elements.push(draftElement);
      selectedIds = new Set([draftElement.id]);
    } else {
      undoStack.pop();
    }
    draftElement = null;
    activeSnapGuide = null;
    snapStatus.textContent = chkSnap.checked ? "Snap: grid + points" : "Snap: off";
    renderAll();
  }
});

// Inspector updates
btnApplyDim.addEventListener("click", () => {
  const el = getSingleSelected();
  if (!el) return;
  const parsed = parseDimensionToPx(propDimension.value, projectMeta?.units || "ft");
  if (!parsed) {
    showNotice("Enter a valid positive dimension like '20 ft', '24 in', or '600 mm'.", true);
    return;
  }
  pushUndoSnapshot();
  if (el.type === "line") {
    const angle = Math.atan2(el.y2 - el.y1, el.x2 - el.x1);
    el.x2 = el.x1 + Math.cos(angle) * parsed.px;
    el.y2 = el.y1 + Math.sin(angle) * parsed.px;
    el.dimensionLabel = parsed.label;
  } else if (el.type === "circle") {
    el.r = parsed.px / 2;
    el.dimensionLabel = `Dia: ${parsed.label}`;
  }
  renderAll();
});

btnApplyRectDim.addEventListener("click", () => {
  const el = getSingleSelected();
  if (!el || el.type !== "rect") return;
  const parsedW = parseDimensionToPx(propRectWidth.value, projectMeta?.units || "ft");
  const parsedH = parseDimensionToPx(propRectHeight.value, projectMeta?.units || "ft");
  if (!parsedW || (!el.useStandardHeight && !parsedH)) {
    showNotice("Enter valid positive Width and Height like '36 in' and '34.5 in'.", true);
    return;
  }
  pushUndoSnapshot();
  el.w = parsedW.px;
  el.widthLabel = parsedW.label;
  if (el.useStandardHeight) {
    applyStandardCabinetHeight(el);
  } else {
    el.h = parsedH.px;
    el.heightLabel = parsedH.label;
  }
  renderAll();
});

btnApplyElementName.addEventListener("click", () => {
  const el = getSingleSelected();
  if (!el) return;
  pushUndoSnapshot();
  const name = propElementName.value.trim();
  if (name) el.name = name;
  else delete el.name;
  renderAll();
});

chkStandardHeight.addEventListener("change", () => {
  const el = getSingleSelected();
  if (!el || el.type !== "rect" || (el.role || "cabinet") !== "cabinet") return;
  pushUndoSnapshot();
  el.useStandardHeight = chkStandardHeight.checked;
  propRectHeight.readOnly = el.useStandardHeight;
  if (el.useStandardHeight) applyStandardCabinetHeight(el);
  propRectHeight.value = el.heightLabel || formatPxToDim(el.h, projectMeta?.units || "ft");
  renderAll();
});

function toggleCabinetWall(side) {
  const el = getSingleSelected();
  if (!el || !isBaseCabinetElement(el)) return;
  pushUndoSnapshot();
  const prop = side === "left"
    ? "leftWall"
    : side === "right"
    ? "rightWall"
    : null;
  if (!prop) return;
  if (el[prop]) {
    delete el[prop];
    showNotice(`${side === "left" ? "Left" : "Right"} wall removed from the cabinet.`);
  } else {
    el[prop] = { heightIn: 96 };
    showNotice(`${side === "left" ? "Left" : "Right"} wall added at 8 ft.`);
  }
  renderAll();
}

btnToggleLeftWall.addEventListener("click", () => {
  toggleCabinetWall("left");
});
btnToggleRightWall.addEventListener("click", () => {
  toggleCabinetWall("right");
});

btnApplyText.addEventListener("click", () => {
  const el = getSingleSelected();
  if (!el) return;
  pushUndoSnapshot();
  el.text = propText.value;
  if (el.type === "note") {
    const guessedCategory = inferNoteCategory(el.text);
    el.category = guessedCategory;
    el.status = "draft";
    propNoteCategory.value = guessedCategory;
    showNotice(`Note category guessed as ${guessedCategory}. You can change it in the inspector.`);
  }
  renderAll();
});

propText.addEventListener("input", () => {
  const el = getSingleSelected();
  if (!el || el.type !== "note") return;
  propNoteCategory.value = inferNoteCategory(propText.value);
});

propNoteCategory.addEventListener("change", () => {
  const el = getSingleSelected();
  if (!el || el.type !== "note") return;
  pushUndoSnapshot();
  el.category = propNoteCategory.value;
  el.status = "draft";
  renderAll();
});

btnReviewNote.addEventListener("click", () => {
  const el = getSingleSelected();
  if (!el || el.type !== "note" || el.status === "reviewed") return;
  pushUndoSnapshot();
  el.status = "reviewed";
  showNotice("Note marked as reviewed. It remains a 2D sketch note until you explicitly choose to apply notes to 3D.");
  renderAll();
});

btnDivideCabinetRun.addEventListener("click", () => {
  const el = getSingleSelected();
  if (!el || el.type !== "rect") return;
  const count = Math.max(1, Math.min(20, parseInt(propCabinetCount.value, 10) || 1));
  propCabinetCount.value = String(count);
  const existing = getCabinetSections(el);
  const ratio = 1 / count;
  cabinetSectionList.innerHTML = Array.from({ length: count }, (_, idx) => {
    const section = existing[idx] || existing[existing.length - 1] || {};
    const width = formatPxToDim(el.w * ratio, projectMeta?.units || "ft");
    return `
      <div data-cabinet-section="${idx}" style="display:grid; grid-template-columns:44px minmax(0,1fr) minmax(0,1.35fr); gap:6px; align-items:center;">
        <span class="badge">${idx + 1}</span>
        <input class="input-wire mono section-width" type="text" value="${width}"
          aria-label="Cabinet ${idx + 1} width" />
        <select class="input-wire section-type" aria-label="Cabinet ${idx + 1} type">
          ${getCabinetSectionOptions(section.cabinetType || el.cabinetType || "base_doors")}
        </select>
      </div>
    `;
  }).join("");
});

btnApplyCabinetRun.addEventListener("click", () => {
  const el = getSingleSelected();
  if (!el || el.type !== "rect") return;
  const rows = [...cabinetSectionList.querySelectorAll("[data-cabinet-section]")];
  if (rows.length === 0) return;

  const sections = rows.map((row) => ({
    id: uid(),
    widthLabel: row.querySelector(".section-width").value.trim(),
    cabinetType: row.querySelector(".section-type").value,
  }));
  const parsedWidths = sections.map((section) => parseDimensionToPx(section.widthLabel, projectMeta?.units || "ft"));
  if (parsedWidths.some((width) => !width)) {
    showNotice("Enter a valid positive width for every cabinet section.", true);
    return;
  }

  const totalPx = parsedWidths.reduce((sum, width) => sum + width.px, 0);
  if (Math.abs(totalPx - el.w) > 2) {
    showNotice(`Cabinet section widths must add up to the full run (${formatPxToDim(el.w, projectMeta?.units || "ft")}).`, true);
    return;
  }

  pushUndoSnapshot();
  el.cabinetSections = sections.map((section, idx) => ({
    ...section,
    widthRatio: parsedWidths[idx].px / el.w,
  }));
  el.cabinetType = el.cabinetSections[0].cabinetType;
  if (el.useStandardHeight) applyStandardCabinetHeight(el);
  propCabinetCount.value = String(el.cabinetSections.length);
  renderAll();
});

function deleteSelectedElements() {
  if (selectedIds.size === 0) return;
  pushUndoSnapshot();
  currentPage().elements = currentPage().elements.filter((el) => !selectedIds.has(el.id));
  selectedIds.clear();
  renderAll();
}

function copySelectedElements() {
  const elements = currentPage()?.elements.filter((el) => selectedIds.has(el.id)) || [];
  if (elements.length === 0) return;
  copiedElements = elements.map(cloneElementWithNewIds);
  pasteOffsetCount = 0;
}

function pasteCopiedElements() {
  if (copiedElements.length === 0) return;
  pushUndoSnapshot();
  pasteOffsetCount += 1;
  const offset = pasteOffsetCount * 16;
  const pasted = copiedElements.map((element) => {
    const clone = cloneElementWithNewIds(element);
    offsetElement(clone, offset);
    return clone;
  });
  currentPage().elements.push(...pasted);
  selectedIds = new Set(pasted.map((element) => element.id));
  renderAll();
}

function undo() {
  if (undoStack.length === 0) return;
  redoStack.push({ pages: clonePages(pages), currentPageIdx });
  const previous = undoStack.pop();
  pages = previous.pages;
  currentPageIdx = Math.min(previous.currentPageIdx, pages.length - 1);
  selectedIds.clear();
  renderAll();
}

function redo() {
  if (redoStack.length === 0) return;
  undoStack.push({ pages: clonePages(pages), currentPageIdx });
  const next = redoStack.pop();
  pages = next.pages;
  currentPageIdx = Math.min(next.currentPageIdx, pages.length - 1);
  selectedIds.clear();
  renderAll();
}

async function savePages() {
  if (!activeSlug) return;
  try {
    const saved = await saveSketches(activeSlug, pages);
    pages = saved.pages;
    showNotice(`Saved ${pages.length} page(s) to ./jobs/${activeSlug}/sketches/`);
  } catch (err) {
    showNotice(err.message, true);
  }
}

btnDeleteSelected.addEventListener("click", deleteSelectedElements);
btnClearSelection.addEventListener("click", () => {
  selectedIds.clear();
  renderAll();
});

btnCopy.addEventListener("click", copySelectedElements);
btnPaste.addEventListener("click", pasteCopiedElements);
btnDelete.addEventListener("click", deleteSelectedElements);

window.addEventListener("keydown", (e) => {
  const isEditingText = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
  const modifier = e.ctrlKey || e.metaKey;
  const key = e.key.toLowerCase();

  if (isEditingText) return;

  if (!modifier && e.key === "Escape") {
    e.preventDefault();
    isDrawing = false;
    isMarquee = false;
    dragStart = null;
    dragLast = null;
    marqueeRect = null;
    draftElement = null;
    activeSnapGuide = null;
    selectedIds.clear();
    renderAll();
    return;
  }

  if (!modifier) {
    const toolShortcuts = {
      v: "select",
      l: "line",
      r: "rect",
      c: "circle",
      p: "pen",
      t: "text",
      n: "note",
      e: "erase",
    };
    if (toolShortcuts[key]) {
      e.preventDefault();
      setActiveTool(toolShortcuts[key]);
      return;
    }
  }

  if (modifier && !isEditingText && key === "s") {
    e.preventDefault();
    savePages();
    return;
  }
  if (modifier && !isEditingText && key === "c") {
    e.preventDefault();
    copySelectedElements();
    return;
  }
  if (modifier && !isEditingText && key === "v") {
    e.preventDefault();
    pasteCopiedElements();
    return;
  }
  if (modifier && !isEditingText && key === "z") {
    e.preventDefault();
    if (e.shiftKey) redo();
    else undo();
    return;
  }
  if (modifier && !isEditingText && key === "y") {
    e.preventDefault();
    redo();
    return;
  }
  if ((e.key === "Delete" || e.key === "Backspace") && !isEditingText) {
    e.preventDefault();
    deleteSelectedElements();
  }
});

// Pages & Clear actions
pageTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-page-idx]");
  if (!btn) return;
  currentPageIdx = Number(btn.dataset.pageIdx);
  selectedIds.clear();
  renderAll();
});

btnAddPage.addEventListener("click", () => {
  pushUndoSnapshot();
  const nextNum = pages.length + 1;
  pages.push({ schemaVersion: 1, id: uid(), pageNumber: nextNum, title: `Page ${nextNum}`, elements: [] });
  currentPageIdx = pages.length - 1;
  selectedIds.clear();
  renderAll();
});

btnRenamePage.addEventListener("click", () => {
  const title = pageTitleInput.value.trim();
  if (!title) return;
  pushUndoSnapshot();
  currentPage().title = title;
  renderAll();
});

btnClearPage.addEventListener("click", () => {
  pushUndoSnapshot();
  currentPage().elements = [];
  selectedIds.clear();
  renderAll();
});

btnClearSketch.addEventListener("click", () => {
  pushUndoSnapshot();
  pages = [{ schemaVersion: 1, id: uid(), pageNumber: 1, title: "Page 1", elements: [] }];
  currentPageIdx = 0;
  selectedIds.clear();
  renderAll();
});

btnUndo.addEventListener("click", undo);
btnRedo.addEventListener("click", redo);
btnSave.addEventListener("click", savePages);
radUpperClearanceStandard.addEventListener("change", () => {
  upperClearanceCustom.disabled = true;
});
radUpperClearanceCustom.addEventListener("change", () => {
  upperClearanceCustom.disabled = false;
  upperClearanceCustom.focus();
});
btnApplyUpperClearance.addEventListener("click", async () => {
  if (!activeSlug) return;
  const mode = radUpperClearanceCustom.checked ? "custom" : "standard";
  let customInches = null;
  if (mode === "custom") {
    customInches = parseClearanceToInches(upperClearanceCustom.value);
    if (customInches === null || customInches < 0) {
      showNotice("Enter a valid base-to-upper clearance, such as 18 in or 1.5 ft.", true);
      return;
    }
  }

  try {
    const updated = await updateProject(activeSlug, {
      baseToUpperClearance: {
        mode,
        standardInches: 18,
        customInches,
      },
    });
    projectMeta = updated.project;
    configureUpperClearanceControls();
    showNotice(mode === "standard"
      ? "Using the 18 in standard base-to-upper clearance."
      : `Using a ${formatPxToDim((customInches / 12) * PX_PER_FT, projectMeta.units)} base-to-upper clearance.`);
  } catch (err) {
    showNotice(err.message, true);
  }
});

async function saveAndOpenModel(event) {
  event.preventDefault();
  const destination = event.currentTarget.href;
  if (!activeSlug) return;
  try {
    const saved = await saveSketches(activeSlug, pages);
    pages = saved.pages;
    window.location.href = destination;
  } catch (err) {
    showNotice(err.message, true);
  }
}

async function init() {
  try {
    const params = new URLSearchParams(window.location.search);
    let slug = params.get("job");
    if (!slug) {
      const list = await listProjects();
      if (!list.projects || list.projects.length === 0) {
        showNotice("No projects found. Create one in the Project Hub first.", true);
        return;
      }
      slug = list.projects[0].slug;
    }
    const data = await getProject(slug);
    activeSlug = data.project.slug;
    projectMeta = data.project;
    configureUpperClearanceControls();
    pages = data.pages.length ? data.pages : [{ schemaVersion: 1, id: uid(), pageNumber: 1, title: "Page 1", elements: [] }];
    sketchTitle.textContent = `2D Sketch — ${projectMeta.name}`;
    jobMeta.textContent = `Job: ${projectMeta.slug} | Units: ${projectMeta.units}`;
    const navModel3D = document.getElementById("navModel3D");
    const btnOpen3D = document.getElementById("btnOpen3D");
    if (navModel3D) {
      navModel3D.href = `model3d.html?job=${encodeURIComponent(activeSlug)}`;
      navModel3D.addEventListener("click", saveAndOpenModel);
    }
    if (btnOpen3D) {
      btnOpen3D.href = `model3d.html?job=${encodeURIComponent(activeSlug)}`;
      btnOpen3D.addEventListener("click", saveAndOpenModel);
    }
    renderAll();
  } catch (err) {
    showNotice(`Could not load project (${err.message}). Make sure python server/app_server.py is running.`, true);
  }
}

init();
