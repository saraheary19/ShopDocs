require 'base64'
require 'json'

module SketchupShopDocs
  module Analyzer
    extend self

    MAX_DEPTH = 64
    DEFAULT_CUT_BUFFER = '1/8"'.freeze
    BASE64_PREFIX = 'b64:'.freeze
    GEOMETRY_CORNER_TOLERANCE = 0.000001

    def analyze(model, focused_entities = [])
      parts = []
      warnings = []
      materials = Materials.all
      materials_by_name = {}
      material_index = {}
      materials.each do |material|
        materials_by_name[material_name_key(material['name'])] = material
        material['stock_sizes_text'] = Array(material['stock_sizes']).map { |size| format_stock_size(size) }
        material_index[material['id']] = material
        Array(material['legacy_ids']).each { |legacy_id| material_index[legacy_id] = material }
      end
      cut_buffer_text, cut_buffer_repaired = read_cut_buffer
      cut_buffer = Materials.parse_length(cut_buffer_text)
      raise ArgumentError, 'The saved cut buffer is invalid. Choose a valid cut buffer in the Cut List.' if cut_buffer.nil? || cut_buffer < 0

      walk(model.entities, Geom::Transformation.new, 0, parts, warnings)
      warnings << "The saved cut buffer was invalid and has been reset to #{cut_buffer_text}." if cut_buffer_repaired
      global_warnings = warnings.dup
      parts.each do |part|
        assigned_material = material_index[part['material_id']]
        detected_material = assigned_material || materials_by_name[material_name_key(part['sketchup_material_name'])] ||
          catalog_material_for_name(part['sketchup_material_name'], materials)
        if detected_material
          part['material_id'] = detected_material['id']
        end
      end
      grouped_parts = enrich_grouped_parts(group_parts(parts), material_index)
      warnings.concat(warnings_for_parts(grouped_parts, material_index, cut_buffer))

      analyzed_parts = parts.each_with_object({}) { |part, index| index[part['entity_id']] = part }
      focused = Array(focused_entities).select { |entity| supported_entity?(entity) && entity.valid? }.map do |entity|
        description = describe_entity(entity)
        analyzed_part = analyzed_parts[description['entity_id']]
        if analyzed_part
          %w[
            material_id sketchup_material_name material_issue
            length width thickness length_text width_text thickness_text
            inferred_length_text inferred_width_text inferred_thickness_text
            explicit_length_text explicit_width_text explicit_thickness_text
            inferred inferred_length inferred_width inferred_thickness
            geometry_dimensions_reliable
          ].each do |key|
            description[key] = analyzed_part[key]
          end
        end
        description
      end
      focused.each do |part|
        material = material_index[part['material_id']] || materials_by_name[material_name_key(part['sketchup_material_name'])] ||
          catalog_material_for_name(part['sketchup_material_name'], materials)
        if material
          part['material_id'] = material['id']
        end
      end

      focused_ids = focused.map { |part| part['entity_id'] }
      focused_parts = if focused_ids.empty?
        nil
      else
        filtered = filter_parts_for_selection(parts, focused_ids)
        enrich_grouped_parts(group_parts(filtered), material_index)
      end
      focused_buy_list = focused_parts && build_buy_list(focused_parts, material_index, cut_buffer, materials)
      focused_warnings = if focused_parts
        (global_warnings + warnings_for_parts(focused_parts, material_index, cut_buffer)).uniq
      end

      {
        'version' => defined?(VERSION) ? VERSION : '',
        'project' => project_data(model),
        'parts' => grouped_parts,
        'focused_parts' => focused_parts,
        'materials' => materials,
        'buy_list' => build_buy_list(grouped_parts, material_index, cut_buffer, materials),
        'focused_buy_list' => focused_buy_list,
        'warnings' => warnings.uniq,
        'focused_warnings' => focused_warnings,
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
        supported_entity?(child) && child.valid?
      end
    end

    def walk(entities, parent_transformation, depth, parts, warnings, hierarchy_path = [], order_path = [], inherited_material = nil, ancestor_ids = [])
      if depth > MAX_DEPTH
        warnings << 'Model nesting exceeds the analysis depth limit.'
        return
      end

      sibling_index = 0
      entities.each do |entity|
        next unless supported_entity?(entity) && entity.valid?

        transformation = parent_transformation * entity.transformation
        entity_order = order_path + [sibling_index]
        sibling_index += 1
        entity_name = name_for(entity)
        entity_id = entity.persistent_id.to_s
        parts << describe_entity(entity, transformation, inherited_material).merge(
          'hierarchy_path' => hierarchy_path,
          'hierarchy_order' => entity_order,
          'ancestor_ids' => ancestor_ids
        ) if leaf_entity?(entity)
        walk(
          entity.definition.entities,
          transformation,
          depth + 1,
          parts,
          warnings,
          hierarchy_path + [entity_name],
          entity_order,
          entity.material || inherited_material,
          ancestor_ids + [entity_id]
        )
      end
    end

    def filter_parts_for_selection(parts, focused_ids)
      ids = Array(focused_ids).map(&:to_s).reject(&:empty?)
      return [] if ids.empty?

      parts.select do |part|
        ids.include?(part['entity_id'].to_s) || (Array(part['ancestor_ids']) & ids).any?
      end
    end

    def enrich_grouped_parts(grouped_parts, material_index)
      grouped_parts.each do |part|
        material = material_index[part['material_id']]
        part['material_name'] = material ? material['name'] : part['sketchup_material_name'].to_s
        part['material_name'] = 'Mixed SketchUp materials' if part['material_name'].empty? && part['material_issue']
        part['material_name'] = 'Unassigned' if part['material_name'].empty?
        part['length_text'] = format_length(part['length'])
        part['width_text'] = format_length(part['width'])
        part['thickness_text'] = format_length(part['thickness'])
        part['notes_summary'] = manufacturing_notes(part)
      end
    end

    def name_for(entity)
      name = entity.get_attribute(DICTIONARY, 'name').to_s.strip
      name = entity.name.to_s.strip if name.empty?
      name = entity.definition.name.to_s.strip if name.empty?
      name.empty? ? "Part #{entity.persistent_id}" : name
    end

    def parse_part_dimensions(values)
      %w[length width thickness].each_with_object({}) do |key, dimensions|
        raw = values[key].to_s.strip
        if raw.empty?
          dimensions[key] = nil
          next
        end

        dimension = Materials.parse_length(raw)
        unless dimension && dimension.positive?
          raise ArgumentError, "#{key.capitalize} must be a valid positive dimension."
        end
        dimensions[key] = dimension
      end
    end

    def warnings_for_parts(parts, material_index, cut_buffer)
      parts.each_with_object([]) do |part, warnings|
        material = material_index[part['material_id']]
        material_warning = nil
        other_warnings = []
        if part['material_issue'] && !material
          material_warning = "#{part['material_issue']}."
        elsif part['sketchup_material_name'].to_s != '' && !material
          material_warning = "SketchUp material '#{part['sketchup_material_name']}' is not in the Shop Docs catalog; add a matching catalog entry for purchase estimates."
        elsif !material
          material_warning = 'Material is not assigned.'
        elsif material['type'] != 'hardware' && stock_size_for_part(part, material, cut_buffer).nil?
          other_warnings << "No configured stock size for '#{material['name']}' fits its dimensions; update the catalog stock sizes for purchase estimates."
        end

        part['material_warning'] = material_warning
        part['other_warnings'] = other_warnings
        warnings << "#{part['name']}: #{material_warning}" if material_warning
        warnings.concat(other_warnings.map { |warning| "#{part['name']}: #{warning}" })
        warnings << "#{part['name']}: one or more dimensions are inferred from geometry." unless part['inferred'] == false
      end
    end

    def describe_entity(entity, transformation = entity.transformation, inherited_material = nil)
      definition = entity.definition
      attrs = lambda { |key| entity.get_attribute(DICTIONARY, key) }
      sketchup_material_name, material_issue = model_material(entity, inherited_material)
      bounds = definition.bounds
      vertices = definition.entities.grep(Sketchup::Edge).flat_map(&:vertices).map(&:position)
      geometry_reliable = reliable_geometry_bounds?(bounds, vertices)
      inferred_dimensions = if bounds.empty?
        [0.0, 0.0, 0.0]
      else
        [bounds.width, bounds.height, bounds.depth].map(&:to_f).zip(
          [transformation.xaxis.length, transformation.yaxis.length, transformation.zaxis.length]
        ).map { |dimension, scale| dimension * scale }.sort.reverse
      end

      dimension_keys = %w[length width thickness]
      explicit_dimensions = dimension_keys.map { |key| Materials.parse_length(attrs.call(key)) }
      dimension_is_inferred = explicit_dimensions.map { |dimension| dimension.nil? && !geometry_reliable }
      dimensions = explicit_dimensions.each_with_index.map do |explicit, index|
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
        'inferred_length' => dimension_is_inferred[0],
        'inferred_width' => dimension_is_inferred[1],
        'inferred_thickness' => dimension_is_inferred[2],
        'geometry_dimensions_reliable' => geometry_reliable,
        'grain' => attrs.call('grain').to_s,
        'edge_treatment' => attrs.call('edge_treatment').to_s,
        'notes' => attrs.call('notes').to_s,
        'inferred' => dimension_is_inferred.any?,
        'explicit_length_text' => explicit_dimensions[0] ? format_length(explicit_dimensions[0]) : '',
        'explicit_width_text' => explicit_dimensions[1] ? format_length(explicit_dimensions[1]) : '',
        'explicit_thickness_text' => explicit_dimensions[2] ? format_length(explicit_dimensions[2]) : '',
        'inferred_length_text' => format_length(inferred_dimensions[0]),
        'inferred_width_text' => format_length(inferred_dimensions[1]),
        'inferred_thickness_text' => format_length(inferred_dimensions[2]),
        'length_text' => format_length(dimensions[0]),
        'width_text' => format_length(dimensions[1]),
        'thickness_text' => format_length(dimensions[2]),
        'quantity' => 1
      }
    end

    def reliable_geometry_bounds?(bounds, vertices)
      return false if bounds.empty? || [bounds.width, bounds.height, bounds.depth].any? { |dimension| dimension.to_f <= 0.0 }

      corners = 8.times.map { |index| bounds.corner(index) }
      corners.all? do |corner|
        vertices.any? do |vertex|
          (vertex.x - corner.x).abs <= GEOMETRY_CORNER_TOLERANCE &&
            (vertex.y - corner.y).abs <= GEOMETRY_CORNER_TOLERANCE &&
            (vertex.z - corner.z).abs <= GEOMETRY_CORNER_TOLERANCE
        end
      end
    end

    def manufacturing_notes(part)
      items = []
      part_number = part['part_number'].to_s.strip
      grain = part['grain'].to_s.strip
      edge = part['edge_treatment'].to_s.strip
      notes = part['notes'].to_s.strip
      items << "Part #{part_number}" unless part_number.empty?
      items << "Grain: #{grain}" unless grain.empty?
      items << "Edge: #{edge}" unless edge.empty?
      items << notes unless notes.empty?
      items.join(' · ')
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
          grouped[key]['geometry_dimensions_reliable'] &&= part['geometry_dimensions_reliable']
          %w[inferred_length inferred_width inferred_thickness].each do |dimension|
            grouped[key][dimension] ||= part[dimension]
          end
        else
          grouped[key] = part.merge('entity_ids' => [part['entity_id']])
        end
      end
      grouped.values.sort_by { |part| part['hierarchy_order'] }.each do |part|
        path = part.delete('hierarchy_path')
        part.delete('hierarchy_order')
        part.delete('ancestor_ids')
        part['hierarchy_text'] = path.empty? ? 'Model root' : path.join(' / ')
      end
    end

    def read_cut_buffer
      raw = Sketchup.read_default(EXTENSION_NAME, 'cut_buffer', DEFAULT_CUT_BUFFER)
      value, repaired = normalize_cut_buffer(raw)
      encoded = encode_cut_buffer(value)
      save_cut_buffer(value) if repaired || raw.to_s.strip != encoded
      [value, repaired]
    end

    def encode_cut_buffer(value)
      "#{BASE64_PREFIX}#{Base64.strict_encode64(value.to_s)}"
    end

    def save_cut_buffer(value)
      Sketchup.write_default(EXTENSION_NAME, 'cut_buffer', encode_cut_buffer(value))
    end

    def normalize_cut_buffer(raw)
      raw = raw.to_s.strip
      value = raw
      8.times do
        break if value.empty?
        if value.start_with?(BASE64_PREFIX)
          begin
            value = Base64.strict_decode64(value.delete_prefix(BASE64_PREFIX)).strip
            next
          rescue ArgumentError
            return [DEFAULT_CUT_BUFFER, true]
          end
        end
        return [DEFAULT_CUT_BUFFER, false] if value == '1/16"'

        parsed = Materials.parse_length(value)
        return [value, false] if parsed && parsed >= 0

        begin
          decoded = JSON.parse(value)
        rescue JSON::ParserError
          decoded = nil
        end
        if decoded.is_a?(String)
          value = decoded.strip
          next
        end
        if value.length >= 2 && value.start_with?('"') && value.end_with?('"')
          value = value[1...-1].strip.gsub('\\"', '"')
          next
        end
        if value.include?('\\"')
          value = value.gsub('\\"', '"').strip
          next
        end
        if value.end_with?('""')
          value = value[0...-1].strip
          next
        end

        break
      end
      [DEFAULT_CUT_BUFFER, true]
    end

    def catalog_material_for_name(name, materials)
      key = material_name_key(name)
      return nil if key.empty?

      exact_matches = materials.select { |material| material_name_key(material['name']) == key }
      return exact_matches.first if exact_matches.length == 1
      return nil unless exact_matches.empty?

      candidates = materials.select do |material|
        material_name_key(material['species']) == key ||
          material_name_key(material['name']).start_with?("#{key} ")
      end
      candidates.length == 1 ? candidates.first : nil
    end

    def stock_size_for_part(part, material, cut_buffer)
      sizes = Array(material['stock_sizes'])
      candidates = sizes.select { |size| stock_size_fits_part?(part, material, size, cut_buffer) }
      candidates.min_by do |size|
        if material['type'] == 'sheet'
          [size['thickness'].to_f, size['length'].to_f * size['width'].to_f]
        else
          [size['width'].to_f, size['length'].to_f, size['thickness'].to_f]
        end
      end
    end

    def stock_size_fits_part?(part, material, stock_size, cut_buffer)
      stock_length = stock_size['length'].to_f
      stock_width = stock_size['width'].to_f
      length = part['length'].to_f
      width = part['width'].to_f
      thickness = part['thickness'].to_f
      return false unless stock_length > 0 && length > 0

      if material['type'] == 'sheet'
        return false unless stock_width > 0 && width > 0

        stock_thickness = stock_size['thickness'].to_f
        return false if stock_thickness > 0 && thickness > stock_thickness

        !estimate_sheet_count([[length, width, 0.0, 1]], stock_length, stock_width, cut_buffer).nil?
      else
        return true if stock_width <= 0

        face_width = board_face_width(width, thickness, stock_size)
        return false unless face_width && length <= stock_length && face_width <= stock_width

        !estimate_sheet_count([[length, face_width, 0.0, 1]], stock_length, stock_width, cut_buffer).nil?
      end
    end

    def board_face_width(width, thickness, stock_size)
      stock_width = stock_size['width'].to_f
      stock_thickness = stock_size['thickness'].to_f
      if width <= stock_width && (stock_thickness <= 0 || thickness <= stock_thickness)
        width
      elsif stock_thickness > 0 && thickness <= stock_width && width <= stock_thickness
        thickness
      end
    end

    def format_stock_size(stock_size)
      return '' unless stock_size

      %w[length width thickness].map { |dimension| format_length(stock_size[dimension]) }.reject(&:empty?).join(' x ')
    end

    def build_buy_list(parts, material_index, cut_buffer, catalog_materials = [])
      totals = {}
      parts.each do |part|
        material = material_index[part['material_id']]
        model_material_name = part['sketchup_material_name'].to_s
        material ||= catalog_material_for_name(model_material_name, catalog_materials) unless part['material_issue']
        stock_size = material && material['type'] != 'hardware' ? stock_size_for_part(part, material, cut_buffer) : nil
        stock_size_index = material && stock_size ? material['stock_sizes'].index(stock_size) : nil
        missing_material_key = if part['material_issue']
          'mixed'
        else
          model_material_name.empty? ? 'unassigned' : "sketchup:#{model_material_name.downcase}"
        end
        key = material ? [material['id'], stock_size_index] : [missing_material_key, nil]
        row = totals[key] ||= {
          'material_id' => material ? material['id'] : missing_material_key,
          'material_name' => if material
            material['name']
          elsif part['material_issue']
            'Mixed SketchUp materials'
          else
            model_material_name.empty? ? 'Unassigned material' : model_material_name
          end,
          'type' => material ? material['type'] : 'unknown',
          'purchase_unit' => material && !material['purchase_unit'].empty? ? material['purchase_unit'] : 'unit',
          'stock_size' => stock_size,
          'stock_size_text' => format_stock_size(stock_size),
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

      totals.each_value do |row|
        material = material_index[row['material_id']]
        unless material
          row['required_length_text'] = format_length(row['required_length'])
          row['estimate_note'] = if row['material_name'] == 'Unassigned material'
            'Assign a catalog material before estimating purchase quantity.'
          elsif row['material_id'] == 'mixed'
            'Choose one catalog material before estimating purchase quantity.'
          else
            'Add a matching Shop Docs catalog material before estimating purchase quantity.'
          end
          row.delete('part_dimensions')
          next
        end

        if material['type'] == 'hardware'
          row['estimate_note'] = 'Hardware quantities must be entered per part or assembly; they are not inferred.'
          row['required_length_text'] = format_length(row['required_length'])
          row.delete('part_dimensions')
          row.delete('stock_size')
          next
        end

        unless row['stock_size']
          row['estimate_note'] = if Array(material['stock_sizes']).empty?
            'Add stock sizes to this material before estimating purchase quantity.'
          else
            "No configured stock size for '#{row['material_name']}' fits these parts; update its catalog stock sizes."
          end
          row['required_length_text'] = format_length(row['required_length'])
          row.delete('part_dimensions')
          next
        end

        if material['type'] == 'sheet'
          stock_size = row['stock_size']
          stock_thickness = stock_size['thickness'].to_f
          fits_thickness = stock_thickness <= 0 || row['part_dimensions'].all? do |_length, _width, thickness, _quantity|
            thickness <= stock_thickness
          end
          if !fits_thickness
            row['estimate_note'] = 'At least one part is thicker than the configured sheet stock.'
          elsif stock_size['length'].to_f > 0 && stock_size['width'].to_f > 0
            packed_sheets = estimate_sheet_count(
              row['part_dimensions'],
              stock_size['length'].to_f,
              stock_size['width'].to_f,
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
        elsif row['stock_size']['length'].to_f > 0
          stock_size = row['stock_size']
          stock_width = stock_size['width'].to_f
          if stock_width > 0
            board_parts = []
            fits_cross_section = true
            row['part_dimensions'].each do |length, width, thickness, quantity|
              face_width = board_face_width(width, thickness, stock_size)
              unless face_width
                fits_cross_section = false
                break
              end
              board_parts << [length, face_width, 0.0, quantity]
            end

            if fits_cross_section
              packed_boards = estimate_sheet_count(
                board_parts,
                stock_size['length'].to_f,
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
              stock_size['length'].to_f,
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
          row['estimate_note'] = 'Add a valid stock length to estimate purchase quantity.'
        end
        row['required_length_text'] = format_length(row['required_length'])
        row.delete('part_dimensions')
        row.delete('stock_size')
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