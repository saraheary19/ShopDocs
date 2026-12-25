(() => {
  let state = null;
  let editingMaterialId = null;
  let focusPartEditorAfterRender = false;
  let materialDialogOpener = null;
  let pendingMaterialSave = false;
  const byId = (id) => document.getElementById(id);
  const valueOrEmpty = (value) => value === null || value === undefined ? '' : value;
  const escapeHtml = (value) => String(valueOrEmpty(value)).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const callRuby = (name, ...args) => {
    const callback = window.sketchup && window.sketchup[name];
    if (typeof callback !== 'function') {
      showMessage(`Shop Docs action "${name}" is unavailable. Reopen the extension and try again.`, true);
      return false;
    }
    callback(...args);
    return true;
  };
  const formData = (form) => {
    const result = {};
    new FormData(form).forEach((value, key) => { result[key] = value; });
    return result;
  };
  const typeLabel = (type) => ({ lumber: 'Lumber', sheet: 'Sheet good', solid: 'Solid stock', hardware: 'Hardware', other: 'Other' })[type] || type || 'Other';

  function setTab(name) {
    document.querySelectorAll('.tab').forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === name));
    document.querySelectorAll('.panel').forEach((panel) => panel.classList.toggle('active', panel.dataset.panel === name));
  }

  function openMaterialDialog() {
    const dialog = byId('material-dialog');
    materialDialogOpener = document.activeElement;
    byId('workspace').setAttribute('aria-hidden', 'true');
    dialog.hidden = false;
    byId('material-form').elements.namedItem('name').focus();
  }

  function closeMaterialDialog() {
    const dialog = byId('material-dialog');
    if (dialog.hidden) return;

    dialog.hidden = true;
    byId('workspace').removeAttribute('aria-hidden');
    pendingMaterialSave = false;
    const focusTarget = materialDialogOpener && document.body.contains(materialDialogOpener)
      ? materialDialogOpener
      : document.querySelector('[data-action="new-material"]');
    materialDialogOpener = null;
    if (focusTarget) focusTarget.focus();
  }

  function renderMaterialOptions(selectedId) {
    const options = ['<option value="">Unassigned</option>'].concat(((state && state.materials) || []).map((material) =>
      `<option value="${escapeHtml(material.id)}">${escapeHtml(material.name)}</option>`
    ));
    byId('part-material').innerHTML = options.join('');
    byId('part-material').value = selectedId || '';
  }

  function renderDetectedMaterial(part) {
    const note = byId('part-material-note');
    const modelMaterial = part.sketchup_material_name || '';
    if (modelMaterial) {
      const selectedMaterial = (state.materials || []).find((material) => material.id === part.material_id);
      if (selectedMaterial && selectedMaterial.name.trim().toLowerCase() === modelMaterial.trim().toLowerCase()) {
        note.textContent = `Detected SketchUp material: ${modelMaterial} (matched to the catalog).`;
      } else if (selectedMaterial) {
        note.textContent = `SketchUp material ${modelMaterial} detected; catalog assignment ${selectedMaterial.name} will be used.`;
      } else {
        note.textContent = `Detected SketchUp material: ${modelMaterial}. Add a matching catalog entry to estimate purchases, or choose a catalog material.`;
      }
      note.hidden = false;
    } else if (part.material_issue) {
      note.textContent = `${part.material_issue}. Choose a catalog material to estimate purchases.`;
      note.hidden = false;
    } else {
      note.textContent = '';
      note.hidden = true;
    }
  }

  function renderParts() {
    const parts = (state && state.parts) || [];
    byId('part-count').textContent = `${parts.length} part row${parts.length === 1 ? '' : 's'}`;
    byId('empty-parts').hidden = parts.length > 0;
    byId('parts-table').innerHTML = parts.map((part) => {
      const id = (part.entity_ids && part.entity_ids[0]) || '';
      const dataBadge = part.inferred ? '<span class="badge">Check dimensions</span>' : '<span class="data-badge">Ready</span>';
      return `<tr><td>${escapeHtml(part.hierarchy_text)}</td><td>${escapeHtml(part.name)}</td><td>${escapeHtml(part.material_name)}</td><td>${escapeHtml(part.quantity)}</td><td>${escapeHtml(part.length_text)}</td><td>${escapeHtml(part.width_text)}</td><td>${escapeHtml(part.thickness_text)}</td><td>${dataBadge}</td><td><button class="button button-quiet" data-action="edit-part" data-id="${escapeHtml(id)}">Edit</button></td></tr>`;
    }).join('');

    const focused = state && state.focused && state.focused[0];
    const form = byId('part-form');
    form.hidden = !focused;
    byId('focus-title').textContent = focused ? focused.name : 'No component selected';
    byId('focus-status').textContent = focused
      ? (focused.is_part ? 'Leaf part; included automatically' : 'Assembly/container; nested leaf groups/components are listed instead')
      : 'Select a group or component in the model to edit it';
    if (!focused) return;

    ['entity_id', 'name', 'part_number', 'length', 'width', 'thickness', 'grain', 'edge_treatment', 'notes'].forEach((key) => {
      form.elements.namedItem(key).value = valueOrEmpty(focused[`${key}_text`] !== undefined ? focused[`${key}_text`] : focused[key]);
    });
    renderMaterialOptions(focused.material_id);
    renderDetectedMaterial(focused);
  }

  function renderMaterials() {
    const materials = (state && state.materials) || [];
    byId('empty-materials').hidden = materials.length > 0;
    byId('materials-table').innerHTML = materials.map((material) => {
      const stock = [material.stock_length_text, material.stock_width_text, material.stock_thickness_text].filter(Boolean).join(' x ');
      return `<tr><td>${escapeHtml(material.name)}</td><td>${escapeHtml(typeLabel(material.type))}</td><td>${escapeHtml(stock || 'Not set')}</td><td>${escapeHtml(material.purchase_unit || 'unit')}</td><td><button class="button button-quiet" data-action="edit-material" data-id="${escapeHtml(material.id)}">Edit</button> <button class="button button-quiet" data-action="delete-material" data-id="${escapeHtml(material.id)}">Remove</button></td></tr>`;
    }).join('');

    const form = byId('material-form');
    const material = materials.find((item) => item.id === editingMaterialId);
    byId('material-editor-title').textContent = material ? `Edit ${material.name}` : 'New material';
    ['id', 'name', 'type', 'species', 'grade', 'supplier', 'sku', 'purchase_unit', 'stock_length', 'stock_width', 'stock_thickness', 'waste_percent', 'price', 'notes'].forEach((key) => {
      const value = material ? valueOrEmpty(material[`${key}_text`] !== undefined ? material[`${key}_text`] : material[key]) : (key === 'waste_percent' ? '15' : '');
      form.elements.namedItem(key).value = value;
    });
  }

  function renderCutList() {
    const parts = (state && state.parts) || [];
    byId('cut-parts-table').innerHTML = parts.map((part) =>
      `<tr><td>${escapeHtml(part.hierarchy_text)}</td><td>${escapeHtml(part.name)}</td><td>${escapeHtml(part.material_name)}</td><td>${escapeHtml(part.quantity)}</td><td>${escapeHtml(part.length_text)}</td><td>${escapeHtml(part.width_text)}</td><td>${escapeHtml(part.thickness_text)}</td><td>${escapeHtml(part.notes)}</td></tr>`
    ).join('');
    byId('buy-table').innerHTML = ((state && state.buy_list) || []).map((row) => {
      const area = row.required_area ? `${Number(row.required_area).toFixed(1)} sq in` : '';
      const amount = row.suggested_quantity == null ? 'Not estimated' : `${row.suggested_quantity} ${row.purchase_unit}`;
      return `<tr><td>${escapeHtml(row.material_name)}</td><td>${escapeHtml(row.required_length_text)}</td><td>${escapeHtml(area)}</td><td>${escapeHtml(amount)}</td><td>${escapeHtml(row.estimate_note)}</td></tr>`;
    }).join('');
  }

  function renderProject() {
    const project = (state && state.project) || {};
    const form = byId('project-form');
    ['title', 'notes', 'assembly_steps'].forEach((key) => { form.elements.namedItem(key).value = project[key] || ''; });
    byId('scene-list').innerHTML = (project.scenes || []).map((scene) => `<li>${escapeHtml(scene)}</li>`).join('') || '<li>No saved scenes</li>';
  }

  function renderCutBuffer() {
    const select = byId('cut-buffer');
    const customInput = byId('custom-cut-buffer');
    const applyButton = document.querySelector('[data-action="apply-cut-buffer"]');
    const value = (state && state.cut_buffer) || '1/8"';
    const isPreset = Array.from(select.options).some((option) => option.value === value);
    select.value = isPreset ? value : 'custom';
    customInput.value = isPreset ? '' : value;
    customInput.hidden = select.value !== 'custom';
    applyButton.hidden = select.value !== 'custom';
  }

  function renderWarnings() {
    const warnings = (state && state.warnings) || [];
    const container = byId('warnings');
    container.hidden = warnings.length === 0;
    container.innerHTML = warnings.map((warning) => `<p>${escapeHtml(warning)}</p>`).join('');
  }

  function render() {
    if (!state) return;
    byId('connection').textContent = 'Connected';
    renderParts();
    renderMaterials();
    renderCutList();
    renderProject();
    renderWarnings();
    renderCutBuffer();
    if (focusPartEditorAfterRender) {
      focusPartEditorAfterRender = false;
      if (state.focused && state.focused[0]) {
        requestAnimationFrame(() => byId('part-form').scrollIntoView({ behavior: 'smooth', block: 'start' }));
      }
    }
  }

  function showMessage(message, isError) {
    if (isError) pendingMaterialSave = false;
    const notice = byId('notice');
    notice.textContent = message;
    notice.classList.toggle('error', Boolean(isError));
    notice.hidden = false;
  }

  function resetMaterialForm() {
    editingMaterialId = null;
    byId('material-form').reset();
    byId('material-form').elements.namedItem('id').value = '';
    byId('material-form').elements.namedItem('waste_percent').value = '15';
    renderMaterials();
  }

  document.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-tab]');
    if (tab) setTab(tab.dataset.tab);

    const button = event.target.closest('[data-action]');
    if (!button) return;
    const { action, id } = button.dataset;
    if (action === 'analyze') callRuby('analyze');
    if (action === 'export') callRuby('exportDocuments');
    if (action === 'edit-part') {
      focusPartEditorAfterRender = callRuby('focusEntity', id);
    }
    if (action === 'new-material') { editingMaterialId = null; resetMaterialForm(); setTab('materials'); openMaterialDialog(); }
    if (action === 'edit-material') { editingMaterialId = id; renderMaterials(); openMaterialDialog(); }
    if (action === 'close-material-dialog') closeMaterialDialog();
    if (action === 'delete-material' && window.confirm('Remove this material from the shared catalog? Existing part assignments will become unassigned.')) callRuby('deleteMaterial', id);
    if (action === 'reset-material') resetMaterialForm();
    if (action === 'import-materials') callRuby('importMaterials');
    if (action === 'export-materials') callRuby('exportMaterials');
    if (action === 'apply-cut-buffer') {
      const value = byId('custom-cut-buffer').value.trim();
      if (!value) {
        showMessage('Enter a custom cut buffer before applying it.', true);
        return;
      }
      callRuby('setCutBuffer', value);
    }
  });

  byId('cut-buffer').addEventListener('change', (event) => {
    const custom = event.currentTarget.value === 'custom';
    byId('custom-cut-buffer').hidden = !custom;
    document.querySelector('[data-action="apply-cut-buffer"]').hidden = !custom;
    if (custom && !byId('custom-cut-buffer').value) {
      byId('custom-cut-buffer').value = (state && state.cut_buffer) || '';
    }
    if (!custom) callRuby('setCutBuffer', event.currentTarget.value);
  });

  byId('part-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = formData(event.currentTarget);
    callRuby('savePart', JSON.stringify(data));
  });

  byId('material-form').addEventListener('submit', (event) => {
    event.preventDefault();
    pendingMaterialSave = true;
    if (!callRuby('saveMaterial', JSON.stringify(formData(event.currentTarget)))) {
      pendingMaterialSave = false;
    }
  });

  byId('project-form').addEventListener('submit', (event) => {
    event.preventDefault();
    callRuby('saveProject', JSON.stringify(formData(event.currentTarget)));
  });

  window.ShopDocs = {
    receiveState(nextState) {
      state = nextState;
      render();
      if (pendingMaterialSave) {
        editingMaterialId = null;
        closeMaterialDialog();
      }
    },
    receiveMaterials(materials) {
      state = state || {
        project: { title: '', notes: '', assembly_steps: '', scenes: [] },
        parts: [],
        materials: [],
        buy_list: [],
        warnings: [],
        focused: [],
        cut_buffer: '1/8"'
      };
      state.materials = materials;
      renderMaterials();
      renderParts();
      if (pendingMaterialSave) {
        editingMaterialId = null;
        closeMaterialDialog();
      }
    },
    showMessage
  };

  document.addEventListener('keydown', (event) => {
    const dialog = byId('material-dialog');
    if (dialog.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMaterialDialog();
      return;
    }
    if (event.key !== 'Tab') return;

    const focusable = Array.from(dialog.querySelectorAll('button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled])'));
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener('DOMContentLoaded', () => callRuby('ready'));
})();