(() => {
  let state = null;
  let editingMaterialId = null;
  let partDialogOpener = null;
  let pendingPartSave = false;
  let pendingPartEditEntityId = null;
  let showAllParts = false;
  let lastFocusedKey = '';
  let materialDialogOpener = null;
  let pendingMaterialSave = false;
  let projectFormDirty = false;
  let previousStockUnit = 'in';
  const stockUnitInches = { in: 1, ft: 12, mm: 1 / 25.4, cm: 1 / 2.54 };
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
  const parseDimensionInput = (value) => {
    const text = String(value).trim().replace(/^~\s*/, '');
    if (!text) return null;
    const withoutUnit = text.replace(/\s*(in|ft|mm|cm)$/i, '').trim();
    const mixed = withoutUnit.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (mixed) {
      const denominator = Number(mixed[3]);
      if (!denominator) return null;
      const whole = Number(mixed[1]);
      const fraction = Number(mixed[2]) / denominator;
      return whole < 0 ? whole - fraction : whole + fraction;
    }
    const fraction = withoutUnit.match(/^(-?\d+)\s*\/\s*(\d+)$/);
    if (fraction) {
      const denominator = Number(fraction[2]);
      if (!denominator) return null;
      return Number(fraction[1]) / denominator;
    }
    const number = Number(withoutUnit);
    return Number.isFinite(number) ? number : null;
  };

  function setTab(name) {
    document.querySelectorAll('.tab').forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === name));
    document.querySelectorAll('.panel').forEach((panel) => panel.classList.toggle('active', panel.dataset.panel === name));
  }

  function openModal(dialogId, opener, focusSelector) {
    const dialog = byId(dialogId);
    byId('workspace').setAttribute('aria-hidden', 'true');
    dialog.hidden = false;
    const target = focusSelector && dialog.querySelector(focusSelector);
    if (target) target.focus();
    return opener;
  }

  function closeModal(dialogId, opener, fallbackSelector) {
    const dialog = byId(dialogId);
    if (dialog.hidden) return;

    dialog.hidden = true;
    const anyOpen = !byId('material-dialog').hidden || !byId('part-dialog').hidden;
    if (!anyOpen) byId('workspace').removeAttribute('aria-hidden');
    const focusTarget = opener && document.body.contains(opener)
      ? opener
      : (fallbackSelector && document.querySelector(fallbackSelector));
    if (focusTarget) focusTarget.focus();
  }

  function openPartDialog(part) {
    if (!part) return;

    populatePartForm(part);
    partDialogOpener = openModal('part-dialog', document.activeElement, '#part-form input[name="name"]');
  }

  function closePartDialog() {
    if (byId('part-dialog').hidden) return;

    pendingPartSave = false;
    const opener = partDialogOpener;
    partDialogOpener = null;
    closeModal('part-dialog', opener, null);
  }

  function openMaterialDialog() {
    materialDialogOpener = openModal('material-dialog', document.activeElement, '#material-form input[name="name"]');
  }

  function closeMaterialDialog() {
    if (byId('material-dialog').hidden) return;

    pendingMaterialSave = false;
    const opener = materialDialogOpener;
    materialDialogOpener = null;
    closeModal('material-dialog', opener, '[data-action="new-material"]');
  }

  function renderMaterialOptions(selectedId) {
    const select = byId('part-material');
    const materials = (state && state.materials) || [];
    const options = ['<option value="">Unassigned</option>'].concat(materials.map((material) =>
      `<option value="${escapeHtml(material.id)}">${escapeHtml(material.name)}</option>`
    ));
    select.innerHTML = options.join('');
    const matched = catalogMaterialForId(selectedId);
    select.value = matched ? matched.id : '';
  }

  function catalogMaterialForId(selectedId) {
    const id = selectedId === null || selectedId === undefined ? '' : String(selectedId);
    if (!id) return null;

    return ((state && state.materials) || []).find((material) =>
      String(material.id) === id ||
      (Array.isArray(material.legacy_ids) && material.legacy_ids.some((legacyId) => String(legacyId) === id))
    ) || null;
  }

  function renderDetectedMaterial(part) {
    const note = byId('part-material-note');
    const materials = (state && state.materials) || [];
    const modelMaterial = part.sketchup_material_name || '';
    const selectedMaterial = catalogMaterialForId(part.material_id);
    if (materials.length === 0) {
      note.textContent = 'No catalog materials are loaded yet. Add or import materials in the Materials tab.';
      note.hidden = false;
      return;
    }
    if (selectedMaterial && selectedMaterial.type !== 'hardware' &&
      (!Array.isArray(selectedMaterial.stock_sizes) || selectedMaterial.stock_sizes.length === 0)) {
      note.textContent = `Catalog material ${selectedMaterial.name} has no purchase stock sizes. Add them in the Materials tab before estimating quantities.`;
      note.hidden = false;
      return;
    }
    if (modelMaterial) {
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

  function warningMarker(label, details) {
    return `<span class="inline-warning" role="img" aria-label="${escapeHtml(label)}" title="${escapeHtml(details)}">&#9888;</span>`;
  }

  function dimensionCell(part, key) {
    const inferredKey = `inferred_${key}`;
    const inferred = part[inferredKey] === true ||
      (part[inferredKey] === undefined && part.inferred === true && !part[`explicit_${key}_text`]);
    const marker = inferred ? `${warningMarker('Dimension inferred', `${key} inferred from geometry`)} ` : '';
    return `${marker}${escapeHtml(part[`${key}_text`])}`;
  }

  function materialCell(part) {
    const marker = part.material_warning
      ? `${warningMarker('Material warning', part.material_warning)} `
      : '';
    return `${marker}${escapeHtml(part.material_name)}`;
  }

  function otherWarningsCell(part) {
    const warnings = Array.isArray(part.other_warnings) ? part.other_warnings : [];
    if (warnings.length) return warningMarker('Other part warning', warnings.join(' '));

    const hasInlineWarning = !!part.material_warning || ['length', 'width', 'thickness'].some((key) =>
      part[`inferred_${key}`] === true ||
      (part[`inferred_${key}`] === undefined && part.inferred === true && !part[`explicit_${key}_text`])
    );
    return hasInlineWarning
      ? ''
      : '<span class="data-badge part-status-icon" role="img" aria-label="No other warnings">&#10003;</span>';
  }

  function populatePartForm(focused) {
    const form = byId('part-form');
    byId('part-editor-title').textContent = focused.name ? `Edit ${focused.name}` : 'Edit part';
    const dims = [focused.inferred_length_text, focused.inferred_width_text, focused.inferred_thickness_text].filter(Boolean).join(' × ');
    const summary = byId('part-model-summary');
    summary.textContent = dims
      ? (focused.geometry_dimensions_reliable
        ? `Reliable dimensions from geometry: ${dims}. Enter finished dimensions below only to override them.`
        : `Geometry estimate: ${dims}. Enter finished dimensions below to override estimates.`)
      : 'Enter finished dimensions below to override geometry estimates.';
    const entityId = focused.entity_id || (focused.entity_ids && focused.entity_ids[0]) || '';
    form.elements.namedItem('entity_id').value = valueOrEmpty(entityId);
    const entityIds = Array.isArray(focused.entity_ids) ? focused.entity_ids : [entityId];
    form.elements.namedItem('entity_ids').value = JSON.stringify(entityIds.filter(Boolean));
    ['name', 'grain', 'edge_treatment', 'notes'].forEach((key) => {
      form.elements.namedItem(key).value = valueOrEmpty(focused[key]);
    });
    ['length', 'width', 'thickness'].forEach((key) => {
      const input = form.elements.namedItem(key);
      input.value = valueOrEmpty(focused[`explicit_${key}_text`]);
      const estimate = focused[`inferred_${key}_text`];
      input.placeholder = estimate
        ? `${focused.geometry_dimensions_reliable ? 'Geometry' : 'Estimate'}: ${estimate}`
        : 'Use geometry estimate';
    });
    renderMaterialOptions(focused.material_id);
    renderDetectedMaterial(focused);
  }

  function currentPartRows() {
    const allParts = (state && state.parts) || [];
    const focused = (state && state.focused) || [];
    if (focused.length > 0 && !showAllParts && Array.isArray(state.focused_parts)) {
      return { rows: state.focused_parts, filtered: true, total: allParts.length };
    }
    return { rows: allParts, filtered: false, total: allParts.length };
  }

  function renderParts() {
    const focusedList = (state && state.focused) || [];
    const focusedKey = focusedList.map((item) => item.entity_id).join(',');
    if (focusedKey !== lastFocusedKey) {
      lastFocusedKey = focusedKey;
      showAllParts = false;
    }

    const { rows: parts, filtered, total } = currentPartRows();
    const toggleBtn = byId('toggle-parts-scope');
    if (focusedList.length > 0 && Array.isArray(state.focused_parts)) {
      toggleBtn.hidden = false;
      toggleBtn.textContent = showAllParts ? 'Show selection only' : 'Show all parts';
    } else {
      toggleBtn.hidden = true;
    }
    byId('part-count').textContent = filtered
      ? `${parts.length} of ${total} part row${total === 1 ? '' : 's'}`
      : `${parts.length} part row${parts.length === 1 ? '' : 's'}`;
    const emptyState = byId('empty-parts');
    emptyState.hidden = parts.length > 0;
    emptyState.textContent = filtered
      ? 'No lower groups or components found inside the selected object.'
      : 'No leaf groups or components found. Nested objects are treated as assemblies; their deepest groups/components appear here automatically.';
    byId('parts-table').innerHTML = parts.map((part, index) => {
      const id = (part.entity_ids && part.entity_ids[0]) || '';
      const dataBadge = otherWarningsCell(part);
      return `<tr><td class="part-identity"><span class="part-name">${escapeHtml(part.name)}</span><span class="part-hierarchy">${escapeHtml(part.hierarchy_text)}</span></td><td class="part-material">${materialCell(part)}</td><td>${escapeHtml(part.quantity)}</td><td>${dimensionCell(part, 'length')}</td><td>${dimensionCell(part, 'width')}</td><td>${dimensionCell(part, 'thickness')}</td><td class="part-data-status">${dataBadge}</td><td class="part-actions"><button class="button button-quiet" data-action="edit-part" data-index="${index}" data-id="${escapeHtml(id)}">Edit</button></td></tr>`;
    }).join('');

    const focused = focusedList[0];
    byId('focus-title').textContent = focused ? focused.name : 'No component selected';
    byId('focus-status').textContent = focused
      ? (focused.is_part ? 'Leaf part; included automatically' : 'Assembly/container; showing lower components')
      : 'Select a group or component in the model to filter to its lower components';
  }

  function renderMaterials() {
    const materials = (state && state.materials) || [];
    byId('empty-materials').hidden = materials.length > 0;
    byId('materials-table').innerHTML = materials.map((material) => {
      const stockSizes = Array.isArray(material.stock_sizes_text) ? material.stock_sizes_text.filter(Boolean) : [];
      const stock = stockSizes.length
        ? `<ul class="catalog-stock-sizes">${stockSizes.map((size) => `<li><span class="catalog-stock-marker" aria-hidden="true">&#9656;</span><span>${escapeHtml(size)}</span></li>`).join('')}</ul>`
        : 'Not set';
      return `<tr><td>${escapeHtml(material.name)}</td><td>${escapeHtml(typeLabel(material.type))}</td><td>${stock}</td><td>${escapeHtml(material.purchase_unit || 'unit')}</td><td><button class="button button-quiet" data-action="edit-material" data-id="${escapeHtml(material.id)}">Edit</button> <button class="button button-quiet" data-action="duplicate-material" data-id="${escapeHtml(material.id)}">Duplicate</button> <button class="button button-quiet" data-action="delete-material" data-id="${escapeHtml(material.id)}">Remove</button></td></tr>`;
    }).join('');

    const dialog = byId('material-dialog');
    if (!dialog.hidden && !pendingMaterialSave) return;

    populateMaterialForm(materials.find((item) => item.id === editingMaterialId));
  }

  function populateMaterialForm(material) {
    const form = byId('material-form');
    byId('material-editor-title').textContent = material ? `Edit ${material.name}` : 'New material';
    ['id', 'name', 'type', 'stock_unit', 'waste_percent', 'price', 'notes'].forEach((key) => {
      const value = material
        ? (key === 'stock_unit' ? 'in' : valueOrEmpty(material[key]))
        : (key === 'waste_percent' ? '15' : (key === 'stock_unit' ? 'in' : ''));
      form.elements.namedItem(key).value = value;
    });
    previousStockUnit = 'in';
    renderStockSizes(material ? material.stock_sizes : []);
  }

  function addStockSizeRow(size) {
    const fragment = byId('stock-size-template').content.cloneNode(true);
    const row = fragment.querySelector('.stock-size-row');
    ['length', 'width', 'thickness'].forEach((dimension) => {
      const input = row.querySelector(`[data-stock-dimension="${dimension}"]`);
      const value = size && size[dimension];
      input.value = value === null || value === undefined ? '' : String(Number(Number(value).toFixed(4)));
    });
    byId('stock-sizes-list').appendChild(fragment);
  }

  function renderStockSizes(sizes) {
    const list = byId('stock-sizes-list');
    list.innerHTML = '';
    (sizes || []).forEach((size) => addStockSizeRow(size));
    if (!list.children.length) addStockSizeRow(null);
  }

  function renderCutList() {
    const hasFocusedSelection = (state.focused || []).length > 0 && Array.isArray(state.focused_parts);
    const parts = hasFocusedSelection ? state.focused_parts : (state.parts || []);
    const buyList = hasFocusedSelection ? (state.focused_buy_list || []) : (state.buy_list || []);
    byId('cut-parts-table').innerHTML = parts.map((part) => {
      const notes = part.notes_summary !== undefined ? part.notes_summary : part.notes;
      return `<tr><td>${escapeHtml(part.hierarchy_text)}</td><td>${escapeHtml(part.name)}</td><td>${materialCell(part)}</td><td>${escapeHtml(part.quantity)}</td><td>${dimensionCell(part, 'length')}</td><td>${dimensionCell(part, 'width')}</td><td>${dimensionCell(part, 'thickness')}</td><td>${escapeHtml(notes)}</td></tr>`;
    }).join('');
    byId('buy-table').innerHTML = buyList.map((row) => {
      const area = row.required_area ? `${Number(row.required_area).toFixed(1)} sq in` : '';
      const amount = row.suggested_quantity == null ? 'Not estimated' : `${row.suggested_quantity} ${row.purchase_unit}`;
      return `<tr><td>${escapeHtml(row.material_name)}</td><td>${escapeHtml(row.stock_size_text || '')}</td><td>${escapeHtml(row.required_length_text)}</td><td>${escapeHtml(area)}</td><td>${escapeHtml(amount)}</td><td>${escapeHtml(row.estimate_note)}</td></tr>`;
    }).join('');
  }

  function renderProject() {
    const project = (state && state.project) || {};
    const form = byId('project-form');
    if (!projectFormDirty) {
      ['title', 'notes', 'assembly_steps'].forEach((key) => { form.elements.namedItem(key).value = project[key] || ''; });
    }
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
    const hasFocusedSelection = !!state && (state.focused || []).length > 0 && Array.isArray(state.focused_parts);
    const warnings = hasFocusedSelection && Array.isArray(state.focused_warnings)
      ? state.focused_warnings
      : ((state && state.warnings) || []);
    const markup = warnings.map((warning) => `<p>${escapeHtml(warning)}</p>`).join('');
    ['warnings', 'cut-warnings'].forEach((id) => {
      const container = byId(id);
      if (!container) return;
      container.hidden = warnings.length === 0;
      container.innerHTML = markup;
    });
  }

  function render() {
    if (!state) return;
    byId('connection').textContent = 'Connected';
    if (state.version) byId('app-version').textContent = `v${state.version}`;
    renderParts();
    renderMaterials();
    renderCutList();
    renderProject();
    renderWarnings();
    renderCutBuffer();
  }

  function showMessage(message, isError) {
    if (isError) {
      pendingMaterialSave = false;
      pendingPartSave = false;
      pendingPartEditEntityId = null;
    }
    const notice = byId('notice');
    notice.textContent = message;
    notice.classList.toggle('error', Boolean(isError));
    notice.hidden = false;
  }

  function resetMaterialForm() {
    editingMaterialId = null;
    byId('material-form').reset();
    populateMaterialForm(null);
  }

  function duplicateMaterial(id) {
    const source = ((state && state.materials) || []).find((material) => material.id === id);
    if (!source) return;
    editingMaterialId = null;
    const copy = Object.assign({}, source, {
      id: '',
      name: `${source.name} Copy`,
      legacy_ids: []
    });
    populateMaterialForm(copy);
    byId('material-editor-title').textContent = `Duplicate ${source.name}`;
    setTab('materials');
    openMaterialDialog();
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
      const { rows } = currentPartRows();
      const rowIndex = Number(button.dataset.index);
      const row = (Number.isInteger(rowIndex) && rows[rowIndex]) ||
        rows.find((part) => (part.entity_ids && part.entity_ids[0]) === id) ||
        ((state && state.parts) || []).find((part) => (part.entity_ids && part.entity_ids[0]) === id);
      if (row) {
        const modelMaterial = (row.sketchup_material_name || '').trim();
        if (modelMaterial && !catalogMaterialForId(row.material_id)) {
          pendingPartEditEntityId = row.entity_id || (row.entity_ids && row.entity_ids[0]) || id;
          if (callRuby('ensureDetectedMaterial', modelMaterial)) return;
          pendingPartEditEntityId = null;
          return;
        }
        openPartDialog(row);
      } else {
        showMessage('Could not find that part row. Click Analyze model and try again.', true);
      }
    }
    if (action === 'toggle-parts-scope') {
      showAllParts = !showAllParts;
      renderParts();
    }
    if (action === 'close-part-dialog') closePartDialog();
    if (action === 'new-material') { editingMaterialId = null; resetMaterialForm(); setTab('materials'); openMaterialDialog(); }
    if (action === 'edit-material') {
      editingMaterialId = id;
      populateMaterialForm(((state && state.materials) || []).find((item) => item.id === id));
      openMaterialDialog();
    }
    if (action === 'duplicate-material') duplicateMaterial(id);
    if (action === 'close-material-dialog') closeMaterialDialog();
    if (action === 'delete-material' && window.confirm('Remove this material from the shared catalog? Existing part assignments will become unassigned.')) callRuby('deleteMaterial', id);
    if (action === 'reset-material') resetMaterialForm();
    if (action === 'add-stock-size') addStockSizeRow(null);
    if (action === 'remove-stock-size') button.closest('.stock-size-row').remove();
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

  byId('material-form').elements.namedItem('stock_unit').addEventListener('change', (event) => {
    const nextUnit = event.currentTarget.value;
    const previousFactor = stockUnitInches[previousStockUnit];
    const nextFactor = stockUnitInches[nextUnit];
    if (previousFactor && nextFactor) {
      byId('stock-sizes-list').querySelectorAll('[data-stock-dimension]').forEach((input) => {
        const value = parseDimensionInput(input.value);
        if (value === null) return;

        const converted = value * previousFactor / nextFactor;
        input.value = String(Number(converted.toFixed(4)));
      });
    }
    previousStockUnit = nextUnit;
  });

  byId('part-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = formData(event.currentTarget);
    pendingPartSave = true;
    if (!callRuby('savePart', JSON.stringify(data))) {
      pendingPartSave = false;
    }
  });

  byId('material-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = formData(event.currentTarget);
    data.stock_sizes = Array.from(byId('stock-sizes-list').querySelectorAll('.stock-size-row')).map((row) => {
      const size = {};
      row.querySelectorAll('[data-stock-dimension]').forEach((input) => {
        size[input.dataset.stockDimension] = input.value.trim();
      });
      return size;
    }).filter((size) => Object.values(size).some((value) => value !== ''));
    const existing = ((state && state.materials) || []).find((material) => material.id === data.id);
    if (existing) {
      ['species', 'grade', 'supplier', 'sku'].forEach((key) => { data[key] = valueOrEmpty(existing[key]); });
      data.legacy_ids = existing.legacy_ids || [];
      data.purchase_unit = existing.type === data.type ? valueOrEmpty(existing.purchase_unit) : '';
    }
    pendingMaterialSave = true;
    if (!callRuby('saveMaterial', JSON.stringify(data))) {
      pendingMaterialSave = false;
    }
  });

  byId('project-form').addEventListener('input', () => {
    projectFormDirty = true;
  });

  byId('project-form').addEventListener('submit', (event) => {
    event.preventDefault();
    if (callRuby('saveProject', JSON.stringify(formData(event.currentTarget)))) {
      projectFormDirty = false;
    }
  });

  window.ShopDocs = {
    setTab,
    receiveState(nextState) {
      state = nextState;
      render();
      if (pendingPartEditEntityId) {
        const entityId = pendingPartEditEntityId;
        pendingPartEditEntityId = null;
        const rows = (state.focused_parts || []).concat(state.parts || []);
        const row = rows.find((part) =>
          part.entity_id === entityId || (Array.isArray(part.entity_ids) && part.entity_ids.includes(entityId))
        );
        if (row) {
          openPartDialog(row);
        } else {
          showMessage('Could not find that part row after adding its material. Click Analyze model and try again.', true);
        }
      }
      if (pendingMaterialSave) {
        editingMaterialId = null;
        closeMaterialDialog();
      }
      if (pendingPartSave) {
        closePartDialog();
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
    const dialog = !byId('material-dialog').hidden
      ? byId('material-dialog')
      : (!byId('part-dialog').hidden ? byId('part-dialog') : null);
    if (!dialog) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (dialog.id === 'material-dialog') closeMaterialDialog();
      else closePartDialog();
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