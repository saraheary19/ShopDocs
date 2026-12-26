require 'base64'
require 'json'

module SketchupShopDocs
  module Materials
    extend self

    PREFERENCE_KEY = 'materials_json'.freeze
    BASE64_PREFIX = 'b64:'.freeze
    DEFAULTS_SEEDED_KEY = 'default_materials_seeded'.freeze
    DEFAULT_LUMBER_SEEDED_KEY = 'default_lumber_materials_seeded'.freeze
    DEFAULT_CATALOG_REPAIRED_KEY = 'default_material_catalog_repaired'.freeze
    TYPES = %w[lumber sheet solid hardware other].freeze
    STOCK_UNITS = %w[in ft mm cm].freeze
    STOCK_UNIT_INCHES = { 'in' => 1.0, 'ft' => 12.0, 'mm' => 1.0 / 25.4, 'cm' => 1.0 / 2.54 }.freeze
    DEFAULT_LUMBER_SPECIES = ['Hard Maple', 'Poplar', 'White Oak'].freeze
    DEFAULT_LUMBER_WIDTHS = [4, 6, 8, 10, 12].freeze
    DEFAULT_MATERIALS = [
      {
        'id' => 'default-birch-plywood',
        'name' => 'Birch Plywood',
        'type' => 'sheet',
        'species' => 'Birch',
        'purchase_unit' => 'sheet',
        'stock_sizes' => [
          { 'length' => '96"', 'width' => '48"', 'thickness' => '3/4"' },
          { 'length' => '96"', 'width' => '48"', 'thickness' => '1/2"' },
          { 'length' => '96"', 'width' => '48"', 'thickness' => '1/4"' }
        ]
      }
    ].freeze
    DEFAULT_LUMBER_MATERIALS = DEFAULT_LUMBER_SPECIES.map do |species|
      species_id = species.downcase.gsub(/\s+/, '-')
      {
          'id' => "default-#{species_id}",
          'name' => species,
          'type' => 'lumber',
          'species' => species,
          'purchase_unit' => 'board',
          'stock_sizes' => DEFAULT_LUMBER_WIDTHS.map do |width|
            { 'length' => '72"', 'width' => "#{width}\"", 'thickness' => '1"' }
          end
      }
    end.freeze
    LEGACY_DEFAULT_ID_PREFIXES = {
      'default-birch-plywood' => 'default-birch-plywood-',
      'default-hard-maple' => 'default-hard-maple-6ft-',
      'default-poplar' => 'default-poplar-6ft-',
      'default-white-oak' => 'default-white-oak-6ft-'
    }.freeze

    def all
      raw = Sketchup.read_default(EXTENSION_NAME, PREFERENCE_KEY, '[]')
      original = parse_catalog(raw)
      materials = original.map { |attributes| normalize(attributes) }
      materials, migrated = migrate_legacy_default_materials(materials)
      save(materials) if migrated || materials != original
      materials = seed_default_set(materials, DEFAULT_MATERIALS, DEFAULTS_SEEDED_KEY)
      materials = seed_default_set(materials, DEFAULT_LUMBER_MATERIALS, DEFAULT_LUMBER_SEEDED_KEY)
      unless Sketchup.read_default(EXTENSION_NAME, DEFAULT_CATALOG_REPAIRED_KEY, false)
        materials = ensure_default_materials(materials, DEFAULT_MATERIALS + DEFAULT_LUMBER_MATERIALS)
        Sketchup.write_default(EXTENSION_NAME, DEFAULT_CATALOG_REPAIRED_KEY, true)
      end
      if materials.empty?
        materials = ensure_default_materials(materials, DEFAULT_MATERIALS + DEFAULT_LUMBER_MATERIALS)
      end
      materials
    rescue JSON::ParserError, TypeError => error
      raise ArgumentError, "The saved Shop Docs material catalog could not be read: #{error.message}"
    end

    def parse_catalog(raw)
      return stringify_keys_deep(raw) if raw.is_a?(Array) && raw.all? { |material| material.is_a?(Hash) }

      value = raw.to_s.strip
      return [] if value.empty?

      8.times do
        if value.start_with?(BASE64_PREFIX)
          decoded_json = Base64.strict_decode64(value.delete_prefix(BASE64_PREFIX))
          parsed = JSON.parse(decoded_json)
          raise TypeError, 'The saved material catalog is not an array.' unless parsed.is_a?(Array)
          raise TypeError, 'The saved material catalog contains an invalid entry.' unless parsed.all? { |material| material.is_a?(Hash) }

          return parsed
        end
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

    def encode_catalog(materials)
      "#{BASE64_PREFIX}#{Base64.strict_encode64(JSON.generate(materials))}"
    end

    def stringify_keys_deep(object)
      case object
      when Array
        object.map { |item| stringify_keys_deep(item) }
      when Hash
        object.each_with_object({}) { |(key, value), copy| copy[key.to_s] = stringify_keys_deep(value) }
      else
        object
      end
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

    def migrate_legacy_default_materials(materials)
      updated = materials.dup
      changed = false
      defaults = DEFAULT_MATERIALS + DEFAULT_LUMBER_MATERIALS

      defaults.each do |default|
        prefix = LEGACY_DEFAULT_ID_PREFIXES[default['id']]
        next unless prefix

        legacy = updated.select { |material| material['id'].start_with?(prefix) }
        next if legacy.empty?

        canonical = updated.find { |material| material['id'] == default['id'] }
        canonical ||= updated.find do |material|
          material_name = material['name'].to_s.strip.downcase
          material_name == default['name'].strip.downcase && !legacy.include?(material)
        end
        legacy_sizes = legacy.flat_map { |material| material['stock_sizes'] }
        if canonical
          canonical['stock_sizes'] = unique_stock_sizes(canonical['stock_sizes'] + legacy_sizes)
        else
          attributes = default.merge('stock_sizes' => unique_stock_sizes(legacy_sizes))
          %w[price notes waste_percent].each do |field|
            value = legacy.find { |material| !material[field].nil? && material[field].to_s != '' }
            attributes[field] = value[field] if value
          end
          canonical = normalize(attributes)
          updated << canonical
        end

        aliases = legacy.flat_map { |material| [material['id']] + material['legacy_ids'] }
        canonical['legacy_ids'] = (canonical['legacy_ids'] + aliases).uniq - [canonical['id']]
        legacy_ids = legacy.map { |material| material['id'] }
        updated.reject! { |material| legacy_ids.include?(material['id']) && material['id'] != canonical['id'] }
        changed = true
      end

      [updated, changed]
    end

    def unique_stock_sizes(sizes)
      seen = {}
      sizes.each_with_object([]) do |size, unique|
        key = %w[length width thickness].map { |field| size[field].nil? ? '' : size[field].to_f.to_s }.join('|')
        next if seen[key]

        seen[key] = true
        unique << {
          'length' => size['length'],
          'width' => size['width'],
          'thickness' => size['thickness']
        }
      end
    end

    def save(materials)
      Sketchup.write_default(EXTENSION_NAME, PREFERENCE_KEY, encode_catalog(materials))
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
      stock_unit = source['stock_unit'].to_s.strip
      if !stock_unit.empty? && !STOCK_UNITS.include?(stock_unit)
        raise ArgumentError, 'Choose a supported stock dimension unit.'
      end
      purchase_unit = source['purchase_unit'].to_s.strip
      purchase_unit = { 'lumber' => 'board', 'sheet' => 'sheet', 'hardware' => 'piece' }.fetch(type, 'unit') if purchase_unit.empty?
      legacy_ids = Array(source['legacy_ids']).map(&:to_s).reject(&:empty?).uniq
      legacy_ids -= [id]

      {
        'id' => id,
        'name' => source['name'].to_s.strip,
        'type' => type,
        'species' => source['species'].to_s.strip,
        'grade' => source['grade'].to_s.strip,
        'supplier' => source['supplier'].to_s.strip,
        'sku' => source['sku'].to_s.strip,
        'purchase_unit' => purchase_unit,
        'stock_sizes' => normalize_stock_sizes(source, stock_unit),
        'legacy_ids' => legacy_ids,
        'waste_percent' => numeric_value(source['waste_percent'], 15.0),
        'price' => numeric_value(source['price'], nil),
        'notes' => source['notes'].to_s.strip
      }
    end

    def normalize_stock_sizes(source, unit)
      entries = if source.key?('stock_sizes')
        source['stock_sizes']
      else
        legacy_size = {
          'length' => source['stock_length'],
          'width' => source['stock_width'],
          'thickness' => source['stock_thickness']
        }
        legacy_size.values.any? { |value| !value.nil? && !value.to_s.strip.empty? } ? [legacy_size] : []
      end
      raise ArgumentError, 'Stock sizes must be a list.' unless entries.is_a?(Array)

      entries.each_with_object([]) do |entry, sizes|
        raise ArgumentError, 'Each stock size must be an object.' unless entry.is_a?(Hash)

        size = {}
        %w[length width thickness].each do |dimension|
          value = entry[dimension]
          parsed = parse_stock_length(value, unit)
          if !value.nil? && !value.to_s.strip.empty? && parsed.nil?
            raise ArgumentError, "Stock #{dimension} must be a valid length."
          end
          size[dimension] = parsed
        end
        sizes << size unless size.values.all?(&:nil?)
      end
    end

    def parse_stock_length(value, unit)
      return parse_length(value) if unit.empty? || value.nil? || value.is_a?(Numeric) || value.to_s.strip.empty?

      text = value.to_s.strip
      explicit_unit = text.match(/\A(.+?)\s*(in|ft|mm|cm)\z/i)
      if explicit_unit
        number = parse_stock_dimension(explicit_unit[1])
        return number && STOCK_UNIT_INCHES.fetch(explicit_unit[2].downcase) * number
      end
      return parse_length(text) if text.match?(/[\"'′″]/)

      number = parse_stock_dimension(text)
      number && STOCK_UNIT_INCHES.fetch(unit) * number
    end

    def parse_stock_dimension(value)
      mixed = value.match(/\A(-?\d+)\s+(\d+)\s*\/\s*(\d+)\z/)
      if mixed
        denominator = mixed[3].to_f
        return nil if denominator.zero?

        whole = mixed[1].to_f
        fraction = mixed[2].to_f / denominator
        return whole.negative? ? whole - fraction : whole + fraction
      end

      fraction = value.match(/\A(-?\d+)\s*\/\s*(\d+)\z/)
      if fraction
        denominator = fraction[2].to_f
        return nil if denominator.zero?

        return fraction[1].to_f / denominator
      end

      number = Float(value)
      number.finite? ? number : nil
    rescue ArgumentError
      nil
    end

    def parse_length(value)
      return nil if value.nil? || value.to_s.strip.empty?
      return value.to_f if value.is_a?(Numeric)

      text = value.to_s.strip.sub(/\A~\s*/, '')
      return nil if text.empty?

      explicit_unit = text.match(/\A(.+?)\s*(in|ft|mm|cm)\z/i)
      if explicit_unit
        number = parse_stock_dimension(explicit_unit[1].strip)
        return number && STOCK_UNIT_INCHES.fetch(explicit_unit[2].downcase) * number
      end

      quote_unit = text.match(/\A(.+?)\s*(["″]|['′])\z/)
      if quote_unit
        number = parse_stock_dimension(quote_unit[1].strip)
        factor = ["'", '′'].include?(quote_unit[2]) ? 12.0 : 1.0
        return number && factor * number
      end

      parsed = Sketchup.parse_length(text)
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