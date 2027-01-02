import { generate3DFromSketches, getProject, listProjects, saveModel } from "./api.js";

const canvas = document.getElementById("modelCanvas");
const ctx = canvas.getContext("2d");
const jobMeta = document.getElementById("jobMeta");
const modelTitle = document.getElementById("modelTitle");
const modelNotice = document.getElementById("modelNotice");
const navSketch = document.getElementById("navSketch");

const btnGenerate3D = document.getElementById("btnGenerate3D");
const btnAddPart = document.getElementById("btnAddPart");
const btnUndo = document.getElementById("btnUndo");
const btnRedo = document.getElementById("btnRedo");
const btnSaveModel = document.getElementById("btnSaveModel");
const btnZoomIn = document.getElementById("btnZoomIn");
const btnZoomOut = document.getElementById("btnZoomOut");
const btnZoomFit = document.getElementById("btnZoomFit");

const partList = document.getElementById("partList");
const noPartMsg = document.getElementById("noPartMsg");
const partInspector = document.getElementById("partInspector");
const partName = document.getElementById("partName");
const partW = document.getElementById("partW");
const partL = document.getElementById("partL");
const partH = document.getElementById("partH");
const partX = document.getElementById("partX");
const partY = document.getElementById("partY");
const partZ = document.getElementById("partZ");
const partMaterial = document.getElementById("partMaterial");
const partColor = document.getElementById("partColor");
const partNotes = document.getElementById("partNotes");
const btnApplyPart = document.getElementById("btnApplyPart");
const btnDeletePart = document.getElementById("btnDeletePart");
const measureBox = document.getElementById("measureBox");
const measureText = document.getElementById("measureText");

let activeSlug = null;
let projectMeta = null;
let model = { schemaVersion: 1, assemblies: [], parts: [], dimensions: [] };
let selectedPartId = null;
let activeMode = "select";
let measurePickA = null;
let measurePair = null;

let undoStack = [];
let redoStack = [];

// Camera state (yaw/pitch in radians, zoom scale)
let camYaw = 0.65;
let camPitch = 0.45;
let camZoom = 3.2;
let isOrbiting = false;
let orbitMoved = false;
let lastPointer = null;
let projectedFaces = [];
const hiddenPartIds = new Set();
const collapsedGroups = new Set();
const hardMapleTexture = new Image();
hardMapleTexture.src = "images/hard-maple.png";
hardMapleTexture.addEventListener("load", () => renderScene());

function createRiftSawnWhiteOakTexture() {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 1024;
  textureCanvas.height = 1024;
  const textureCtx = textureCanvas.getContext("2d");
  textureCtx.fillStyle = "#c9b58f";
  textureCtx.fillRect(0, 0, textureCanvas.width, textureCanvas.height);

  let seed = 1937;
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  for (let i = 0; i < 150; i++) {
    const x = random() * textureCanvas.width;
    const width = 1.2 + random() * 5.5;
    const offset = (random() - 0.5) * 35;
    const alpha = 0.035 + random() * 0.11;
    textureCtx.beginPath();
    textureCtx.moveTo(x, -20);
    textureCtx.bezierCurveTo(
      x + offset * 0.12,
      textureCanvas.height * 0.25,
      x + offset,
      textureCanvas.height * 0.72,
      x + offset * 0.24,
      textureCanvas.height + 20
    );
    textureCtx.strokeStyle = random() > 0.5
      ? `rgba(91,68,41,${alpha})`
      : `rgba(255,245,211,${alpha + 0.06})`;
    textureCtx.lineWidth = width;
    textureCtx.stroke();
  }

  for (let i = 0; i < 72; i++) {
    const x = random() * textureCanvas.width;
    const y = random() * textureCanvas.height;
    const rayWidth = 2 + random() * 8;
    const rayHeight = 6 + random() * 22;
    textureCtx.beginPath();
    textureCtx.moveTo(x - rayWidth, y);
    textureCtx.bezierCurveTo(x - rayWidth * 0.5, y - rayHeight * 0.4, x + rayWidth * 0.5, y - rayHeight * 0.7, x + rayWidth, y - rayHeight);
    textureCtx.strokeStyle = `rgba(255,238,198,${0.08 + random() * 0.16})`;
    textureCtx.lineWidth = 1.2 + random() * 2.8;
    textureCtx.stroke();
  }

  for (let i = 0; i < 26; i++) {
    const y = random() * textureCanvas.height;
    textureCtx.beginPath();
    textureCtx.moveTo(-10, y);
    textureCtx.bezierCurveTo(300, y + (random() - 0.5) * 18, 700, y + (random() - 0.5) * 18, 1034, y);
    textureCtx.strokeStyle = `rgba(88,64,37,${0.018 + random() * 0.035})`;
    textureCtx.lineWidth = 1 + random() * 2.5;
    textureCtx.stroke();
  }

  return textureCanvas;
}

const riftSawnWhiteOakTexture = createRiftSawnWhiteOakTexture();

function isGroupCollapsed(key) {
  if (collapsedGroups.has(`expanded:${key}`)) return false;
  if (collapsedGroups.has(key)) return true;
  const segments = key.split(":");
  return segments[0] === "folder" && segments.length === 4;
}

const VIEWS = {
  iso: { yaw: 0.65, pitch: 0.45 },
  front: { yaw: 0, pitch: 0 },
  back: { yaw: Math.PI, pitch: 0 },
  left: { yaw: -Math.PI / 2, pitch: 0 },
  right: { yaw: Math.PI / 2, pitch: 0 },
  top: { yaw: 0, pitch: Math.PI / 2 - 0.001 },
  bottom: { yaw: 0, pitch: -Math.PI / 2 + 0.001 },
};

function showNotice(msg, isError = false) {
  modelNotice.textContent = msg;
  modelNotice.style.display = "block";
  modelNotice.style.borderColor = isError ? "#dc2626" : "#f59e0b";
  modelNotice.style.background = isError ? "#fef2f2" : "#fffbeb";
}

function cloneModel(m) {
  return JSON.parse(JSON.stringify(m));
}

function applyMaterialTextures(scene) {
  for (const part of scene.parts || []) {
    if (part.material === "Hard Maple") part.texture = "hard-maple";
    if (part.material === "Rift-Sawn White Oak") part.texture = "rift-sawn-white-oak";
  }
  return scene;
}

function pushUndo() {
  undoStack.push(cloneModel(model));
  if (undoStack.length > 50) undoStack.shift();
  redoStack = [];
  updateHistoryButtons();
}

function updateHistoryButtons() {
  btnUndo.disabled = undoStack.length === 0;
  btnRedo.disabled = redoStack.length === 0;
}

function getSceneCenter() {
  if (!model.parts.length) return { x: 0, y: 17, z: 0 };
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of model.parts) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x + p.width);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y + p.height);
    minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z + p.length);
  }
  return { x: (minX + maxX) / 2, y: (minY + maxY) / 2, z: (minZ + maxZ) / 2 };
}

function projectPoint(pt, center) {
  const dx = pt.x - center.x;
  const dy = pt.y - center.y;
  const dz = pt.z - center.z;

  const cosY = Math.cos(camYaw), sinY = Math.sin(camYaw);
  const x1 = dx * cosY - dz * sinY;
  const z1 = dx * sinY + dz * cosY;

  const cosP = Math.cos(camPitch), sinP = Math.sin(camPitch);
  const y2 = dy * cosP - z1 * sinP;
  const z2 = dy * sinP + z1 * cosP;

  return {
    sx: canvas.width / 2 + x1 * camZoom,
    sy: canvas.height / 2 - y2 * camZoom,
    depth: z2,
  };
}

function shadeHex(hex, factor) {
  const clean = (hex || "#e6cfa8").replace("#", "");
  const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
  const r = Math.min(255, Math.max(0, Math.round(((num >> 16) & 255) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(((num >> 8) & 255) * factor)));
  const b = Math.min(255, Math.max(0, Math.round((num & 255) * factor)));
  return `rgb(${r}, ${g}, ${b})`;
}

function buildPartFaces(p) {
  const x0 = p.x, x1 = p.x + p.width;
  const y0 = p.y, y1 = p.y + p.height;
  const z0 = p.z, z1 = p.z + p.length;
  const v = [
    { x: x0, y: y0, z: z0 }, { x: x1, y: y0, z: z0 }, { x: x1, y: y1, z: z0 }, { x: x0, y: y1, z: z0 },
    { x: x0, y: y0, z: z1 }, { x: x1, y: y0, z: z1 }, { x: x1, y: y1, z: z1 }, { x: x0, y: y1, z: z1 },
  ];
  return [
    { part: p, verts: [v[4], v[5], v[6], v[7]], normal: { x: 0, y: 0, z: 1 }, shade: 1.0 },   // Front
    { part: p, verts: [v[1], v[0], v[3], v[2]], normal: { x: 0, y: 0, z: -1 }, shade: 0.78 }, // Back
    { part: p, verts: [v[3], v[2], v[6], v[7]], normal: { x: 0, y: 1, z: 0 }, shade: 1.08 }, // Top
    { part: p, verts: [v[0], v[1], v[5], v[4]], normal: { x: 0, y: -1, z: 0 }, shade: 0.68 }, // Bottom
    { part: p, verts: [v[1], v[5], v[6], v[2]], normal: { x: 1, y: 0, z: 0 }, shade: 0.9 }, // Right
    { part: p, verts: [v[0], v[4], v[7], v[3]], normal: { x: -1, y: 0, z: 0 }, shade: 0.84 }, // Left
  ];
}

function isFaceVisible(face) {
  const viewDirection = {
    x: Math.sin(camYaw) * Math.cos(camPitch),
    y: Math.sin(camPitch),
    z: Math.cos(camYaw) * Math.cos(camPitch),
  };
  return (
    face.normal.x * viewDirection.x +
    face.normal.y * viewDirection.y +
    face.normal.z * viewDirection.z
  ) > 0;
}

function renderScene() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#faf7f2";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const center = getSceneCenter();
  const allFaces = [];
  for (const p of model.parts) {
    if (hiddenPartIds.has(p.id)) continue;
    for (const face of buildPartFaces(p)) {
      if (!isFaceVisible(face)) continue;
      const pts = face.verts.map((vt) => projectPoint(vt, center));
      const avgDepth = pts.reduce((sum, pt) => sum + pt.depth, 0) / pts.length;
      allFaces.push({ part: p, pts, avgDepth, shade: face.shade });
    }
  }
  allFaces.sort((a, b) => a.avgDepth - b.avgDepth);
  projectedFaces = allFaces;

  for (const f of allFaces) {
    const isSel = f.part.id === selectedPartId;
    ctx.beginPath();
    ctx.moveTo(f.pts[0].sx, f.pts[0].sy);
    for (let i = 1; i < f.pts.length; i++) ctx.lineTo(f.pts[i].sx, f.pts[i].sy);
    ctx.closePath();
    const textureImage =
      f.part.texture === "rift-sawn-white-oak" ? riftSawnWhiteOakTexture :
      f.part.texture === "hard-maple" ? hardMapleTexture : null;
    const texture = textureImage
      ? ctx.createPattern(textureImage, "repeat")
      : null;
    ctx.fillStyle = texture || shadeHex(f.part.color || "#e6cfa8", f.shade);
    ctx.fill();
    if (texture) {
      ctx.fillStyle = f.shade >= 1
        ? `rgba(255,255,255,${Math.min(0.22, (f.shade - 1) * 0.35)})`
        : `rgba(70,45,20,${Math.min(0.22, (1 - f.shade) * 0.35)})`;
      ctx.fill();
    }
    ctx.strokeStyle = isSel ? "#b45309" : "#4a3f35";
    ctx.lineWidth = isSel ? 2.2 : 1;
    ctx.stroke();
  }

  // Draw pinned 3D dimension callouts
  for (const p of model.parts) {
    if (!model.dimensions?.includes(p.id)) continue;
    const topCenter = projectPoint({ x: p.x + p.width / 2, y: p.y + p.height + 4, z: p.z + p.length / 2 }, center);
    const label = `${p.width}"W × ${p.length}"L × ${p.height}"H`;
    ctx.font = "600 12px ui-monospace, Consolas, monospace";
    const tw = ctx.measureText(label).width;
    ctx.fillStyle = "#fffbeb";
    ctx.strokeStyle = "#b45309";
    ctx.fillRect(topCenter.sx - tw / 2 - 6, topCenter.sy - 16, tw + 12, 20);
    ctx.strokeRect(topCenter.sx - tw / 2 - 6, topCenter.sy - 16, tw + 12, 20);
    ctx.fillStyle = "#231f1c";
    ctx.fillText(label, topCenter.sx - tw / 2, topCenter.sy - 2);
  }

  // Draw measurement line if two parts selected in Measure mode
  if (measurePair) {
    const [a, b] = measurePair;
    const ca = projectPoint({ x: a.x + a.width / 2, y: a.y + a.height / 2, z: a.z + a.length / 2 }, center);
    const cb = projectPoint({ x: b.x + b.width / 2, y: b.y + b.height / 2, z: b.z + b.length / 2 }, center);
    ctx.save();
    ctx.strokeStyle = "#b45309";
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(ca.sx, ca.sy); ctx.lineTo(cb.sx, cb.sy); ctx.stroke();
    ctx.restore();
  }
}

function pointInPoly(px, py, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].sx, yi = pts[i].sy;
    const xj = pts[j].sx, yj = pts[j].sy;
    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function pickPartAt(sx, sy) {
  for (let i = projectedFaces.length - 1; i >= 0; i--) {
    if (pointInPoly(sx, sy, projectedFaces[i].pts)) return projectedFaces[i].part;
  }
  return null;
}

function getPartCabinetNumber(part) {
  const match = part.name.match(/(?:^|_)Cabinet_(\d+)/i)
    || part.name.match(/(?:Base|Upper)_Cabinet_(\d+)/i)
    || part.name.match(/(?:Base|Upper)_Faceframe_(\d+)/i)
    || part.name.match(/(?:Base|Upper)_Door_(\d+)/i)
    || part.name.match(/Slide_Mount_(\d+)/i)
    || part.name.match(/Drawer_(?:Front|Box)_(\d+)/i);
  if (!match) return null;
  const number = Number(match[1]);
  return part.name.match(/^Drawer_/i) ? Math.ceil(number / 3) : number;
}

function getPartHierarchy(part) {
  const cabinetNumber = getPartCabinetNumber(part);
  const name = part.name.toLowerCase();
  const type = (part.type || "").toLowerCase();
  let root = "Cabinets";
  let cabinet = part.assemblyName || (cabinetNumber ? `Cabinet ${String(cabinetNumber).padStart(2, "0")}` : "Cabinet Parts");
  let category = part.type || "General";

  if (!part.assemblyName && name.includes("upper")) {
    cabinet = cabinetNumber ? `Upper Cabinet ${String(cabinetNumber).padStart(2, "0")}` : "Upper Cabinets";
  } else if (!part.assemblyName && name.includes("base")) {
    cabinet = cabinetNumber ? `Base Cabinet ${String(cabinetNumber).padStart(2, "0")}` : "Base Cabinets";
  } else if (type === "countertop") {
    root = "Cabinets";
    cabinet = "Countertop";
  } else if (type === "toe kick" || type === "seam panel") {
    root = "Cabinets";
    cabinet = "Toe Kicks";
  } else if (type === "wall" || type === "floor") {
    root = "Room";
    cabinet = "Room References";
  }

  if (type === "drawer front" || type === "drawer box" || name.includes("drawer")) category = "Drawers";
  else if (type === "faceframe") category = "Faceframe";
  else if (type === "brace" || type === "slide mount") category = "Braces";
  else if (type === "cabinet carcass" || type === "back panel") category = "Carcass";
  else if (type === "door") category = "Doors";
  return { root, cabinet, category };
}

function renderPartList() {
  if (!model.parts.length) {
    partList.innerHTML = '<div class="wire-box">No 3D parts yet. Click <strong>Generate from 2D</strong> or <strong>+ Add 3D Part</strong>.</div>';
    return;
  }

  const escapeHtml = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const getCabinetNumber = (part) => {
    const match = part.name.match(/(?:^|_)Cabinet_(\d+)/i)
      || part.name.match(/(?:Base|Upper)_Cabinet_(\d+)/i)
      || part.name.match(/(?:Base|Upper)_Faceframe_(\d+)/i)
      || part.name.match(/(?:Base|Upper)_Door_(\d+)/i)
      || part.name.match(/Slide_Mount_(\d+)/i)
      || part.name.match(/Drawer_(?:Front|Box)_(\d+)/i);
    if (match) {
      const number = Number(match[1]);
      if (part.name.match(/^Drawer_/i)) return Math.ceil(number / 3);
      return number;
    }
    return null;
  };

  const getHierarchy = (part) => {
    const cabinetNumber = getCabinetNumber(part);
    const name = part.name.toLowerCase();
    const type = (part.type || "").toLowerCase();
    let root = "Cabinets";
    let cabinet = cabinetNumber ? `Cabinet ${String(cabinetNumber).padStart(2, "0")}` : "Cabinet Parts";
    let category = part.type || "General";

    if (name.includes("upper")) {
      root = "Cabinets";
      cabinet = cabinetNumber ? `Upper Cabinet ${String(cabinetNumber).padStart(2, "0")}` : "Upper Cabinets";
    } else if (name.includes("base")) {
      cabinet = cabinetNumber ? `Base Cabinet ${String(cabinetNumber).padStart(2, "0")}` : "Base Cabinets";
    } else if (type === "countertop") {
      root = "Cabinets";
      cabinet = "Countertop";
    } else if (type === "toe kick" || type === "seam panel") {
      root = "Cabinets";
      cabinet = "Toe Kicks";
    } else if (type === "wall" || type === "floor") {
      root = "Room";
      cabinet = "Room References";
    }

    if (type === "drawer front" || type === "drawer box" || name.includes("drawer")) category = "Drawers";
    else if (type === "faceframe") category = "Faceframe";
    else if (type === "brace" || type === "slide mount") category = "Braces";
    else if (type === "cabinet carcass" || type === "back panel") category = "Carcass";
    else if (type === "door") category = "Doors";
    return { root, cabinet, category };
  };

  const hierarchy = new Map();
  for (const part of model.parts) {
    const location = getHierarchy(part);
    if (!hierarchy.has(location.root)) hierarchy.set(location.root, new Map());
    const root = hierarchy.get(location.root);
    if (!root.has(location.cabinet)) root.set(location.cabinet, new Map());
    const cabinet = root.get(location.cabinet);
    if (!cabinet.has(location.category)) cabinet.set(location.category, []);
    cabinet.get(location.category).push(part);
  }

  const renderPartRow = (part) => {
    const hidden = hiddenPartIds.has(part.id);
    const eyeIcon = hidden
      ? '<svg viewBox="0 0 24 12" aria-hidden="true"><path d="M2 6 Q12 1 22 6 Q12 11 2 6" fill="none" stroke="currentColor" stroke-width="1.8" /><path d="M4 9 l-1 2 M8 10 l-.5 2 M12 11 v2 M16 10 l.5 2 M20 9 l1 2" fill="none" stroke="currentColor" stroke-width="1.2" /></svg>'
      : '<svg viewBox="0 0 24 16" aria-hidden="true"><path d="M2 8 Q12 0 22 8 Q12 16 2 8" fill="none" stroke="currentColor" stroke-width="1.8" /><circle cx="12" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.8" /></svg>';
    return `
      <div class="part-tree-row ${part.id === selectedPartId ? "active" : ""}">
        <button class="part-visibility" data-hidden="${hidden}" data-hide-part-id="${escapeHtml(part.id)}" type="button"
          title="${hidden ? "Show part" : "Hide part"}" aria-label="${hidden ? "Show part" : "Hide part"}">
          ${eyeIcon}
        </button>
        <button class="part-select" data-part-id="${escapeHtml(part.id)}" type="button"
          title="${escapeHtml(part.name)}">${escapeHtml(part.name)}</button>
      </div>`;
  };

  const renderFolderHeader = (name, parts, level, key) => {
    const collapsed = isGroupCollapsed(key);
    const visibleCount = parts.filter((part) => !hiddenPartIds.has(part.id)).length;
    const hidden = visibleCount === 0;
    const eyeIcon = hidden
      ? '<svg viewBox="0 0 24 12" aria-hidden="true"><path d="M2 6 Q12 1 22 6 Q12 11 2 6" fill="none" stroke="currentColor" stroke-width="1.8" /><path d="M4 9 l-1 2 M8 10 l-.5 2 M12 11 v2 M16 10 l.5 2 M20 9 l1 2" fill="none" stroke="currentColor" stroke-width="1.2" /></svg>'
      : '<svg viewBox="0 0 24 16" aria-hidden="true"><path d="M2 8 Q12 0 22 8 Q12 16 2 8" fill="none" stroke="currentColor" stroke-width="1.8" /><circle cx="12" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.8" /></svg>';
    return `
      <div class="part-tree-folder-header level-${level}">
        <button class="part-group-toggle" data-collapse-group="${escapeHtml(key)}" type="button"
          title="${collapsed ? "Expand" : "Collapse"}">${collapsed ? "▶" : "▼"}</button>
        <button class="part-group-hide" data-hidden="${hidden}" data-hide-group="${escapeHtml(key)}" type="button"
          title="${visibleCount ? "Hide folder" : "Show folder"}"
          aria-label="${visibleCount ? "Hide folder" : "Show folder"}">${eyeIcon}</button>
        <span class="folder-icon">▰</span>
        <strong>${escapeHtml(name)}</strong>
        <span class="part-group-count">${visibleCount}/${parts.length}</span>
      </div>`;
  };

  partList.innerHTML = `
    <div class="part-list-actions">
      <button class="btn" id="btnClearPartSelection" type="button">Deselect</button>
      <button class="btn" id="btnShowAllParts" type="button">Show All</button>
    </div>
    ${Array.from(hierarchy.entries()).map(([rootName, cabinets]) => {
      const rootParts = Array.from(cabinets.values()).flatMap((categories) =>
        Array.from(categories.values()).flat()
      );
      return `
        <div class="part-tree-root">
          ${renderFolderHeader(rootName, rootParts, 0, `root:${rootName}`)}
          ${isGroupCollapsed(`root:${rootName}`) ? "" : Array.from(cabinets.entries()).map(([cabinetName, categories]) => {
            const cabinetParts = Array.from(categories.values()).flat();
            const categoryMarkup = Array.from(categories.entries()).map(([categoryName, parts]) =>
              renderFolderHeader(categoryName, parts, 2, `folder:${rootName}:${cabinetName}:${categoryName}`)
              + (isGroupCollapsed(`folder:${rootName}:${cabinetName}:${categoryName}`) ? "" : parts.map(renderPartRow).join(""))
            ).join("");
            return `
              <div class="part-tree-cabinet">
                ${renderFolderHeader(cabinetName, cabinetParts, 1, `folder:${rootName}:${cabinetName}`)}
                ${isGroupCollapsed(`folder:${rootName}:${cabinetName}`) ? "" : categoryMarkup}
              </div>`;
          }).join("")}
        </div>`;
    }).join("")}`;
}

function syncInspector() {
  const p = model.parts.find((item) => item.id === selectedPartId);
  if (!p) {
    noPartMsg.style.display = "block";
    partInspector.style.display = "none";
    return;
  }
  noPartMsg.style.display = "none";
  partInspector.style.display = "block";
  partName.value = p.name;
  partW.value = p.width;
  partL.value = p.length;
  partH.value = p.height;
  partX.value = p.x;
  partY.value = p.y;
  partZ.value = p.z;
  partMaterial.value = p.material || "Birch Plywood";
  partColor.value = p.color || "#e6cfa8";
  partNotes.value = p.notes || "";
}

function renderAll() {
  renderPartList();
  syncInspector();
  renderScene();
  updateHistoryButtons();
}

// Toolbar view buttons
document.querySelectorAll("[data-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = VIEWS[btn.dataset.view];
    camYaw = preset.yaw;
    camPitch = preset.pitch;
    document.querySelectorAll("[data-view]").forEach((b) => b.classList.toggle("active", b === btn));
    renderScene();
  });
});

document.querySelectorAll("[data-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeMode = btn.dataset.mode;
    measureBox.style.display = activeMode === "measure" ? "block" : "none";
    measurePickA = null;
    document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b === btn));
  });
});

btnZoomIn.addEventListener("click", () => { camZoom = Math.min(14, camZoom * 1.2); renderScene(); });
btnZoomOut.addEventListener("click", () => { camZoom = Math.max(0.6, camZoom / 1.2); renderScene(); });
btnZoomFit.addEventListener("click", () => { camZoom = 3.2; camYaw = 0.65; camPitch = 0.45; renderScene(); });

canvas.addEventListener("mousedown", (e) => {
  isOrbiting = true;
  orbitMoved = false;
  lastPointer = { x: e.clientX, y: e.clientY };
});

canvas.addEventListener("mousemove", (e) => {
  if (!isOrbiting || !lastPointer) return;
  const dx = e.clientX - lastPointer.x;
  const dy = e.clientY - lastPointer.y;
  if (Math.abs(dx) > 2 || Math.abs(dy) > 2) orbitMoved = true;
  camYaw += dx * 0.01;
  camPitch = Math.max(-Math.PI / 2 + 0.01, Math.min(Math.PI / 2 - 0.01, camPitch + dy * 0.01));
  lastPointer = { x: e.clientX, y: e.clientY };
  renderScene();
});

window.addEventListener("mouseup", (e) => {
  if (!isOrbiting) return;
  isOrbiting = false;
  if (!orbitMoved) {
    const rect = canvas.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) * canvas.width) / rect.width;
    const sy = ((e.clientY - rect.top) * canvas.height) / rect.height;
    const hit = pickPartAt(sx, sy);
    if (hit) {
      if (activeMode === "measure") {
        if (!measurePickA) {
          measurePickA = hit;
          measureText.textContent = `Start: ${hit.name}. Click second part...`;
        } else {
          const d = Math.hypot(
            hit.x + hit.width / 2 - (measurePickA.x + measurePickA.width / 2),
            hit.y + hit.height / 2 - (measurePickA.y + measurePickA.height / 2),
            hit.z + hit.length / 2 - (measurePickA.z + measurePickA.length / 2)
          );
          measurePair = [measurePickA, hit];
          measureText.textContent = `${measurePickA.name} <-> ${hit.name}: ${d.toFixed(2)} in`;
          measurePickA = null;
          renderScene();
        }
      } else if (activeMode === "dimension") {
        pushUndo();
        model.dimensions = model.dimensions || [];
        const idx = model.dimensions.indexOf(hit.id);
        if (idx >= 0) model.dimensions.splice(idx, 1);
        else model.dimensions.push(hit.id);
        renderAll();
      } else {
        selectedPartId = hit.id;
        renderAll();
      }
    }
  }
});

partList.addEventListener("click", (e) => {
  const clearButton = e.target.closest("#btnClearPartSelection");
  if (clearButton) {
    selectedPartId = null;
    renderAll();
    return;
  }

  const showAllButton = e.target.closest("#btnShowAllParts");
  if (showAllButton) {
    hiddenPartIds.clear();
    renderAll();
    return;
  }

  const collapseButton = e.target.closest("[data-collapse-group]");
  if (collapseButton) {
    const key = collapseButton.dataset.collapseGroup;
    const currentlyCollapsed = isGroupCollapsed(key);
    if (currentlyCollapsed) {
      collapsedGroups.delete(key);
      collapsedGroups.add(`expanded:${key}`);
    } else {
      collapsedGroups.delete(`expanded:${key}`);
      collapsedGroups.add(key);
    }
    renderPartList();
    return;
  }

  const groupHideButton = e.target.closest("[data-hide-group]");
  if (groupHideButton) {
    const key = groupHideButton.dataset.hideGroup;
    const parts = model.parts.filter((part) => {
      const location = getPartHierarchy(part);
      if (key === `root:${location.root}`) return true;
      if (key === `folder:${location.root}:${location.cabinet}`) return true;
      return key === `folder:${location.root}:${location.cabinet}:${location.category}`;
    });
    const shouldHide = parts.some((part) => !hiddenPartIds.has(part.id));
    for (const part of parts) {
      if (shouldHide) hiddenPartIds.add(part.id);
      else hiddenPartIds.delete(part.id);
    }
    if (shouldHide && parts.some((part) => part.id === selectedPartId)) selectedPartId = null;
    renderAll();
    return;
  }

  const visibilityButton = e.target.closest("[data-hide-part-id]");
  if (visibilityButton) {
    const id = visibilityButton.dataset.hidePartId;
    if (hiddenPartIds.has(id)) hiddenPartIds.delete(id);
    else {
      hiddenPartIds.add(id);
      if (selectedPartId === id) selectedPartId = null;
    }
    renderAll();
    return;
  }

  const partButton = e.target.closest("[data-part-id]");
  if (!partButton) return;
  selectedPartId = partButton.dataset.partId;
  renderAll();
});

partMaterial.addEventListener("change", () => {
  const opt = partMaterial.selectedOptions[0];
  if (opt?.dataset.color) partColor.value = opt.dataset.color;
});

btnApplyPart.addEventListener("click", () => {
  const p = model.parts.find((item) => item.id === selectedPartId);
  if (!p) return;
  const w = parseFloat(partW.value), l = parseFloat(partL.value), h = parseFloat(partH.value);
  if (!(w > 0 && l > 0 && h > 0)) {
    showNotice("Width, Length, and Height must be greater than zero.", true);
    return;
  }
  pushUndo();
  p.name = partName.value.trim() || p.name;
  p.width = w;
  p.length = l;
  p.height = h;
  p.x = parseFloat(partX.value) || 0;
  p.y = parseFloat(partY.value) || 0;
  p.z = parseFloat(partZ.value) || 0;
  p.material = partMaterial.value;
  p.color = partColor.value;
  p.texture =
    p.material === "Hard Maple" ? "hard-maple" :
    p.material === "Rift-Sawn White Oak" ? "rift-sawn-white-oak" :
    "";
  p.notes = partNotes.value;
  renderAll();
});

btnDeletePart.addEventListener("click", () => {
  if (!selectedPartId) return;
  pushUndo();
  model.parts = model.parts.filter((p) => p.id !== selectedPartId);
  selectedPartId = null;
  renderAll();
});

btnAddPart.addEventListener("click", () => {
  pushUndo();
  const next = model.parts.length + 1;
  const part = {
    id: crypto.randomUUID ? crypto.randomUUID() : `part-${Date.now()}`,
    name: `Cabinet_${String(next).padStart(2, "0")}`,
    type: "Cabinet Box",
    x: (next - 1) * 38,
    y: 0,
    z: 0,
    width: 36,
    length: 24,
    height: 34.5,
    material: "Birch Plywood",
    color: "#e6cfa8",
    texture: "",
    notes: "",
  };
  model.parts.push(part);
  selectedPartId = part.id;
  renderAll();
});

btnGenerate3D.addEventListener("click", async () => {
  if (!activeSlug) return;
  try {
    pushUndo();
    const updated = await generate3DFromSketches(activeSlug, 24.0);
    model = applyMaterialTextures(updated.model);
    selectedPartId = model.parts[0]?.id || null;
    showNotice(`Generated ${model.parts.length} 3D part(s) from 2D sketch rectangles.`);
    renderAll();
  } catch (err) {
    showNotice(err.message, true);
  }
});

btnUndo.addEventListener("click", () => {
  if (!undoStack.length) return;
  redoStack.push(cloneModel(model));
  model = undoStack.pop();
  renderAll();
});

btnRedo.addEventListener("click", () => {
  if (!redoStack.length) return;
  undoStack.push(cloneModel(model));
  model = redoStack.pop();
  renderAll();
});

btnSaveModel.addEventListener("click", async () => {
  if (!activeSlug) return;
  try {
    const saved = await saveModel(activeSlug, model);
    model = saved.model;
    showNotice(`Saved ${model.parts.length} 3D part(s) to ./jobs/${activeSlug}/model/scene.json`);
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
      if (!list.projects?.length) {
        showNotice("No projects found. Create one in the Project Hub first.", true);
        return;
      }
      slug = list.projects[0].slug;
    }
    const data = await getProject(slug);
    activeSlug = data.project.slug;
    projectMeta = data.project;
    model = applyMaterialTextures(data.model || { schemaVersion: 1, assemblies: [], parts: [], dimensions: [] });
    selectedPartId = model.parts[0]?.id || null;
    navSketch.href = `sketch.html?job=${encodeURIComponent(activeSlug)}`;
    modelTitle.textContent = `3D Model — ${projectMeta.name}`;
    jobMeta.textContent = `Job: ${projectMeta.slug} | Units: ${projectMeta.units}`;
    renderAll();
  } catch (err) {
    showNotice(`Could not load 3D model (${err.message}). Make sure python server/app_server.py is running.`, true);
  }
}

init();
