import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import "./model3d.css";

const API_ROOT = "";

// Model coordinates: X is horizontal, Y is front-to-back, and Z is vertical.
const VIEW_DEFINITIONS = {
  iso: { label: "Isometric", direction: new THREE.Vector3(1, -1, 1) },
  front: { label: "Front", direction: new THREE.Vector3(0, -1, 0) },
  back: { label: "Back", direction: new THREE.Vector3(0, 1, 0) },
  left: { label: "Left", direction: new THREE.Vector3(-1, 0, 0) },
  right: { label: "Right", direction: new THREE.Vector3(1, 0, 0) },
  top: { label: "Top", direction: new THREE.Vector3(0, 0, 1) },
  bottom: { label: "Bottom", direction: new THREE.Vector3(0, 0, -1) },
};

for (const view of Object.values(VIEW_DEFINITIONS)) view.direction.normalize();

function OrientationCube({ activeView, onView }) {
  const [rotation, setRotation] = useState({ x: -24, y: -35 });
  const [position, setPosition] = useState({ x: 12, y: 12 });
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);
  const cubeRef = useRef(null);
  const faces = [
    ["front", "Front"],
    ["back", "Back"],
    ["left", "Left"],
    ["right", "Right"],
    ["top", "Top"],
    ["bottom", "Bottom"],
  ];

  useEffect(() => {
    const updateClickableFaces = () => {
      const cube = cubeRef.current;
      if (!cube) return;
      const faceElements = Array.from(cube.querySelectorAll(".orientation-face"));
      for (const face of faceElements) face.style.pointerEvents = "auto";
      requestAnimationFrame(() => {
        for (const face of faceElements) {
          const rect = face.getBoundingClientRect();
          const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
          face.style.pointerEvents = hit === face ? "auto" : "none";
        }
      });
    };
    updateClickableFaces();
  }, [rotation]);

  const startCubeDrag = (event) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      kind: "cube",
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      rotationX: rotation.x,
      rotationY: rotation.y,
      moved: false,
    };
  };

  const startWidgetDrag = (event) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      kind: "widget",
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      positionX: position.x,
      positionY: position.y,
      moved: false,
    };
  };

  const handleDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (Math.abs(deltaX) + Math.abs(deltaY) > 3) drag.moved = true;
    if (drag.kind === "cube") {
      setRotation({
        x: Math.max(-180, Math.min(180, drag.rotationX - deltaY * 0.45)),
        y: drag.rotationY + deltaX * 0.45,
      });
    } else {
      setPosition({
        x: Math.max(8, drag.positionX + deltaX),
        y: Math.max(8, drag.positionY + deltaY),
      });
    }
  };

  const endDrag = (event) => {
    const drag = dragRef.current;
    if (drag?.pointerId !== event.pointerId) return;
    suppressClickRef.current = drag.moved;
    dragRef.current = null;
    window.setTimeout(() => { suppressClickRef.current = false; }, drag.kind === "cube" ? 250 : 0);
  };

  const selectFace = (view, event) => {
    const drag = dragRef.current;
    if (drag?.kind === "cube" && drag.pointerId === event.pointerId) {
      if (!drag.moved) onView(view);
      suppressClickRef.current = true;
      window.setTimeout(() => { suppressClickRef.current = false; }, 250);
    }
  };

  return (
    <div
      className="orientation-cube-wrap"
      style={{ left: position.x, top: position.y, right: "auto", bottom: "auto" }}
    >
      <div
        className="orientation-cube-label"
        title="Drag to move the orientation cube"
        onPointerDown={startWidgetDrag}
        onPointerMove={handleDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        View
      </div>
      <div
        className="orientation-cube"
        ref={cubeRef}
        aria-label="Standard model views"
        style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
        onPointerMove={handleDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {faces.map(([view, label]) => (
          <button
            key={view}
            className={`orientation-face orientation-face-${view} ${activeView === view ? "active" : ""}`}
            onPointerDown={startCubeDrag}
            onPointerUp={(event) => selectFace(view, event)}
            onClick={(event) => {
              if (suppressClickRef.current) {
                event.preventDefault();
                return;
              }
              onView(view);
            }}
            title={`${label} view`}
            aria-label={`${label} view`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

async function apiGet(path) {
  const response = await fetch(`${API_ROOT}${path}`);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

async function apiPost(path, body) {
  const response = await fetch(`${API_ROOT}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || `Request failed: ${response.status}`);
  return data;
}

function createWoodTexture(kind = "rift-sawn-white-oak") {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const context = canvas.getContext("2d");
  context.fillStyle = kind === "hard-maple" ? "#d9b382" : "#c9b58f";
  context.fillRect(0, 0, canvas.width, canvas.height);
  let seed = kind === "hard-maple" ? 719 : 1937;
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let i = 0; i < 130; i++) {
    const x = random() * canvas.width;
    const offset = (random() - 0.5) * (kind === "hard-maple" ? 16 : 34);
    context.beginPath();
    context.moveTo(x, -20);
    context.bezierCurveTo(x + offset * 0.1, 250, x + offset, 720, x + offset * 0.25, 1044);
    context.strokeStyle = random() > 0.5
      ? `rgba(82,58,34,${0.035 + random() * 0.10})`
      : `rgba(255,244,210,${0.06 + random() * 0.12})`;
    context.lineWidth = kind === "hard-maple" ? 0.8 + random() * 3 : 1.2 + random() * 5;
    context.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

const textures = {};
function getTexture(kind) {
  if (!textures[kind]) textures[kind] = createWoodTexture(kind);
  return textures[kind];
}

function getCabinetNumber(part) {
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

function partLocation(part, elementNames = {}) {
  const cabinetNumber = getCabinetNumber(part);
  const name = part.name.toLowerCase();
  const type = (part.type || "").toLowerCase();
  let root = "Cabinets";
  let cabinet = part.assemblyName || (cabinetNumber ? `Cabinet ${String(cabinetNumber).padStart(2, "0")}` : "Cabinet Parts");
  let category = part.type || "General";
  if (!part.assemblyName && name.includes("upper")) cabinet = cabinetNumber ? `Upper Cabinet ${String(cabinetNumber).padStart(2, "0")}` : "Upper Cabinets";
  else if (!part.assemblyName && name.includes("base")) cabinet = cabinetNumber ? `Base Cabinet ${String(cabinetNumber).padStart(2, "0")}` : "Base Cabinets";
  else if (type === "countertop") { root = "Cabinets"; cabinet = "Countertop"; }
  else if (type === "toe kick" || type === "seam panel") { root = "Cabinets"; cabinet = "Toe Kicks"; }
  else if (type === "wall" || type === "floor") { root = "Room"; cabinet = "Room References"; }
  if (type === "drawer front" || type === "drawer box" || name.includes("drawer")) category = "Drawers";
  else if (type === "faceframe") category = "Faceframe";
  else if (type === "brace" || type === "slide mount") category = "Braces";
  else if (type === "cabinet carcass" || type === "back panel") category = "Carcass";
  else if (type === "door") category = "Doors";
  const elementName = part.sourceElementId ? elementNames[part.sourceElementId] : "";
  const group = root === "Cabinets" && elementName ? elementName : null;
  return { root, group, cabinet, category };
}

function buildHierarchy(parts, elementNames = {}) {
  const roots = {};
  for (const part of parts) {
    const location = partLocation(part, elementNames);
    roots[location.root] ||= { groups: {}, cabinets: {} };
    if (location.group) {
      roots[location.root].groups[location.group] ||= {};
      roots[location.root].groups[location.group][location.cabinet] ||= {};
      roots[location.root].groups[location.group][location.cabinet][location.category] ||= [];
      roots[location.root].groups[location.group][location.cabinet][location.category].push(part);
    } else {
      roots[location.root].cabinets[location.cabinet] ||= {};
      roots[location.root].cabinets[location.cabinet][location.category] ||= [];
      roots[location.root].cabinets[location.cabinet][location.category].push(part);
    }
  }
  return roots;
}

function cabinetSortRank(name) {
  if (name === "Countertop") return 0;
  if (name === "Toe Kicks") return 1;
  return 2;
}

function sortCabinetEntries(cabinets) {
  return Object.entries(cabinets).sort(([a], [b]) => cabinetSortRank(a) - cabinetSortRank(b));
}

function EyeIcon({ hidden }) {
  return hidden ? (
    <svg viewBox="0 0 24 12" aria-hidden="true">
      <path d="M2 6 Q12 1 22 6 Q12 11 2 6" />
      <path d="M4 9l-1 2M8 10l-.5 2M12 11v2M16 10l.5 2M20 9l1 2" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 16" aria-hidden="true">
      <path d="M2 8 Q12 0 22 8 Q12 16 2 8" />
      <circle cx="12" cy="8" r="3" />
    </svg>
  );
}

function ThreeViewport({ parts, hiddenIds, selectedId, onSelect, onReady, onViewChange }) {
  const mountRef = useRef(null);
  const stateRef = useRef({ scene: null, camera: null, renderer: null, controls: null, meshes: new Map(), fit: null });

  useEffect(() => {
    const mount = mountRef.current;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#faf7f2");
    const camera = new THREE.OrthographicCamera(-100, 100, 100, -100, 0.1, 10000);
    camera.up.set(0, 0, 1);
    camera.position.set(220, -220, 220);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.target.set(0, 0, 25);
    const updateDetectedView = () => {
      const direction = camera.position.clone().sub(controls.target).normalize();
      let bestView = "iso";
      let bestDot = -Infinity;
      for (const [view, definition] of Object.entries(VIEW_DEFINITIONS)) {
        const dot = direction.dot(definition.direction);
        if (dot > bestDot) {
          bestView = view;
          bestDot = dot;
        }
      }
      onViewChange(bestDot > 0.9995 ? bestView : "iso");
    };
    controls.addEventListener("change", updateDetectedView);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x5f4b35, 2.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.3);
    key.position.set(180, -260, 260);
    scene.add(key);
    stateRef.current = { scene, camera, renderer, controls, meshes: new Map() };
    const resize = () => {
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      stateRef.current.fit?.();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    const fit = () => {
      const box = new THREE.Box3();
      for (const mesh of stateRef.current.meshes.values()) box.expandByObject(mesh);
      if (box.isEmpty()) return;
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const radius = size.length() / 2;
      const currentOffset = camera.position.clone().sub(controls.target);
      const currentUp = camera.up.clone();
      const viewDirection = currentOffset.lengthSq() > 0
        ? currentOffset.normalize()
        : VIEW_DEFINITIONS.iso.direction.clone();
      const distance = radius * 4;
      camera.up.copy(currentUp);
      controls.target.copy(center);
      camera.position.copy(center).add(viewDirection.clone().multiplyScalar(distance));
      camera.lookAt(controls.target);
      camera.updateMatrixWorld(true);
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
      const up = new THREE.Vector3(0, 0, 1).applyQuaternion(camera.quaternion);
      const corners = [
        new THREE.Vector3(box.min.x, box.min.y, box.min.z),
        new THREE.Vector3(box.min.x, box.min.y, box.max.z),
        new THREE.Vector3(box.min.x, box.max.y, box.min.z),
        new THREE.Vector3(box.min.x, box.max.y, box.max.z),
        new THREE.Vector3(box.max.x, box.min.y, box.min.z),
        new THREE.Vector3(box.max.x, box.min.y, box.max.z),
        new THREE.Vector3(box.max.x, box.max.y, box.min.z),
        new THREE.Vector3(box.max.x, box.max.y, box.max.z),
      ];
      let horizontalExtent = 0;
      let verticalExtent = 0;
      for (const corner of corners) {
        const offset = corner.sub(center);
        horizontalExtent = Math.max(horizontalExtent, Math.abs(offset.dot(right)));
        verticalExtent = Math.max(verticalExtent, Math.abs(offset.dot(up)));
      }
      const aspect = mount.clientWidth / mount.clientHeight;
      const viewHeight = Math.max(verticalExtent * 2, horizontalExtent * 2 / aspect) * 1.15;
      const verticalShift = viewHeight * 0.18;
      controls.target.copy(center);
      camera.position.copy(center).add(viewDirection.clone().multiplyScalar(distance));
      camera.lookAt(center);
      camera.left = -viewHeight * aspect / 2;
      camera.right = viewHeight * aspect / 2;
      camera.top = viewHeight / 2 - verticalShift;
      camera.bottom = -viewHeight / 2 - verticalShift;
      camera.zoom = 1;
      camera.near = Math.max(0.1, distance / 1000);
      camera.far = Math.max(10000, distance * 20);
      camera.updateProjectionMatrix();
      controls.enableDamping = false;
      controls._scale = 1;
      controls._panOffset.set(0, 0, 0);
      controls._sphericalDelta.set(0, 0, 0);
      controls.update();
      controls.enableDamping = true;
    };
    let frame;
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();
    stateRef.current.fit = fit;
    onReady?.({ fit, setView: (view) => {
      const definition = VIEW_DEFINITIONS[view];
      if (!definition) return;
      const distance = camera.position.distanceTo(controls.target);
      camera.up.copy(view === "top" ? new THREE.Vector3(0, -1, 0)
        : view === "bottom" ? new THREE.Vector3(0, 1, 0)
        : new THREE.Vector3(0, 0, 1));
      camera.position.copy(controls.target).addScaledVector(definition.direction, distance);
      camera.lookAt(controls.target);
      camera.updateProjectionMatrix();
      controls.update();
      onViewChange(view);
    }, zoom: (factor) => {
      if (camera.isOrthographicCamera) {
        camera.zoom = THREE.MathUtils.clamp(camera.zoom / factor, 0.25, 4);
        camera.updateProjectionMatrix();
        controls.update();
        return;
      }
      const offset = camera.position.clone().sub(controls.target);
      offset.multiplyScalar(factor);
      camera.position.copy(controls.target).add(offset);
      controls.update();
    } });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.removeEventListener("change", updateDetectedView);
      controls.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => {
    const { scene, meshes } = stateRef.current;
    if (!scene) return;
    for (const [id, mesh] of meshes) {
      scene.remove(mesh);
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    meshes.clear();
    for (const part of parts) {
      const geometry = new THREE.BoxGeometry(part.width, part.length, part.height);
      const texture = part.texture === "rift-sawn-white-oak"
        ? getTexture("rift-sawn-white-oak")
        : part.texture === "hard-maple" ? getTexture("hard-maple") : null;
      const material = texture
        ? new THREE.MeshStandardMaterial({ map: texture, color: part.color || "#ffffff", roughness: 0.78 })
        : new THREE.MeshStandardMaterial({ color: part.color || "#e6cfa8", roughness: 0.82 });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(part.x + part.width / 2, part.z + part.length / 2, part.y + part.height / 2);
      mesh.userData.partId = part.id;
      mesh.visible = !hiddenIds.has(part.id);
      scene.add(mesh);
      meshes.set(part.id, mesh);
    }
    stateRef.current.fit?.();
    requestAnimationFrame(() => stateRef.current.fit?.());
  }, [parts, hiddenIds]);

  useEffect(() => {
    const { meshes } = stateRef.current;
    for (const [id, mesh] of meshes) {
      mesh.material.emissive?.set(id === selectedId ? "#8f5424" : "#000000");
      mesh.material.emissiveIntensity = id === selectedId ? 0.18 : 0;
    }
  }, [selectedId]);

  useEffect(() => {
    const mount = mountRef.current;
    const renderer = stateRef.current.renderer;
    if (!mount || !renderer) return;
    const pick = (event) => {
      const rect = mount.getBoundingClientRect();
      const pointer = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(pointer, stateRef.current.camera);
      const hits = raycaster.intersectObjects(Array.from(stateRef.current.meshes.values()).filter((mesh) => mesh.visible));
      if (hits[0]) onSelect(hits[0].object.userData.partId);
    };
    renderer.domElement.addEventListener("click", pick);
    return () => renderer.domElement.removeEventListener("click", pick);
  }, [onSelect]);

  return <div className="three-viewport" ref={mountRef} />;
}

function PartInspector({ part, onChange, onApply, onDelete }) {
  const [open, setOpen] = useState(false);
  if (!part) return null;
  return (
    <details className="inspector-section" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>Part Details</summary>
      <div className="inspector-section-content">
        <label>Part Name<input value={part.name} onChange={(event) => onChange("name", event.target.value)} /></label>
        <div className="inspector-grid">
          {["width", "length", "height", "x", "y", "z"].map((field) => (
            <label key={field}>{field === "length" ? "Depth / L (in)" : `${field.toUpperCase()} (in)`}
              <input type="number" step="0.125" value={part[field]} onChange={(event) => onChange(field, Number(event.target.value))} />
            </label>
          ))}
        </div>
        <label>Material
          <select value={part.material || "Birch Plywood"} onChange={(event) => onChange("material", event.target.value)}>
            <option>Birch Plywood</option>
            <option>Hard Maple</option>
            <option>Poplar</option>
            <option>White Oak</option>
            <option>Rift-Sawn White Oak</option>
          </select>
        </label>
        <label>Notes<textarea rows={2} value={part.notes || ""} onChange={(event) => onChange("notes", event.target.value)} /></label>
        <div className="inspector-actions">
          <button className="btn primary" onClick={onApply}>Apply Changes</button>
          <button className="btn" onClick={onDelete}>Delete</button>
        </div>
      </div>
    </details>
  );
}

function extractElementNames(pages) {
  const map = {};
  for (const page of pages || []) {
    for (const el of page.elements || []) {
      if (el?.id && el.name && String(el.name).trim()) {
        map[el.id] = String(el.name).trim();
      }
    }
  }
  return map;
}

function App() {
  const [project, setProject] = useState(null);
  const [parts, setParts] = useState([]);
  const [elementNames, setElementNames] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const [hiddenIds, setHiddenIds] = useState(() => new Set());
  const [collapsed, setCollapsed] = useState(() => new Set());
  const [notice, setNotice] = useState("");
  const [dirty, setDirty] = useState(false);
  const [viewportApi, setViewportApi] = useState(null);
  const [draft, setDraft] = useState(null);
  const [activeView, setActiveView] = useState("iso");
  const hierarchy = useMemo(() => buildHierarchy(parts, elementNames), [parts, elementNames]);
  const handleViewChange = useCallback((view) => setActiveView(view), []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const load = async () => {
      try {
        const projects = await apiGet("/api/projects");
        const slug = params.get("job") || projects.projects?.[0]?.slug;
        if (!slug) throw new Error("No projects found.");
        const data = await apiGet(`/api/projects/${encodeURIComponent(slug)}`);
        setProject(data.project);
        setElementNames(extractElementNames(data.pages));
        setParts(data.model?.parts || []);
        setSelectedId(data.model?.parts?.[0]?.id || null);
      } catch (error) {
        setNotice(error.message);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const part = parts.find((item) => item.id === selectedId);
    setDraft(part ? { ...part } : null);
  }, [selectedId, parts]);

  useEffect(() => {
    const allKeys = [];
    for (const [rootName, rootNode] of Object.entries(hierarchy)) {
      for (const [groupName, groupCabinets] of Object.entries(rootNode.groups)) {
        allKeys.push(`group:${rootName}:${groupName}`);
        for (const [cabinetName, categories] of Object.entries(groupCabinets)) {
          allKeys.push(`cabinet:${rootName}:${groupName}:${cabinetName}`);
          for (const categoryName of Object.keys(categories)) {
            allKeys.push(`category:${rootName}:${groupName}:${cabinetName}:${categoryName}`);
          }
        }
      }
      for (const [cabinetName, categories] of Object.entries(rootNode.cabinets)) {
        allKeys.push(`cabinet:${rootName}:${cabinetName}`);
        for (const categoryName of Object.keys(categories)) {
          allKeys.push(`category:${rootName}:${cabinetName}:${categoryName}`);
        }
      }
    }
    setCollapsed((current) => new Set([...current, ...allKeys]));
  }, [hierarchy]);

  const selectedPart = parts.find((item) => item.id === selectedId);
  const updateDraft = (field, value) => setDraft((current) => ({ ...current, [field]: value }));
  const applyDraft = () => {
    setParts((current) => current.map((part) => part.id === draft.id ? {
      ...draft,
      texture: draft.material === "Hard Maple" ? "hard-maple" : draft.material === "Rift-Sawn White Oak" ? "rift-sawn-white-oak" : "",
    } : part));
    setDirty(true);
  };
  const save = async () => {
    try {
      const data = await apiPost(`/api/projects/${project.slug}/model`, { model: { schemaVersion: 1, assemblies: [], parts, dimensions: [] } });
      setParts(data.model?.parts || parts);
      setDirty(false);
      setNotice("3D model saved.");
    } catch (error) {
      setNotice(error.message);
    }
  };
  const generate = async () => {
    if (dirty && !window.confirm("Generate from 2D and discard your unsaved 3D edits?")) return;
    try {
      const data = await apiPost(`/api/projects/${project.slug}/generate-3d`, { defaultDepthIn: 24 });
      setParts(data.model?.parts || []);
      setSelectedId(data.model?.parts?.[0]?.id || null);
      setDirty(false);
      setNotice(`Generated ${data.model?.parts?.length || 0} 3D part(s).`);
    } catch (error) {
      setNotice(error.message);
    }
  };
  const toggleHidden = (id) => setHiddenIds((current) => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  const toggleFolder = (key) => setCollapsed((current) => {
    const next = new Set(current);
    if (next.has(key)) next.delete(key); else next.add(key);
    return next;
  });
  const folderRows = (name, parts, level, key, showParts = true) => {
    const isCollapsed = collapsed.has(key);
    const allHidden = parts.every((part) => hiddenIds.has(part.id));
    return (
      <div className={`tree-folder level-${level}`} key={key}>
        <div className="tree-folder-header">
          <button className="icon-button" onClick={() => toggleFolder(key)} aria-label={isCollapsed ? "Expand" : "Collapse"}>{isCollapsed ? "▶" : "▼"}</button>
          <button className="visibility-button" onClick={() => setHiddenIds((current) => {
            const next = new Set(current);
            parts.forEach((part) => allHidden ? next.delete(part.id) : next.add(part.id));
            return next;
          })} aria-label={allHidden ? "Show folder" : "Hide folder"}><EyeIcon hidden={allHidden} /></button>
          <span className="folder-icon">▰</span>
          <strong>{name}</strong>
          <span className="tree-count">{parts.filter((part) => !hiddenIds.has(part.id)).length}/{parts.length}</span>
        </div>
        {!isCollapsed && showParts && parts.map((part) => (
          <div className={`tree-part ${part.id === selectedId ? "active" : ""}`} key={part.id}>
            <button className="visibility-button" onClick={() => toggleHidden(part.id)} aria-label={hiddenIds.has(part.id) ? "Show part" : "Hide part"}>
              <EyeIcon hidden={hiddenIds.has(part.id)} />
            </button>
            <button className="part-select" onClick={() => setSelectedId(part.id)}>{part.name}</button>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">SketchUp Shop Documents — 3D Model View</div>
        <div className="meta">{project ? `Job: ${project.slug} | Units: ${project.units}` : "Loading job..."}</div>
      </header>
      <div className="main-layout">
        <nav className="sidebar">
          <h3>Workspace</h3>
          <ul className="nav-list">
            <li><a href="index.html">1. Project Hub</a></li>
            <li><a href={project ? `sketch.html?job=${encodeURIComponent(project.slug)}` : "sketch.html"}>2. 2D Sketch</a></li>
            <li><a className="active" href={project ? `model3d.html?job=${encodeURIComponent(project.slug)}` : "model3d.html"}>3. 3D Model View</a></li>
            <li><a className="disabled" href="#">4. Floor Plan (Next)</a></li>
            <li><a className="disabled" href="#">5. Exploded View (Next)</a></li>
            <li><a className="disabled" href="#">6. Cut List (Next)</a></li>
            <li><a className="disabled" href="#">7. Heuristic Layout (Next)</a></li>
            <li><a className="disabled" href="#">8. Material Buy List (Next)</a></li>
            <li><a className="disabled" href="#">9. Materials Catalog (Next)</a></li>
            <li><a className="disabled" href="#">10. Build Book (Next)</a></li>
          </ul>
        </nav>
        <main className="content">
          <div className="page-header">
            <div><h1>{project ? `3D Model — ${project.name}` : "3D Model View"}</h1><p>Rotate, zoom, and inspect each cabinet part.</p></div>
            <div className="header-actions">
              <button className="btn" onClick={generate}>Generate from 2D</button>
              <button className="btn primary" onClick={save}>Save 3D Model</button>
            </div>
          </div>
          {notice && <div className="notice">{notice}</div>}
          <div className="three-layout">
            <div className="three-stage">
              <ThreeViewport
                parts={parts}
                hiddenIds={hiddenIds}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onReady={setViewportApi}
                onViewChange={handleViewChange}
              />
              <div className="three-toolbar">
                <label className="view-preset-control">
                  <span>View</span>
                  <select value={activeView} onChange={(event) => viewportApi?.setView(event.target.value)}>
                    {Object.entries(VIEW_DEFINITIONS).map(([view, definition]) => (
                      <option key={view} value={view}>{definition.label}</option>
                    ))}
                  </select>
                </label>
                <button className="btn" onClick={() => viewportApi?.fit()}>Fit to View</button>
                <button className="btn" onClick={() => viewportApi?.zoom(0.82)}>Zoom In</button>
                <button className="btn" onClick={() => viewportApi?.zoom(1.22)}>Zoom Out</button>
              </div>
              <OrientationCube activeView={activeView} onView={(view) => viewportApi?.setView(view)} />
            </div>
            <aside className="panel">
              <h2>Cabinet Parts</h2>
              <div className="part-tree">
                {Object.entries(hierarchy).map(([rootName, rootNode]) => {
                  const groupPartsList = Object.values(rootNode.groups).flatMap((cabinets) =>
                    Object.values(cabinets).flatMap((categories) => Object.values(categories).flat())
                  );
                  const directCabinetPartsList = Object.values(rootNode.cabinets).flatMap((categories) =>
                    Object.values(categories).flat()
                  );
                  const rootParts = [...groupPartsList, ...directCabinetPartsList];
                  const rootKey = `root:${rootName}`;
                  return (
                    <div className="tree-root" key={rootName}>
                      {folderRows(rootName, rootParts, 0, rootKey, false)}
                      {!collapsed.has(rootKey) && (
                        <>
                          {Object.entries(rootNode.groups).map(([groupName, groupCabinets]) => {
                            const groupParts = Object.values(groupCabinets).flatMap((categories) =>
                              Object.values(categories).flat()
                            );
                            const groupKey = `group:${rootName}:${groupName}`;
                            return (
                              <div className="tree-group" key={groupName}>
                                {folderRows(groupName, groupParts, 1, groupKey, false)}
                                {!collapsed.has(groupKey) && sortCabinetEntries(groupCabinets).map(([cabinetName, categories]) => {
                                  const cabinetParts = Object.values(categories).flat();
                                  const cabinetKey = `cabinet:${rootName}:${groupName}:${cabinetName}`;
                                  return (
                                    <div className="tree-cabinet" key={cabinetName}>
                                      {folderRows(cabinetName, cabinetParts, 2, cabinetKey, false)}
                                      {!collapsed.has(cabinetKey) && Object.entries(categories).map(([categoryName, categoryParts]) =>
                                        folderRows(categoryName, categoryParts, 3, `category:${rootName}:${groupName}:${cabinetName}:${categoryName}`)
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            );
                          })}
                          {sortCabinetEntries(rootNode.cabinets).map(([cabinetName, categories]) => {
                            const cabinetParts = Object.values(categories).flat();
                            const cabinetKey = `cabinet:${rootName}:${cabinetName}`;
                            return (
                              <div className="tree-cabinet" key={cabinetName}>
                                {folderRows(cabinetName, cabinetParts, 1, cabinetKey, false)}
                                {!collapsed.has(cabinetKey) && Object.entries(categories).map(([categoryName, categoryParts]) =>
                                  folderRows(categoryName, categoryParts, 2, `category:${rootName}:${cabinetName}:${categoryName}`)
                                )}
                              </div>
                            );
                          })}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
              {selectedPart && <PartInspector part={draft || selectedPart} onChange={updateDraft} onApply={applyDraft} onDelete={() => {
                setParts((current) => current.filter((part) => part.id !== selectedId));
                setSelectedId(null);
                setDirty(true);
              }} />}
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}

createRoot(document.getElementById("model3d-root")).render(<App />);
