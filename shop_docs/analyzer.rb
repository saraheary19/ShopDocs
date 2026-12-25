require 'json'

module SketchupShopDocs
  module Analyzer
    extend self

    MAX_DEPTH = 64
    DEFAULT_CUT_BUFFER = '1/8"'.freeze

    def analyze(model, focused_entities = [])
      parts = []
      warnings = []
      materials = Materials.all
      materials_by_name = {}
      materials.each do |material|
        materials_by_name[material_name_key(material['name'])] = material
        material['stock_length_text'] = format_length(material['stock_length'])
        material['stock_width_text'] = format_length(material['stock_width'])
        material['stock_thickness_text'] = format_length(material['stock_thickness'])
      end
      material_index = materials.each_with_object({}) { |material, index| index[material['id']] = material }
      cut_buffer = Materials.parse_length(cut_buffer_text)
      raise ArgumentError, 'The saved cut buffer is invalid. Choose a valid cut buffer in the Cut List.' if cut_buffer.nil? || cut_buffer < 0

      walk(model.entities, Geom::Transformation.new, 0, parts, warnings)
      parts.each do |part|
        unless material_index[part['material_id']]
          detected_material = materials_by_name[material_name_key(part['sketchup_material_name'])]
          part['material_id'] = detected_material['id'] if detected_material
        end
      end
      grouped_parts = group_parts(parts)

      grouped_parts.each do |part|
        material = material_index[part['material_id']]
        part['material_name'] = material ? material['name'] : part['sketchup_material_name'].to_s
        part['material_name'] = 'Mixed SketchUp materials' if part['material_name'].empty? && part['material_issue']
        part['material_name'] = 'Unassigned' if part['material_name'].empty?
        part['length_text'] = format_length(part['length'])
        part['width_text'] = format_length(part['width'])
        part['thickness_text'] = format_length(part['thickness'])
        if part['material_issue']
          warnings << "#{part['name']}: #{part['material_issue']}."
        elsif part['sketchup_material_name'].to_s != '' && !material
          warnings << "#{part['name']}: SketchUp material '#{part['sketchup_material_name']}' is not in the Shop Docs catalog; add a matching catalog entry for purchase estimates."
        elsif !material
          warnings << "#{part['name']}: material is not assigned."
        end
        warnings << "#{part['name']}: one or more dimensions are inferred from geometry." unless part['inferred'] == false
      end

      analyzed_parts = parts.each_with_object({}) { |part, index| index[part['entity_id']] = part }
      focused = Array(focused_entities).select { |entity| supported_entity?(entity) && entity.valid? }.map do |entity|
        description = describe_entity(entity)
        analyzed_part = analyzed_parts[description['entity_id']]
        if analyzed_part
          description['sketchup_material_name'] = analyzed_part['sketchup_material_name']
          description['material_issue'] = analyzed_part['material_issue']
        end
        description
      end
      focused.each do |part|
        detected_material = materials_by_name[material_name_key(part['sketchup_material_name'])]
        part['material_id'] = detected_material['id'] if !material_index[part['material_id']] && detected_material
      end

      {
        'project' => project_data(model),
        'parts' => grouped_parts,
        'materials' => materials,
        'buy_list' => build_buy_list(grouped_parts, material_index, cut_buffer),
        'warnings' => warnings.uniq,
        'focused' => focused,
        'units' => model.options['UnitsOptions']['LengthUnit'].to_s,
        'cut_buffer' => cut_buffer_text
      }
    end

    def supported_entity?(entity)
      entity.is_a?(Sketchup::Group) || entity.is_a?(Sketchup::ComponentInstance)
    end

    def material_name_key(name)
      name.to_s.strip.downcase
    end

    def leaf_entity?(entity)
      !entity.definition.entities.any? do |child|
        supported_entity?(child) && !child.deleted?
      end
    end

    def walk(entities, parent_transformation, depth, parts, warnings, hierarchy_path = [], order_path = [], inherited_material = nil)
      if depth > MAX_DEPTH
        warnings << 'Model nesting exceeds the analysis depth limit.'
        return
      end

      sibling_index = 0
      entities.each do |entity|
        next unless supported_entity?(entity)
        next if entity.deleted?

        transformation = parent_transformation * entity.transformation
        entity_order = order_path + [sibling_index]
        sibling_index += 1
        entity_name = name_for(entity)
        parts << describe_entity(entity, transformation, inherited_material).merge(
          'hierarchy_path' => hierarchy_path,
          'hierarchy_order' => entity_order
        ) if leaf_entity?(entity)
        walk(
          entity.definition.entities,
          transformation,
          depth + 1,
          parts,
          warnings,
          hierarchy_path + [entity_name],
          entity_order,
          entity.material || inherited_material
        )
      end
    end

    def name_for(entity)
      name = entity.get_attribute(DICTIONARY, 'name').to_s.strip
      name = entity.name.to_s.strip if name.empty?
      name = entity.definition.name.to_s.strip if name.empty?
      name.empty? ? "Part #{entity.persistent_id}" : name
    end

    def describe_entity(entity, transformation = entity.transformation, inherited_material = nil)
      definition = entity.definition
      attrs = lambda { |key| entity.get_attribute(DICTIONARY, key) }
      sketchup_material_name, material_issue = model_material(entity, inherited_material)
      bounds = definition.bounds
      inferred_dimensions = [bounds.width, bounds.height, bounds.depth].map(&:to_f).zip(
        [transformation.xaxis.length, transformation.yaxis.length, transformation.zaxis.length]
      ).map { |dimension, scale| dimension * scale }.sort.reverse

      dimensions = %w[length width thickness].each_with_index.map do |key, index|
        explicit = Materials.parse_length(attrs.call(key))
        explicit || inferred_dimensions[index]
      end

      {
        'entity_id' => entity.persistent_id.to_s,
        'name' => name_for(entity),
        'is_part' => leaf_entity?(entity),
        'part_number' => attrs.call('part_number').to_s,
        'material_id' => attrs.call('material_id').to_s,
        'sketchup_material_name' => sketchup_material_name,
        'material_issue' => material_issue,
        'length' => dimensions[0],
        'width' => dimensions[1],
        'thickness' => dimensions[2],
        'grain' => attrs.call('grain').to_s,
        'edge_treatment' => attrs.call('edge_treatment').to_s,
        'notes' => attrs.call('notes').to_s,
        'inferred' => %w[length width thickness].any? { |key| attrs.call(key).to_s.strip.empty? },
        'length_text' => format_length(dimensions[0]),
        'width_text' => format_length(dimensions[1]),
        'thickness_text' => format_length(dimensions[2]),
        'quantity' => 1
      }
    end

    def model_material(entity, inherited_material = nil)
      instance_material = entity.material
      return [instance_material.name, nil] if instance_material

      faces = entity.definition.entities.grep(Sketchup::Face)
      front_materials = faces.map(&:material).compact.uniq { |material| material.name }
      return [nil, 'multiple SketchUp materials are applied to this part'] if front_materials.length > 1
      return [front_materials.first.name, nil] if front_materials.length == 1

      back_materials = faces.map(&:back_material).compact.uniq { |material| material.name }
      return [nil, 'multiple SketchUp materials are applied to this part'] if back_materials.length > 1
      return [back_materials.first.name, nil] if back_materials.length == 1

      [inherited_material && inherited_material.name, nil]
    end

    def group_parts(parts)
      grouped = {}
      parts.each do |part|
        key = [part['hierarchy_path']] + %w[name part_number material_id sketchup_material_name material_issue length width thickness grain edge_treatment notes].map do |field|
          part[field].to_s
        end
        key = JSON.generate(key)

        if grouped.key?(key)
          grouped[key]['quantity'] += 1
          grouped[key]['entity_ids'] << part['entity_id']
          grouped[key]['inferred'] ||= part['inferred']
        else
          grouped[key] = part.merge('entity_ids' => [part['entity_id']])
        end
      end
      grouped.values.sort_by { |part| part['hierarchy_order'] }.each do |part|
        path = part.delete('hierarchy_path')
        part.delete('hierarchy_order')
        part['hierarchy_text'] = path.empty? ? 'Model root' : path.join(' / ')
      end
    end

    def cut_buffer_text
      value = Sketchup.read_default(EXTENSION_NAME, 'cut_buffer', DEFAULT_CUT_BUFFER).to_s.strip
      2.times do
        begin
          decoded = JSON.parse(value)
        rescue JSON::ParserError
          value = value[1...-1].strip if value.start_with?('"') && value.end_with?('"')
          break
        end
        break unless decoded.is_a?(String)

        value = decoded.strip
      end
      if value.strip == '1/16"'
        value = DEFAULT_CUT_BUFFER
        Sketchup.write_default(EXTENSION_NAME, 'cut_buffer', value)
      end
      value
    end

    def build_buy_list(parts, material_index, cut_buffer)
      totals = {}
      parts.each do |part|
        material = material_index[part['material_id']]
        model_material_name = part['sketchup_material_name'].to_s
        key = if material
          material['id']
        elsif part['material_issue']
          'mixed'
        else
          model_material_name.empty? ? 'unassigned' : "sketchup:#{model_material_name.downcase}"
        end
        row = totals[key] ||= {
          'material_id' => key,
          'material_name' => if material
            material['name']
          elsif part['material_issue']
            'Mixed SketchUp materials'
          else
            model_material_name.empty? ? 'Unassigned material' : model_material_name
          end,
          'type' => material ? material['type'] : 'unknown',
          'purchase_unit' => material && !material['purchase_unit'].empty? ? material['purchase_unit'] : 'unit',
          'required_length' => 0.0,
          'required_area' => 0.0,
          'required_count' => 0,
          'part_dimensions' => [],
          'suggested_quantity' => nil,
          'estimate_note' => nil
        }
        quantity = part['quantity'].to_i
        row['required_length'] += part['length'].to_f * quantity
        row['required_area'] += part['length'].to_f * part['width'].to_f * quantity
        row['required_count'] += quantity
        row['part_dimensions'] << [
          part['length'].to_f,
          part['width'].to_f,
          part['thickness'].to_f,
          quantity
        ]
      end

      totals.each do |key, row|
        material = material_index[key]
        unless material
          row['required_length_text'] = format_length(row['required_length'])
          row['estimate_note'] = if row['material_name'] == 'Unassigned material'
            'Assign a catalog material before estimating purchase quantity.'
          elsif key == 'mixed'
            'Choose one catalog material before estimating purchase quantity.'
          else
            'Add a matching Shop Docs catalog material before estimating purchase quantity.'
          end
          row.delete('part_dimensions')
          next
        end

        if material['type'] == 'sheet'
          stock_thickness = material['stock_thickness'].to_f
          fits_thickness = stock_thickness <= 0 || row['part_dimensions'].all? do |_length, _width, thickness, _quantity|
            thickness <= stock_thickness
          end
          if !fits_thickness
            row['estimate_note'] = 'At least one part is thicker than the configured sheet stock.'
          elsif material['stock_length'].to_f > 0 && material['stock_width'].to_f > 0
            packed_sheets = estimate_sheet_count(
              row['part_dimensions'],
              material['stock_length'].to_f,
              material['stock_width'].to_f,
              cut_buffer
            )
            if packed_sheets
              row['suggested_quantity'] = packed_sheets
              row['estimate_note'] = "Stock-dimension layout estimate with #{format_length(cut_buffer)} cut buffer; area and waste allowance do not change the fit count. Nesting is heuristic, not optimized."
            else
              row['estimate_note'] = 'At least one part does not fit the configured sheet dimensions.'
            end
          else
            row['estimate_note'] = 'Add standard sheet length and width to estimate purchase quantity.'
          end
        elsif material['type'] == 'hardware'
          row['estimate_note'] = 'Hardware quantities must be entered per part or assembly; they are not inferred.'
        elsif material['stock_length'].to_f > 0
          stock_width = material['stock_width'].to_f
          stock_thickness = material['stock_thickness'].to_f
          if stock_width > 0
            board_parts = []
            fits_cross_section = true
            row['part_dimensions'].each do |length, width, thickness, quantity|
              face_width = if width <= stock_width && (stock_thickness <= 0 || thickness <= stock_thickness)
                width
              elsif stock_thickness > 0 && thickness <= stock_width && width <= stock_thickness
                thickness
              else
                fits_cross_section = false
                break
              end
              board_parts << [length, face_width, 0.0, quantity]
            end

            if fits_cross_section
              packed_boards = estimate_sheet_count(
                board_parts,
                material['stock_length'].to_f,
                stock_width,
                cut_buffer
              )
              if packed_boards
                row['suggested_quantity'] = packed_boards
                row['estimate_note'] = "Stock-dimension board-layout estimate with #{format_length(cut_buffer)} cut buffer; area and waste allowance do not change the fit count. Yield is heuristic, not optimized."
              else
                row['estimate_note'] = 'At least one part does not fit the configured board dimensions.'
              end
            else
              row['estimate_note'] = 'At least one part exceeds the configured board cross-section.'
            end
          else
            packed_boards = estimate_board_count(
              row['part_dimensions'],
              material['stock_length'].to_f,
              cut_buffer
            )
            if packed_boards
              row['suggested_quantity'] = packed_boards
              row['estimate_note'] = "Stock-length estimate with #{format_length(cut_buffer)} cut buffer; waste allowance is not applied. Add stock width for cross-section fit estimation."
            else
              row['estimate_note'] = 'At least one part is longer than the configured stock length.'
            end
          end
        else
          row['estimate_note'] = 'Add standard stock dimensions to estimate purchase quantity.'
        end
        row['required_length_text'] = format_length(row['required_length'])
        row.delete('part_dimensions')
      end
      totals.values
    end

    def estimate_board_count(part_dimensions, stock_length, cut_buffer)
      capacity = stock_length + cut_buffer
      remaining_lengths = []
      lengths = part_dimensions.flat_map do |length, _width, _thickness, quantity|
        Array.new(quantity.to_i, length.to_f + cut_buffer)
      end
      lengths.sort.reverse.each do |part_length|
        return nil if part_length > capacity

        board_index = remaining_lengths.index { |remaining| remaining >= part_length }
        if board_index
          remaining_lengths[board_index] -= part_length
        else
          remaining_lengths << capacity - part_length
        end
      end
      remaining_lengths.length
    end

    def estimate_sheet_count(part_dimensions, stock_length, stock_width, cut_buffer)
      bin_length = stock_length + cut_buffer
      bin_width = stock_width + cut_buffer
      rectangles = part_dimensions.flat_map do |length, width, _thickness, quantity|
        Array.new(quantity.to_i) { [length.to_f, width.to_f] }
      end
      too_large = rectangles.any? do |length, width|
        !((length <= stock_length && width <= stock_width) ||
          (width <= stock_length && length <= stock_width))
      end
      return nil if too_large

      sheets = []
      rectangles.sort_by { |length, width| [-[length, width].max, -(length * width)] }.each do |length, width|
        orientations = [
          [length + cut_buffer, width + cut_buffer],
          [width + cut_buffer, length + cut_buffer]
        ]
        placement = nil

        sheets.each do |sheet|
          sheet['rows'].each do |row|
            candidates = orientations.select do |along_length, along_width|
              along_length <= row['length'] && along_width <= row['remaining_width']
            end
            next if candidates.empty?

            orientation = candidates.min_by { |_along_length, along_width| row['remaining_width'] - along_width }
            placement = [sheet, row, orientation]
            break
          end
          break if placement

          candidates = orientations.select do |along_length, along_width|
            along_length <= bin_length - sheet['used_length'] && along_width <= bin_width
          end
          unless candidates.empty?
            orientation = candidates.min_by do |along_length, along_width|
              (bin_length - sheet['used_length'] - along_length) + (bin_width - along_width)
            end
            placement = [sheet, nil, orientation]
            break
          end
        end

        if placement
          sheet, row, orientation = placement
          along_length, along_width = orientation
          if row
            row['remaining_width'] -= along_width
          else
            sheet['rows'] << { 'length' => along_length, 'remaining_width' => bin_width - along_width }
            sheet['used_length'] += along_length
          end
        else
          orientation = orientations.find do |along_length, along_width|
            along_length <= bin_length && along_width <= bin_width
          end
          return nil unless orientation

          along_length, along_width = orientation
          sheets << {
            'used_length' => along_length,
            'rows' => [{ 'length' => along_length, 'remaining_width' => bin_width - along_width }]
          }
        end
      end
      sheets.length
    end

    def project_data(model)
      {
        'title' => model.get_attribute(DICTIONARY, 'project_title', model.title.to_s),
        'notes' => model.get_attribute(DICTIONARY, 'project_notes', '').to_s,
        'assembly_steps' => model.get_attribute(DICTIONARY, 'assembly_steps', '').to_s,
        'scenes' => model.pages.map(&:name)
      }
    end

    def format_length(value)
      value ? Sketchup.format_length(value.to_f) : ''
    end
  end
end