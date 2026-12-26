require 'sketchup.rb'
require 'json'
require_relative 'materials'
require_relative 'analyzer'
require_relative 'reports'

module SketchupShopDocs
  extend self

  EXTENSION_NAME = 'Shop Docs'.freeze unless const_defined?(:EXTENSION_NAME)
  DICTIONARY = 'SketchupShopDocs'.freeze unless const_defined?(:DICTIONARY)

  class DialogSelectionObserver < Sketchup::SelectionObserver
    def onSelectionAdded(selection, _entity)
      SketchupShopDocs.selection_changed(selection)
    end

    def onSelectionRemoved(selection, _entity)
      SketchupShopDocs.selection_changed(selection)
    end

    def onSelectionBulkChange(selection)
      SketchupShopDocs.selection_changed(selection)
    end

    def onSelectionCleared(selection)
      SketchupShopDocs.selection_changed(selection)
    end
  end

  def part_entity?(entity)
    entity.is_a?(Sketchup::Group) || entity.is_a?(Sketchup::ComponentInstance)
  end

  def attach_selection_observer
    selection = Sketchup.active_model.selection
    return if @observed_selection.equal?(selection)

    detach_selection_observer
    @selection_observer ||= DialogSelectionObserver.new
    @observed_selection = selection
    @observed_selection.add_observer(@selection_observer)
  end

  def detach_selection_observer
    @observed_selection.remove_observer(@selection_observer) if @observed_selection && @selection_observer
    @observed_selection = nil
  end

  def selection_changed(selection)
    return unless @dialog && @dialog.visible?

    attach_selection_observer
    return unless selection.equal?(@observed_selection)

    @focused_entities = selection.to_a.select { |entity| part_entity?(entity) && entity.valid? }
    send_initial_state
  end

  def analyze_current_selection
    attach_selection_observer
    @focused_entities = @observed_selection.to_a.select { |entity| part_entity?(entity) && entity.valid? }
    send_initial_state
  end

  def open_dialog(entities = [], focus_parts_tab = false)
    requested = Array(entities)
    requested = Sketchup.active_model.selection.to_a if requested.empty?
    @focused_entities = requested.select { |entity| part_entity?(entity) && entity.valid? }

    if @dialog && @dialog.visible?
      attach_selection_observer
      @dialog.bring_to_front
      send_initial_state
      @dialog.execute_script("window.ShopDocs && window.ShopDocs.setTab && window.ShopDocs.setTab('parts')") if focus_parts_tab
      return
    end

    @dialog = UI::HtmlDialog.new(
      dialog_title: EXTENSION_NAME,
      preferences_key: 'SketchupShopDocs.MainDialog',
      resizable: true,
      width: 1080,
      height: 760,
      min_width: 760,
      min_height: 560,
      style: UI::HtmlDialog::STYLE_DIALOG
    )
    @dialog.set_file(File.join(__dir__, 'ui', 'index.html'))
    @dialog.set_on_closed { detach_selection_observer }
    bind_callbacks
    attach_selection_observer
    @dialog.show
  end

  def send_initial_state
    return unless @dialog

    state = Analyzer.analyze(Sketchup.active_model, @focused_entities)
    @dialog.execute_script("window.ShopDocs && window.ShopDocs.receiveState(#{state.to_json})")
  rescue StandardError => error
    notify_error(error)
    send_material_catalog
  end

  def send_material_catalog
    return unless @dialog

    materials = Materials.all
    @dialog.execute_script("window.ShopDocs && window.ShopDocs.receiveMaterials(#{materials.to_json})")
  rescue StandardError => error
    notify_error(error)
  end

  def bind_callbacks
    @dialog.add_action_callback('ready') { send_initial_state }
    @dialog.add_action_callback('analyze') { analyze_current_selection }
    @dialog.add_action_callback('setCutBuffer') { |_context, value| set_cut_buffer(value) }
    @dialog.add_action_callback('focusEntity') { |_context, id| focus_entity(id) }
    @dialog.add_action_callback('savePart') { |_context, data| save_part(data) }
    @dialog.add_action_callback('ensureDetectedMaterial') { |_context, name| ensure_detected_material(name) }
    @dialog.add_action_callback('saveProject') { |_context, data| save_project(data) }
    @dialog.add_action_callback('saveMaterial') { |_context, data| save_material(data) }
    @dialog.add_action_callback('deleteMaterial') { |_context, id| delete_material(id) }
    @dialog.add_action_callback('importMaterials') { import_materials }
    @dialog.add_action_callback('exportMaterials') { export_materials }
    @dialog.add_action_callback('exportDocuments') { export_documents }
  end

  def focus_entity(id)
    entity = find_entity(id)
    raise ArgumentError, 'The selected model object is no longer available.' unless entity && part_entity?(entity)

    open_dialog([entity], true)
  rescue StandardError => error
    notify_error(error)
  end

  def save_part(json)
    data = JSON.parse(json.to_s)
    entity = find_entity(data['entity_id'])
    raise ArgumentError, 'Select a component or group before saving part data.' unless entity && part_entity?(entity)
    dimension_values = Analyzer.parse_part_dimensions(data)
    raw_entity_ids = data['entity_ids'].to_s
    entity_ids = raw_entity_ids.empty? ? [data['entity_id']] : JSON.parse(raw_entity_ids)
    raise ArgumentError, 'The part list is invalid; refresh it and try again.' unless entity_ids.is_a?(Array)

    entity_ids = (entity_ids.map(&:to_s) + [data['entity_id'].to_s]).reject(&:empty?).uniq
    dimension_entities = entity_ids.map do |id|
      target = find_entity(id)
      raise ArgumentError, 'One or more parts in this row are no longer available; refresh the parts list.' unless target && part_entity?(target)

      target
    end

    model = Sketchup.active_model
    operation_open = false
    model.start_operation('Update Shop Docs Part', true)
    operation_open = true
    %w[name material_id grain edge_treatment notes].each do |key|
      value = data[key].to_s.strip
      value.empty? ? entity.delete_attribute(DICTIONARY, key) : entity.set_attribute(DICTIONARY, key, value)
    end
    dimension_entities.each do |target|
      dimension_values.each do |key, value|
        value.nil? ? target.delete_attribute(DICTIONARY, key) : target.set_attribute(DICTIONARY, key, value)
      end
    end
    model.commit_operation
    operation_open = false
    send_initial_state
  rescue StandardError => error
    model.abort_operation if operation_open && model && model.valid?
    notify_error(error)
  end

  def ensure_detected_material(name)
    material_name = name.to_s.strip
    raise ArgumentError, 'A detected SketchUp material must have a name.' if material_name.empty?

    existing = Analyzer.catalog_material_for_name(material_name, Materials.all)
    Materials.upsert('name' => material_name, 'type' => 'other') unless existing
    send_initial_state
  rescue StandardError => error
    notify_error(error)
  end

  def save_project(json)
    data = JSON.parse(json.to_s)
    model = Sketchup.active_model
    operation_open = false
    model.start_operation('Update Shop Docs Project', true)
    operation_open = true
    model.set_attribute(DICTIONARY, 'project_title', data['title'].to_s.strip)
    model.set_attribute(DICTIONARY, 'project_notes', data['notes'].to_s)
    model.set_attribute(DICTIONARY, 'assembly_steps', data['assembly_steps'].to_s)
    model.commit_operation
    operation_open = false
    send_initial_state
  rescue StandardError => error
    model.abort_operation if operation_open && model && model.valid?
    notify_error(error)
  end

  def set_cut_buffer(value)
    text = value.to_s.strip
    length = Materials.parse_length(text)
    raise ArgumentError, 'Enter a valid cut buffer length of zero or greater.' if length.nil? || length < 0

    Analyzer.save_cut_buffer(text)
    send_initial_state
  rescue StandardError => error
    notify_error(error)
    send_initial_state
  end

  def save_material(json)
    Materials.upsert(JSON.parse(json.to_s))
    send_initial_state
  rescue StandardError => error
    notify_error(error)
  end

  def delete_material(id)
    Materials.remove(id)
    send_initial_state
  rescue StandardError => error
    notify_error(error)
  end

  def import_materials
    path = UI.openpanel('Import Materials Catalog', nil, 'JSON Files|*.json||')
    Materials.import_file(path) if path
    send_initial_state
  rescue StandardError => error
    notify_error(error)
  end

  def export_materials
    path = UI.savepanel('Export Materials Catalog', nil, 'materials.json')
    Materials.export_file(path) if path
  rescue StandardError => error
    notify_error(error)
  end

  def export_documents
    state = Analyzer.analyze(Sketchup.active_model, @focused_entities)
    targets = Reports.export_all(Sketchup.active_model, state)
    notify_success("Exported #{targets.length} files.") if targets
  rescue StandardError => error
    notify_error(error)
  end

  def find_entity(id)
    value = id.to_s
    return nil unless /\A\d+\z/ =~ value

    Sketchup.active_model.find_entity_by_persistent_id(value.to_i)
  end

  def notify_error(error)
    message = error.message.to_s
    if @dialog && @dialog.visible?
      @dialog.execute_script("window.ShopDocs && window.ShopDocs.showMessage(#{message.to_json}, true)")
    else
      UI.messagebox(message)
    end
  end

  def notify_success(message)
    @dialog.execute_script("window.ShopDocs && window.ShopDocs.showMessage(#{message.to_json}, false)") if @dialog && @dialog.visible?
  end

  def install_commands
    command = UI::Command.new(EXTENSION_NAME) { open_dialog }
    command.tooltip = 'Create cut lists and build books'
    command.status_bar_text = 'Analyze model parts and prepare shop documents'
    if Sketchup.platform == :platform_win
      icon_path = File.join(__dir__, 'ui', 'shop_docs.svg')
      command.small_icon = icon_path
      command.large_icon = icon_path
    end

    menu = UI.menu('Extensions')
    menu.add_item(command)

    toolbar = UI.toolbar(EXTENSION_NAME)
    toolbar.add_item(command)
    toolbar.restore

    UI.add_context_menu_handler do |context_menu|
      selection = Sketchup.active_model.selection.to_a.select { |entity| part_entity?(entity) }
      unless selection.empty?
        context_menu.add_item('Shop Docs: Edit selected object') do
          open_dialog(selection, true)
        end
      end
    end
  end

  unless file_loaded?(__FILE__)
    install_commands
    file_loaded(__FILE__)
  end
end