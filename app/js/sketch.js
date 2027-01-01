import { getProject, listProjects, saveSketches } from "./api.js";

const PX_PER_FT = 20;

const canvas = document.getElementById("sketchCanvas");
const ctx = canvas.getContext("2d");
const jobMeta = document.getElementById("jobMeta");
const sketchTitle = document.getElementById("sketchTitle");
const sketchNotice = document.getElementById("sketchNotice");
const toolBar = document.getElementById("toolBar");
const btnUndo = document.getElementById("btnUndo");
const btnRedo = document.getElementById("btnRedo");
const btnSave = document.getElementById("btnSave");
const btnClearPage = document.getElementById("btnClearPage");
const btnClearSketch = document.getElementById("btnClearSketch");
const btnAddPage = document.getElementById("btnAddPage");
const btnRenamePage = document.getElementById("btnRenamePage");
const pageTitleInput = document.getElementById("pageTitleInput");
const pageTabs = document.getElementById("pageTabs");

const noSelectionMsg = document.getElementById("noSelectionMsg");
const multiSelectionMsg = document.getElementById("multiSelectionMsg");
const multiSelectionCount = document.getElementById("multiSelectionCount");
const btnDeleteSelected = document.getElementById("btnDeleteSelected");
const btnClearSelection = document.getElementById("btnClearSelection");
const inspectorFields = document.getElementById("inspectorFields");
const propType = document.getElementById("propType");
const dimensionGroup = document.getElementById("dimensionGroup");
const dimensionLabel = document.getElementById("dimensionLabel");
const propDimension = document.getElementById("propDimension");
const btnApplyDim = document.getElementById("btnApplyDim");
const rectDimGroup = document.getElementById("rectDimGroup");
const propRectWidth = document.getElementById("propRectWidth");
const propRectHeight = document.getElementById("propRectHeight");
const btnApplyRectDim = document.getElementById("btnApplyRectDim");
const roleGroup = document.getElementById("roleGroup");
const propRole = document.getElementById("propRole");
const cabinetTypeGroup = document.getElementById("cabinetTypeGroup");
const propCabinetType = document.getElementById("propCabinetType");
const textGroup = document.getElementById("textGroup");
const propText = document.getElementById("propText");
const btnApplyText = document.getElementById("btnApplyText");

let activeSlug = null;
let projectMeta = null;
let pages = [];
let currentPageIdx = 0;
let activeTool = "select";
let selectedIds = new Set();

let undoStack = [];
let redoStack = [];

// Pointer interaction state
let isDrawing = false;
let isMarquee = false;
let marqueeRect = null;
let dragStart = null;
let dragLast = null;
let draftElement = null;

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

function drawCabinetSchematic(el) {
  const cType = el.cabinetType || "base_doors";
  if (el.w < 20 || el.h < 20) return;
  ctx.save();
  ctx.strokeStyle = "rgba(180, 83, 9, 0.35)";
  ctx.setLineDash([4, 3]);
  ctx.lineWidth = 1;
  if (cType === "base_doors" || cType === "tall_pantry" || cType === "upper_wall") {
    ctx.beginPath();
    ctx.moveTo(el.x + el.w / 2, el.y + 4);
    ctx.lineTo(el.x + el.w / 2, el.y + el.h - 4);
    ctx.stroke();
  } else if (cType === "sink_base") {
    const ffY = el.y + Math.min(18, el.h * 0.25);
    ctx.beginPath();
    ctx.moveTo(el.x + 4, ffY);
    ctx.lineTo(el.x + el.w - 4, ffY);
    ctx.moveTo(el.x + el.w / 2, ffY);
    ctx.lineTo(el.x + el.w / 2, el.y + el.h - 4);
    ctx.stroke();
  } else if (cType === "drawer_3" || cType === "drawer_4" || cType === "open_shelf") {
    const count = cType === "drawer_4" ? 4 : 3;
    for (let i = 1; i < count; i++) {
      const ly = el.y + (el.h * i) / count;
      ctx.beginPath();
      ctx.moveTo(el.x + 4, ly);
      ctx.lineTo(el.x + el.w - 4, ly);
      ctx.stroke();
    }
  }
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

function getCanvasPoint(evt) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (evt.clientX - rect.left) * scaleX,
    y: (evt.clientY - rect.top) * scaleY,
  };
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
  ctx.strokeStyle = "#ede6da";
  ctx.lineWidth = 1;
  for (let x = 0; x <= canvas.width; x += 20) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += 20) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }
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
  ctx.lineWidth = isSelected ? 2.5 : role !== "cabinet" ? 2.5 : 1.75;

  if (el.type === "line") {
    if (role === "floor") ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.moveTo(el.x1, el.y1);
    ctx.lineTo(el.x2, el.y2);
    ctx.stroke();
    ctx.setLineDash([]);

    const lenPx = Math.hypot(el.x2 - el.x1, el.y2 - el.y1);
    const dimText = el.dimensionLabel || formatPxToDim(lenPx, projectMeta?.units || "ft");
    const roleTag = role === "floor" ? "[FLOOR] " : role === "wall" ? "[WALL] " : "";
    const label = `${roleTag}${dimText}`;
    const mx = (el.x1 + el.x2) / 2;
    const my = (el.y1 + el.y2) / 2 - 8;
    ctx.font = "600 12px ui-monospace, Consolas, monospace";
    ctx.fillStyle = role === "wall" ? "#475569" : "#b45309";
    ctx.fillText(label, mx + 4, my);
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

    const wLabel = el.widthLabel || formatPxToDim(el.w, projectMeta?.units || "ft");
    const hLabel = el.heightLabel || el.lengthLabel || formatPxToDim(el.h, projectMeta?.units || "ft");
    const roleTag = role === "floor" ? "[FLOOR] " : role === "wall" ? "[WALL] " : "";
    if (role === "cabinet") drawCabinetSchematic(el);
    ctx.font = "600 12px ui-monospace, Consolas, monospace";
    ctx.fillStyle = role === "wall" ? "#475569" : "#b45309";
    ctx.fillText(`${roleTag}${wLabel} × ${hLabel}`, el.x + 6, el.y + 16);
    if (role === "cabinet" && el.h >= 34) {
      const cabLabel = CABINET_LABELS[el.cabinetType || "base_doors"] || "Base (Doors)";
      ctx.font = "600 11px -apple-system, Segoe UI, sans-serif";
      ctx.fillStyle = "#6e655c";
      ctx.fillText(cabLabel, el.x + 6, el.y + 32);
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
  } else {
    dimensionGroup.style.display = "none";
    rectDimGroup.style.display = "none";
  }

  if (el.type === "line" || el.type === "rect") {
    roleGroup.style.display = "flex";
    propRole.value = el.role || "cabinet";
    if (el.type === "rect" && (el.role || "cabinet") === "cabinet") {
      cabinetTypeGroup.style.display = "flex";
      propCabinetType.value = el.cabinetType || "base_doors";
    } else {
      cabinetTypeGroup.style.display = "none";
    }
  } else {
    roleGroup.style.display = "none";
    cabinetTypeGroup.style.display = "none";
  }

  if (el.type === "text" || el.type === "note") {
    textGroup.style.display = "flex";
    propText.value = el.text || "";
  } else {
    textGroup.style.display = "none";
  }
}

function renderAll() {
  renderPageTabs();
  renderCanvas();
  syncInspector();
  updateHistoryButtons();
}

// Tool selection
toolBar.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-tool]");
  if (!btn) return;
  activeTool = btn.dataset.tool;
  toolBar.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("active", b === btn));
});

// Canvas interactions
canvas.addEventListener("mousedown", (e) => {
  const pt = getCanvasPoint(e);
  if (activeTool === "select") {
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

  if (activeTool === "text" || activeTool === "note") {
    const promptMsg = activeTool === "note" ? "Enter design note:" : "Enter text label:";
    const content = window.prompt(promptMsg, activeTool === "note" ? "Use 3/4 in Birch Ply" : "Base Cabinet");
    if (!content) return;
    pushUndoSnapshot();
    const el = { id: uid(), type: activeTool, x: pt.x, y: pt.y, text: content.trim() };
    currentPage().elements.push(el);
    selectedIds = new Set([el.id]);
    renderAll();
    return;
  }

  pushUndoSnapshot();
  isDrawing = true;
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
  const pt = getCanvasPoint(e);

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
    draftElement.x2 = pt.x;
    draftElement.y2 = pt.y;
  } else if (draftElement.type === "rect") {
    draftElement.x = Math.min(dragStart.x, pt.x);
    draftElement.y = Math.min(dragStart.y, pt.y);
    draftElement.w = Math.abs(pt.x - dragStart.x);
    draftElement.h = Math.abs(pt.y - dragStart.y);
  } else if (draftElement.type === "circle") {
    draftElement.r = Math.max(5, Math.hypot(pt.x - dragStart.x, pt.y - dragStart.y));
  } else if (draftElement.type === "pen") {
    draftElement.points.push(pt);
  }
  renderCanvas();
});

window.addEventListener("mouseup", () => {
  if (!isDrawing) return;
  isDrawing = false;
  dragLast = null;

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
  if (!parsedW || !parsedH) {
    showNotice("Enter valid positive Width and Height like '36 in' and '34.5 in'.", true);
    return;
  }
  pushUndoSnapshot();
  el.w = parsedW.px;
  el.h = parsedH.px;
  el.widthLabel = parsedW.label;
  el.heightLabel = parsedH.label;
  renderAll();
});

btnApplyText.addEventListener("click", () => {
  const el = getSingleSelected();
  if (!el) return;
  pushUndoSnapshot();
  el.text = propText.value;
  renderAll();
});

propRole.addEventListener("change", () => {
  const el = getSingleSelected();
  if (!el || (el.type !== "line" && el.type !== "rect")) return;
  pushUndoSnapshot();
  el.role = propRole.value;
  renderAll();
});

propCabinetType.addEventListener("change", () => {
  const el = getSingleSelected();
  if (!el || el.type !== "rect") return;
  pushUndoSnapshot();
  el.cabinetType = propCabinetType.value;
  renderAll();
});

function deleteSelectedElements() {
  if (selectedIds.size === 0) return;
  pushUndoSnapshot();
  currentPage().elements = currentPage().elements.filter((el) => !selectedIds.has(el.id));
  selectedIds.clear();
  renderAll();
}

btnDeleteSelected.addEventListener("click", deleteSelectedElements);
btnClearSelection.addEventListener("click", () => {
  selectedIds.clear();
  renderAll();
});

window.addEventListener("keydown", (e) => {
  if ((e.key === "Delete" || e.key === "Backspace") && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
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

btnUndo.addEventListener("click", () => {
  if (undoStack.length === 0) return;
  redoStack.push({ pages: clonePages(pages), currentPageIdx });
  const prev = undoStack.pop();
  pages = prev.pages;
  currentPageIdx = Math.min(prev.currentPageIdx, pages.length - 1);
  selectedIds.clear();
  renderAll();
});

btnRedo.addEventListener("click", () => {
  if (redoStack.length === 0) return;
  undoStack.push({ pages: clonePages(pages), currentPageIdx });
  const next = redoStack.pop();
  pages = next.pages;
  currentPageIdx = Math.min(next.currentPageIdx, pages.length - 1);
  selectedIds.clear();
  renderAll();
});

btnSave.addEventListener("click", async () => {
  if (!activeSlug) return;
  try {
    const saved = await saveSketches(activeSlug, pages);
    pages = saved.pages;
    showNotice(`Saved ${pages.length} page(s) to ./jobs/${activeSlug}/sketches/`);
  } catch (err) {
    showNotice(err.message, true);
  }
});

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
    pages = data.pages.length ? data.pages : [{ schemaVersion: 1, id: uid(), pageNumber: 1, title: "Page 1", elements: [] }];
    sketchTitle.textContent = `2D Sketch — ${projectMeta.name}`;
    jobMeta.textContent = `Job: ${projectMeta.slug} | Units: ${projectMeta.units}`;
    const navModel3D = document.getElementById("navModel3D");
    const btnOpen3D = document.getElementById("btnOpen3D");
    if (navModel3D) navModel3D.href = `model3d.html?job=${encodeURIComponent(activeSlug)}`;
    if (btnOpen3D) btnOpen3D.href = `model3d.html?job=${encodeURIComponent(activeSlug)}`;
    renderAll();
  } catch (err) {
    showNotice(`Could not load project (${err.message}). Make sure python server/app_server.py is running.`, true);
  }
}

init();
