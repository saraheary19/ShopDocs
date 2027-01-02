// Client API wrapper for local Python server (with graceful offline notice)

export async function listProjects() {
  const res = await fetch("/api/projects");
  if (!res.ok) throw new Error("Failed to load projects");
  return res.json();
}

export async function createProject(name, units = "in") {
  const res = await fetch("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, units }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to create project");
  return data;
}

export async function getProject(slug) {
  const res = await fetch(`/api/projects/${encodeURIComponent(slug)}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load project");
  return data;
}

export async function updateProject(slug, settings) {
  const res = await fetch(`/api/projects/${encodeURIComponent(slug)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(settings),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update project");
  return data;
}

export async function saveSketches(slug, pages, commandNote = "save_sketches") {
  const res = await fetch(`/api/projects/${encodeURIComponent(slug)}/sketches`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pages, commandNote }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to save sketches");
  return data;
}

export async function generate3DFromSketches(slug, defaultDepthIn = 24.0) {
  const res = await fetch(`/api/projects/${encodeURIComponent(slug)}/generate-3d`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ defaultDepthIn }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to generate 3D model");
  return data;
}

export async function saveModel(slug, model, commandNote = "save_model") {
  const res = await fetch(`/api/projects/${encodeURIComponent(slug)}/model`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, commandNote }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to save 3D model");
  return data;
}
