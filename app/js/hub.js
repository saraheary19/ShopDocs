import { createProject, listProjects } from "./api.js";

const projectsBody = document.getElementById("projectsBody");
const searchInput = document.getElementById("searchInput");
const newProjectPanel = document.getElementById("newProjectPanel");
const newProjectForm = document.getElementById("newProjectForm");
const btnNewToggle = document.getElementById("btnNewToggle");
const btnCancelNew = document.getElementById("btnCancelNew");
const statusBanner = document.getElementById("statusBanner");

let allProjects = [];

function showStatus(msg, isError = false) {
  statusBanner.textContent = msg;
  statusBanner.style.display = "block";
  statusBanner.style.borderColor = isError ? "#dc2626" : "#f59e0b";
  statusBanner.style.background = isError ? "#fef2f2" : "#fffbeb";
}

function renderProjects() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = allProjects.filter((p) =>
    p.name.toLowerCase().includes(query) || p.slug.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    projectsBody.innerHTML =
      '<tr><td colspan="6">No projects found. Click <strong>+ New Project (Job)</strong> to create one.</td></tr>';
    return;
  }

  projectsBody.innerHTML = filtered
    .map(
      (p) => `
      <tr>
        <td><strong>${escapeHtml(p.name)}</strong></td>
        <td><code>./jobs/${escapeHtml(p.slug)}/</code></td>
        <td class="mono">${escapeHtml(p.units)}</td>
        <td class="mono">${p.pageCount}</td>
        <td class="mono">${escapeHtml((p.updatedAt || "").replace("T", " ").slice(0, 16))}</td>
        <td>
          <a class="btn primary" href="sketch.html?job=${encodeURIComponent(p.slug)}">Open 2D Sketch</a>
          <a class="btn" href="model3d.html?job=${encodeURIComponent(p.slug)}">3D Model</a>
        </td>
      </tr>`
    )
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function refresh() {
  try {
    const data = await listProjects();
    allProjects = data.projects || [];
    renderProjects();
  } catch (err) {
    showStatus(`Could not reach local server (${err.message}). Start it with: python server/app_server.py`, true);
    projectsBody.innerHTML = '<tr><td colspan="6">Server offline.</td></tr>';
  }
}

btnNewToggle.addEventListener("click", () => {
  newProjectPanel.style.display = newProjectPanel.style.display === "none" ? "block" : "none";
  document.getElementById("projectName").focus();
});

btnCancelNew.addEventListener("click", () => {
  newProjectPanel.style.display = "none";
});

newProjectForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("projectName").value;
  const units = document.getElementById("projectUnits").value;
  try {
    const created = await createProject(name, units);
    newProjectForm.reset();
    newProjectPanel.style.display = "none";
    showStatus(`Created job folder ./jobs/${created.project.slug}/`);
    await refresh();
  } catch (err) {
    showStatus(err.message, true);
  }
});

searchInput.addEventListener("input", renderProjects);

refresh();
