require 'json'

module SketchupShopDocs
  module Materials
    extend self

    PREFERENCE_KEY = 'materials_json'.freeze
    DEFAULTS_SEEDED_KEY = 'default_materials_seeded'.freeze
    DEFAULT_LUMBER_SEEDED_KEY = 'default_lumber_materials_seeded'.freeze
    DEFAULT_CATALOG_REPAIRED_KEY = 'default_material_catalog_repaired'.freeze
    TYPES = %w[lumber sheet solid hardware other].freeze
    DEFAULT_LUMBER_SPECIES = ['Hard Maple', 'Poplar', 'White Oak'].freeze
    DEFAULT_LUMBER_WIDTHS = [4, 6, 8, 10, 12].freeze
    DEFAULT_MATERIALS = [
      {
        'id' => 'default-birch-plywood-3-4',
        'name' => 'Birch Plywood 3/4 in',
        'type' => 'sheet',
        'species' => 'Birch',
        'purchase_unit' => 'sheet',
        'stock_length' => '96"',
        'stock_width' => '48"',
        'stock_thickness' => '3/4"'
      },
      {
        'id' => 'default-birch-plywood-1-2',
        'name' => 'Birch Plywood 1/2 in',
        'type' => 'sheet',
        'species' => 'Birch',
        'purchase_unit' => 'sheet',
        'stock_length' => '96"',
        'stock_width' => '48"',
        'stock_thickness' => '1/2"'
      },
      {
        'id' => 'default-birch-plywood-1-4',
        'name' => 'Birch Plywood 1/4 in',
        'type' => 'sheet',
        'species' => 'Birch',
        'purchase_unit' => 'sheet',
        'stock_length' => '96"',
        'stock_width' => '48"',
        'stock_thickness' => '1/4"'
      }
    ].freeze
    DEFAULT_LUMBER_MATERIALS = DEFAULT_LUMBER_SPECIES.flat_map do |species|
      DEFAULT_LUMBER_WIDTHS.map do |width|
        species_id = species.downcase.gsub(/\s+/, '-')
        {
          'id' => "default-#{species_id}-6ft-#{width}in-1in",
          'name' => "#{species} 6 ft x #{width} in x 1 in",
          'type' => 'lumber',
          'species' => species,
          'purchase_unit' => 'board',
          'stock_length' => '72"',
          'stock_width' => "#{width}\"",
          'stock_thickness' => '1"'
        }
      end
    end.freeze

    def all
      raw = Sketchup.read_default(EXTENSION_NAME, PREFERENCE_KEY, '[]')
      materials = parse_catalog(raw)
      materials = seed_default_set(materials, DEFAULT_MATERIALS, DEFAULTS_SEEDED_KEY)
      materials = seed_default_set(materials, DEFAULT_LUMBER_MATERIALS, DEFAULT_LUMBER_SEEDED_KEY)
      unless Sketchup.read_default(EXTENSION_NAME, DEFAULT_CATALOG_REPAIRED_KEY, false)
        materials = ensure_default_materials(materials, DEFAULT_MATERIALS + DEFAULT_LUMBER_MATERIALS)
        Sketchup.write_default(EXTENSION_NAME, DEFAULT_CATALOG_REPAIRED_KEY, true)
      end
      materials
    rescue JSON::ParserError, TypeError => error
      raise ArgumentError, "The saved Shop Docs material catalog could not be read: #{error.message}"
    end

    def parse_catalog(raw)
      value = raw.to_s.strip
      return [] if value.empty?

      8.times do
        parsed = begin
          JSON.parse(value)
        rescue JSON::ParserError
          raise unless value.length >= 2 && value.start_with?('"') && value.end_with?('"')

          value = value[1...-1].strip
          return [] if value.empty?

          next
        end
        if parsed.is_a?(String)
          value = parsed.strip
          return [] if value.empty?

          next
        end
        raise TypeError, 'The saved material catalog is not an array.' unless parsed.is_a?(Array)
        raise TypeError, 'The saved material catalog contains an invalid entry.' unless parsed.all? { |material| material.is_a?(Hash) }

        return parsed
      end
      raise JSON::ParserError, 'The saved material catalog has too many nested encodings.'
    end

    def seed_default_set(materials, defaults, seeded_key)
      return materials if Sketchup.read_default(EXTENSION_NAME, seeded_key, false)

      updated = ensure_default_materials(materials, defaults)
      Sketchup.write_default(EXTENSION_NAME, seeded_key, true)
      updated
    end

    def ensure_default_materials(materials, defaults)
      updated = materials.dup
      changed = false
      defaults.each do |attributes|
        name = attributes['name'].strip.downcase
        exists = updated.any? do |material|
          material.is_a?(Hash) && (
            material['id'] == attributes['id'] ||
            material['name'].to_s.strip.downcase == name
          )
        end
        next if exists

        updated << normalize(attributes)
        changed = true
      end
      save(updated) if changed
      updated
    end

    def save(materials)
      Sketchup.write_default(EXTENSION_NAME, PREFERENCE_KEY, JSON.generate(materials))
    end

    def upsert(attributes)
      material = normalize(attributes)
      raise ArgumentError, 'Material name is required.' if material['name'].empty?

      items = all
      index = items.index { |item| item['id'] == material['id'] }
      index ? items[index] = material : items << material
      save(items)
      material
    end

    def remove(id)
      save(all.reject { |material| material['id'] == id.to_s })
    end

    def import_file(path)
      imported = JSON.parse(File.read(path))
      raise ArgumentError, 'The file must contain a materials array.' unless imported.is_a?(Array)

      merged = all
      imported.each do |attributes|
        material = normalize(attributes)
        next if material['name'].empty?

        index = merged.index { |item| item['id'] == material['id'] }
        index ? merged[index] = material : merged << material
      end
      save(merged)
    end

    def export_file(path)
      File.write(path, JSON.pretty_generate(all))
    end

    def normalize(attributes)
      source = attributes.is_a?(Hash) ? attributes : {}
      id = source['id'].to_s
      id = "mat-#{Time.now.to_i}-#{rand(1_000_000)}" if id.empty?
      type = TYPES.include?(source['type'].to_s) ? source['type'].to_s : 'lumber'
      purchase_unit = source['purchase_unit'].to_s.strip
      purchase_unit = { 'lumber' => 'board', 'sheet' => 'sheet', 'hardware' => 'piece' }.fetch(type, 'unit') if purchase_unit.empty?

      {
        'id' => id,
        'name' => source['name'].to_s.strip,
        'type' => type,
        'species' => source['species'].to_s.strip,
        'grade' => source['grade'].to_s.strip,
        'supplier' => source['supplier'].to_s.strip,
        'sku' => source['sku'].to_s.strip,
        'purchase_unit' => purchase_unit,
        'stock_length' => parse_length(source['stock_length']),
        'stock_width' => parse_length(source['stock_width']),
        'stock_thickness' => parse_length(source['stock_thickness']),
        'waste_percent' => numeric_value(source['waste_percent'], 15.0),
        'price' => numeric_value(source['price'], nil),
        'notes' => source['notes'].to_s.strip
      }
    end

    def parse_length(value)
      return nil if value.nil? || value.to_s.strip.empty?
      return value.to_f if value.is_a?(Numeric)

      parsed = Sketchup.parse_length(value.to_s)
      parsed && parsed.to_f
    end

    def numeric_value(value, fallback)
      return fallback if value.nil? || value.to_s.strip.empty?

      Float(value)
    rescue ArgumentError, TypeError
      fallback
    end
  end
end