require 'json'

module SketchupShopDocs
  EXTENSION_NAME = 'Shop Docs'.freeze unless const_defined?(:EXTENSION_NAME)
  DICTIONARY = 'SketchupShopDocs'.freeze unless const_defined?(:DICTIONARY)
end

require_relative '../shop_docs/materials' unless defined?(SketchupShopDocs::Materials)
require_relative '../shop_docs/analyzer' unless defined?(SketchupShopDocs::Analyzer)
require_relative '../shop_docs/reports' unless defined?(SketchupShopDocs::Reports)

module ShopDocsUnitTests
  TESTS = %i[
    test_catalog_json_encodings
    test_default_catalog_size
    test_stock_unit_normalization
    test_parse_length_inputs
    test_explicit_part_dimensions
    test_geometry_dimension_confidence
    test_material_form_fields
    test_catalog_stock_sizes_always_visible
    test_legacy_material_migration
    test_cut_buffer_recovery
    test_material_stock_size_allocation
    test_editing_detected_material_adds_catalog_entry
    test_board_fit_counts
    test_sheet_fit_counts
    test_repeated_part_grouping
    test_selection_descendant_filtering
    test_cut_list_selection_sync
    test_manufacturing_notes
    test_report_helpers
    test_report_buy_list_stock_size
    test_extension_version_and_ui_contracts
    test_compact_parts_table
    test_cut_buffer_preset_list
  ].freeze

  def self.assert_equal(expected, actual, label)
    return if expected == actual

    raise "#{label}: expected #{expected.inspect}, got #{actual.inspect}"
  end

  def self.assert_nil(actual, label)
    return if actual.nil?

    raise "#{label}: expected nil, got #{actual.inspect}"
  end

  def self.assert_in_delta(expected, actual, tolerance, label)
    return if actual && (expected - actual).abs <= tolerance

    raise "#{label}: expected #{actual.inspect} within #{tolerance} of #{expected}"
  end

  def self.assert_raises(exception_class, label)
    begin
      yield
    rescue exception_class
      return
    rescue StandardError => error
      raise "#{label}: expected #{exception_class}, got #{error.class}: #{error.message}"
    end
    raise "#{label}: expected #{exception_class}, but nothing was raised"
  end

  def self.test_catalog_json_encodings
    expected = [{ 'id' => 'one', 'name' => 'Test "board" \\ 1', 'price' => nil }]
    json = JSON.generate(expected)
    wrapped = %("#{json}")
    encoded = SketchupShopDocs::Materials.encode_catalog(expected)

    assert_equal(expected, SketchupShopDocs::Materials.parse_catalog(json), 'plain catalog JSON')
    assert_equal(expected, SketchupShopDocs::Materials.parse_catalog(wrapped), 'quote-wrapped catalog JSON')
    assert_equal(expected, SketchupShopDocs::Materials.parse_catalog(JSON.generate(json)), 'nested catalog JSON')
    assert_equal(expected, SketchupShopDocs::Materials.parse_catalog(encoded), 'base64 catalog encoding')
    assert_equal(expected, SketchupShopDocs::Materials.parse_catalog(%("#{encoded}")), 'quote-wrapped base64 catalog encoding')
    assert_equal(expected, SketchupShopDocs::Materials.parse_catalog([{ id: 'one', name: 'Test "board" \\ 1', price: nil }]), 'symbol-keyed ruby array catalog')
    assert_equal([], SketchupShopDocs::Materials.parse_catalog(''), 'empty catalog')
    assert_equal([], SketchupShopDocs::Materials.parse_catalog('""'), 'nested empty catalog')
    assert_raises(JSON::ParserError, 'malformed catalog') do
      SketchupShopDocs::Materials.parse_catalog('{broken')
    end
  end

  def self.test_parse_length_inputs
    materials = SketchupShopDocs::Materials
    assert_in_delta(5.0 / 32.0, materials.parse_length('5/32 in'), 0.000001, 'fraction with in suffix')
    assert_in_delta(0.125, materials.parse_length('1/8"'), 0.000001, 'fraction with inch quote')
    assert_in_delta(0.1875, materials.parse_length('3/16″'), 0.000001, 'fraction with double prime')
    assert_in_delta(24.0, materials.parse_length("2'"), 0.000001, 'feet with apostrophe')
    assert_in_delta(24.0, materials.parse_length('24 in'), 0.000001, 'integer with in suffix')
    assert_in_delta(24.0, materials.parse_length('2 ft'), 0.000001, 'feet suffix')
    assert_in_delta(1.0, materials.parse_length('25.4 mm'), 0.000001, 'millimeters suffix')
    assert_in_delta(2.0, materials.parse_length('5.08 cm'), 0.000001, 'centimeters suffix')
    assert_in_delta(24.125, materials.parse_length('~ 24 1/8 in'), 0.000001, 'tilde-prefixed mixed fraction')
    assert_in_delta(-1.5, materials.parse_stock_dimension('-1 1/2'), 0.000001, 'negative mixed fraction')
    assert_nil(materials.parse_length(''), 'empty length returns nil')
    assert_nil(materials.parse_stock_dimension('1/0'), 'zero denominator rejected')
  end

  def self.test_explicit_part_dimensions
    analyzer = SketchupShopDocs::Analyzer
    dimensions = analyzer.parse_part_dimensions(
      'length' => '24 in',
      'width' => '3 1/2 in',
      'thickness' => '19 mm'
    )
    assert_in_delta(24.0, dimensions['length'], 0.000001, 'explicit length uses parsed dimension')
    assert_in_delta(3.5, dimensions['width'], 0.000001, 'explicit width supports mixed fractions')
    assert_in_delta(19.0 / 25.4, dimensions['thickness'], 0.000001, 'explicit thickness supports metric units')
    assert_nil(analyzer.parse_part_dimensions('length' => '', 'width' => '4 in', 'thickness' => '')['length'], 'blank dimension remains inferred')
    assert_raises(ArgumentError, 'invalid explicit dimension is rejected') do
      analyzer.parse_part_dimensions('length' => 'not a size', 'width' => '', 'thickness' => '')
    end
    assert_raises(ArgumentError, 'non-positive explicit dimension is rejected') do
      analyzer.parse_part_dimensions('length' => '0 in', 'width' => '', 'thickness' => '')
    end
  end

  def self.test_geometry_dimension_confidence
    analyzer = SketchupShopDocs::Analyzer
    bounds = Geom::BoundingBox.new
    corners = [0.0, 10.0].product([0.0, 4.0], [0.0, 0.75]).map do |x, y, z|
      Geom::Point3d.new(x, y, z)
    end
    corners.each { |corner| bounds.add(corner) }

    assert_equal(true, analyzer.reliable_geometry_bounds?(bounds, corners), 'complete box corners make geometry bounds reliable')
    assert_equal(false, analyzer.reliable_geometry_bounds?(bounds, corners[1..-1]), 'a missing box corner keeps geometry dimensions inferred')
    assert_equal(false, analyzer.reliable_geometry_bounds?(Geom::BoundingBox.new, []), 'empty geometry bounds are not reliable')
  end

  def self.test_default_catalog_size
    materials = SketchupShopDocs::Materials
    catalog = materials::DEFAULT_MATERIALS + materials::DEFAULT_LUMBER_MATERIALS
    assert_equal(4, catalog.length, 'preloaded material count')
    assert_equal(3, catalog.first['stock_sizes'].length, 'plywood sizes are attached to one material')
    assert_equal(5, catalog[1]['stock_sizes'].length, 'board sizes are attached to one material')
  end

  def self.test_stock_unit_normalization
    materials = SketchupShopDocs::Materials
    feet = materials.normalize(
      'name' => 'Unit test board',
      'type' => 'lumber',
      'stock_unit' => 'ft',
      'stock_sizes' => [
        { 'length' => '6', 'width' => '4', 'thickness' => '1' },
        { 'length' => '8', 'width' => '6', 'thickness' => '1' }
      ]
    )
    assert_equal(2, feet['stock_sizes'].length, 'one material retains multiple stock sizes')
    assert_in_delta(72.0, feet['stock_sizes'][0]['length'], 0.000001, 'feet to internal inches')
    assert_in_delta(48.0, feet['stock_sizes'][0]['width'], 0.000001, 'feet to internal inches for width')
    assert_in_delta(12.0, feet['stock_sizes'][0]['thickness'], 0.000001, 'feet to internal inches for thickness')
    assert_in_delta(96.0, feet['stock_sizes'][1]['length'], 0.000001, 'second stock size converts independently')
    assert_equal('board', feet['purchase_unit'], 'automatic lumber purchase unit')

    millimeters = materials.normalize(
      'name' => 'Metric test board',
      'stock_unit' => 'mm',
      'stock_sizes' => [{ 'length' => '25.4', 'width' => '50.8', 'thickness' => '76.2' }]
    )
    assert_in_delta(1.0, millimeters['stock_sizes'][0]['length'], 0.000001, 'millimeters to internal inches')
    assert_in_delta(2.0, millimeters['stock_sizes'][0]['width'], 0.000001, 'millimeters to internal inches for width')
    assert_in_delta(3.0, millimeters['stock_sizes'][0]['thickness'], 0.000001, 'millimeters to internal inches for thickness')

    legacy = materials.normalize(
      'name' => 'Legacy board',
      'stock_unit' => 'in',
      'stock_length' => '72',
      'stock_width' => '4',
      'stock_thickness' => '1'
    )
    assert_equal(1, legacy['stock_sizes'].length, 'legacy single stock dimensions migrate to one size')
    assert_in_delta(72.0, legacy['stock_sizes'][0]['length'], 0.000001, 'legacy length preserved')

    assert_raises(ArgumentError, 'unsupported stock unit') do
      materials.normalize('name' => 'Invalid unit', 'stock_unit' => 'yards')
    end
  end

  def self.test_material_form_fields
    path = File.expand_path('../shop_docs/ui/index.html', __dir__)
    html = File.read(path)
    form = html[/<form id="material-form".*?<\/form>/m]
    raise 'material form was not found' unless form

    %w[species grade supplier sku purchase_unit].each do |field|
      assert_equal(false, form.include?("name=\"#{field}\""), "removed material field #{field}")
    end
    assert_equal(1, form.scan('name="stock_unit"').length, 'single shared stock-unit selection')
    %w[stock_length stock_width stock_thickness].each do |field|
      assert_equal(false, form.include?("name=\"#{field}\""), "no single-size field #{field}")
    end
    assert_equal(true, html.include?('id="stock-size-template"'), 'repeatable stock-size editor template')
    %w[in ft mm cm].each do |unit|
      assert_equal(true, form.include?("option value=\"#{unit}\""), "stock unit option #{unit}")
    end
  end

  def self.test_catalog_stock_sizes_always_visible
    root = File.expand_path('..', __dir__)
    js = File.read(File.join(root, 'shop_docs', 'ui', 'app.js'))
    css = File.read(File.join(root, 'shop_docs', 'ui', 'styles.css'))

    assert_equal(true, js.include?('<ul class="catalog-stock-sizes">'), 'catalog stock sizes render as a visible list')
    assert_equal(true, js.include?('class="catalog-stock-marker" aria-hidden="true">&#9656;'), 'stock size rows use decorative triangle markers')
    assert_equal(true, js.include?('const stockSizes = Array.isArray(material.stock_sizes_text)'), 'stock size display handles missing formatted sizes')
    assert_equal(true, js.include?(": 'Not set'"), 'materials without stock sizes keep the empty-state label')
    assert_equal(true, css.include?('.catalog-stock-sizes li + li { border-top:'), 'stock size list separates visible entries')
  end

  def self.test_legacy_material_migration
    materials = SketchupShopDocs::Materials
    legacy_entries = [
      materials.normalize('id' => 'default-birch-plywood-3-4', 'name' => 'Birch Plywood 3/4 in', 'type' => 'sheet', 'species' => 'Birch', 'stock_length' => 96, 'stock_width' => 48, 'stock_thickness' => 0.75),
      materials.normalize('id' => 'default-birch-plywood-1-2', 'name' => 'Birch Plywood 1/2 in', 'type' => 'sheet', 'species' => 'Birch', 'stock_length' => 96, 'stock_width' => 48, 'stock_thickness' => 0.5),
      materials.normalize('id' => 'default-hard-maple-6ft-4in-1in', 'name' => 'Hard Maple 6 ft x 4 in x 1 in', 'type' => 'lumber', 'stock_length' => 72, 'stock_width' => 4, 'stock_thickness' => 1),
      materials.normalize('id' => 'default-hard-maple-6ft-6in-1in', 'name' => 'Hard Maple 6 ft x 6 in x 1 in', 'type' => 'lumber', 'stock_length' => 72, 'stock_width' => 6, 'stock_thickness' => 1)
    ]
    migrated, changed = materials.migrate_legacy_default_materials(legacy_entries)
    assert_equal(true, changed, 'legacy catalog needs migration')
    assert_equal(2, migrated.length, 'legacy profiles consolidate to one material per species')
    birch = migrated.find { |item| item['id'] == 'default-birch-plywood' }
    maple = migrated.find { |item| item['id'] == 'default-hard-maple' }
    assert_equal('Birch Plywood', birch['name'], 'canonical plywood name')
    assert_equal(2, birch['stock_sizes'].length, 'both plywood thicknesses consolidated')
    assert_equal('Hard Maple', maple['name'], 'canonical maple name')
    assert_equal(2, maple['stock_sizes'].length, 'both maple board widths consolidated')
    assert_equal(true, maple['legacy_ids'].include?('default-hard-maple-6ft-4in-1in'), 'legacy part assignment remains an alias')
    assert_equal('default-birch-plywood', SketchupShopDocs::Analyzer.catalog_material_for_name('Birch Plywood', migrated)['id'], 'Birch Plywood matches after migration')
    assert_equal('default-hard-maple', SketchupShopDocs::Analyzer.catalog_material_for_name('Hard Maple', migrated)['id'], 'Hard Maple matches after migration')
  end

  def self.test_cut_buffer_recovery
    analyzer = SketchupShopDocs::Analyzer
    encoded = analyzer.encode_cut_buffer('3/16"')
    assert_equal(['3/16"', false], analyzer.normalize_cut_buffer(encoded), 'base64 saved cut buffer')
    assert_equal(['3/16"', false], analyzer.normalize_cut_buffer(%("#{encoded}")), 'quote-wrapped base64 saved cut buffer')
    assert_equal(['1/8"', false], analyzer.normalize_cut_buffer('"1/8""'), 'saved wrapped 1/8 inch')
    assert_equal(['1/8"', false], analyzer.normalize_cut_buffer('"1/8\\""'), 'escaped quote wrapped 1/8 inch')
    assert_equal(['1/8"', false], analyzer.normalize_cut_buffer('1/8""'), 'saved duplicate quote')
    assert_equal(['1/8"', false], analyzer.normalize_cut_buffer(JSON.generate(JSON.generate('1/8"'))), 'nested saved 1/8 inch')
    assert_equal(['1/8"', false], analyzer.normalize_cut_buffer('1/16"'), 'legacy 1/16 inch')
    assert_equal(['3/16"', false], analyzer.normalize_cut_buffer('3/16"'), 'valid custom buffer')
    assert_equal(['5/32 in', false], analyzer.normalize_cut_buffer('5/32 in'), 'custom buffer with in suffix')
    assert_equal(['1/8"', true], analyzer.normalize_cut_buffer('not a length'), 'invalid buffer fallback')
    assert_equal(['1/8"', true], analyzer.normalize_cut_buffer(''), 'empty buffer fallback')
    assert_equal(['1/8"', true], analyzer.normalize_cut_buffer('-1/8"'), 'negative buffer fallback')
  end

  def self.test_material_stock_size_allocation
    analyzer = SketchupShopDocs::Analyzer
    materials = SketchupShopDocs::Materials
    catalog = [
      materials.normalize(
        'id' => 'maple',
        'name' => 'Hard Maple',
        'type' => 'lumber',
        'stock_sizes' => [
          { 'length' => 72, 'width' => 4, 'thickness' => 1 },
          { 'length' => 72, 'width' => 6, 'thickness' => 1 },
          { 'length' => 72, 'width' => 8, 'thickness' => 1 }
        ]
      ),
      materials.normalize(
        'id' => 'birch-plywood',
        'name' => 'Birch Plywood',
        'type' => 'sheet',
        'stock_sizes' => [
          { 'length' => 96, 'width' => 48, 'thickness' => 0.25 },
          { 'length' => 96, 'width' => 48, 'thickness' => 0.5 },
          { 'length' => 96, 'width' => 48, 'thickness' => 0.75 }
        ]
      )
    ]
    material_index = catalog.each_with_object({}) { |material, index| index[material['id']] = material }
    assert_equal('maple', analyzer.catalog_material_for_name('Hard Maple', catalog)['id'], 'detected SketchUp material matches one catalog material')
    assert_nil(analyzer.catalog_material_for_name('', catalog), 'empty material names do not resolve to a catalog entry')
    parts = [
      {
        'material_id' => 'maple',
        'sketchup_material_name' => 'Hard Maple',
        'material_issue' => nil,
        'length' => 24.0,
        'width' => 3.5,
        'thickness' => 0.75,
        'quantity' => 1
      },
      {
        'material_id' => 'maple',
        'sketchup_material_name' => 'Hard Maple',
        'material_issue' => nil,
        'length' => 24.0,
        'width' => 5.0,
        'thickness' => 0.75,
        'quantity' => 1
      }
    ]

    assert_in_delta(4.0, analyzer.stock_size_for_part(parts[0], catalog[0], 0.125)['width'], 0.000001, 'first part selects narrowest fitting board width')
    assert_in_delta(6.0, analyzer.stock_size_for_part(parts[1], catalog[0], 0.125)['width'], 0.000001, 'second part selects next fitting board width')
    rows = analyzer.build_buy_list(parts, material_index, 0.125, catalog)
    assert_equal(2, rows.length, 'purchase rows split only by selected stock size')
    assert_equal(['maple', 'maple'], rows.map { |row| row['material_id'] }, 'both purchase rows retain the same catalog material')
    assert_equal(2, rows.map { |row| row['stock_size_text'] }.uniq.length, 'each part chooses its narrowest fitting stock size')
    assert_equal([1, 1], rows.map { |row| row['suggested_quantity'] }.sort, 'each selected size receives its own estimate')

    sheet_parts = [
      parts.first.merge('material_id' => 'birch-plywood', 'sketchup_material_name' => 'Birch Plywood', 'width' => 24.0, 'thickness' => 0.75),
      parts.first.merge('material_id' => 'birch-plywood', 'sketchup_material_name' => 'Birch Plywood', 'width' => 8.0, 'thickness' => 0.25)
    ]
    assert_in_delta(0.75, analyzer.stock_size_for_part(sheet_parts[0], catalog[1], 0.125)['thickness'], 0.000001, 'sheet uses thinnest size that accommodates thickness')
    assert_in_delta(0.25, analyzer.stock_size_for_part(sheet_parts[1], catalog[1], 0.125)['thickness'], 0.000001, 'thin sheet uses thinnest available size')
    sheet_rows = analyzer.build_buy_list(sheet_parts, material_index, 0.125, catalog)
    assert_equal(2, sheet_rows.length, 'sheet purchase rows split by selected thickness')
    assert_equal([1, 1], sheet_rows.map { |row| row['suggested_quantity'] }.sort, 'both sheet sizes receive independent purchase estimates')

    oversized = parts.first.merge('width' => 9.0)
    no_fit = analyzer.build_buy_list([oversized], material_index, 0.125, catalog)
    assert_equal('maple', no_fit.first['material_id'], 'no-fit parts remain assigned to one catalog material')
    assert_equal('', no_fit.first['stock_size_text'], 'no stock size is displayed when none fits')
    assert_equal(true, no_fit.first['estimate_note'].include?('No configured stock size'), 'no-fitting profile explains estimate')
  end

  def self.test_editing_detected_material_adds_catalog_entry
    root = File.expand_path('..', __dir__)
    main = File.read(File.join(root, 'shop_docs', 'main.rb'))
    js = File.read(File.join(root, 'shop_docs', 'ui', 'app.js'))
    material = SketchupShopDocs::Materials.normalize('name' => 'Model-only finish', 'type' => 'other')

    assert_equal('other', material['type'], 'detected materials do not assume a purchase category')
    assert_equal([], material['stock_sizes'], 'detected materials need purchase stock sizes added')
    assert_equal(true, main.include?("add_action_callback('ensureDetectedMaterial')"), 'part editing can ensure a detected material')
    assert_equal(true, main.include?("Materials.upsert('name' => material_name, 'type' => 'other')"), 'uncatalogued model materials are saved to the catalog')
    assert_equal(true, js.include?("callRuby('ensureDetectedMaterial', modelMaterial)"), 'part editing catalogs a missing SketchUp material')
    assert_equal(true, js.include?('pendingPartEditEntityId'), 'part editor waits for the refreshed catalog state')
    assert_equal(true, js.include?('Add them in the Materials tab before estimating quantities.'), 'part editor warns that purchase sizes are required')
  end

  def self.test_board_fit_counts
    analyzer = SketchupShopDocs::Analyzer
    assert_equal(1, analyzer.estimate_board_count([[24, 4, 1, 3]], 72, 0), 'three 24-inch parts fit a 6-foot board')
    assert_equal(2, analyzer.estimate_board_count([[24, 4, 1, 3]], 72, 0.125), 'cut buffer affects board fit')
    assert_nil(analyzer.estimate_board_count([[73, 4, 1, 1]], 72, 0), 'oversize board part')
  end

  def self.test_sheet_fit_counts
    analyzer = SketchupShopDocs::Analyzer
    assert_equal(1, analyzer.estimate_sheet_count([[48, 24, 0, 4]], 96, 48, 0), 'four panels fit one 4-by-8 sheet')
    assert_equal(1, analyzer.estimate_sheet_count([[48, 96, 0, 1]], 96, 48, 0), 'rotated panel fits sheet')
    assert_nil(analyzer.estimate_sheet_count([[97, 48, 0, 1]], 96, 48, 0), 'oversize sheet part')
  end

  def self.test_repeated_part_grouping
    analyzer = SketchupShopDocs::Analyzer
    parts = [
      part('10', ['Cabinet'], [0]),
      part('11', ['Cabinet'], [1]),
      part('12', ['Drawer'], [2])
    ]
    grouped = analyzer.group_parts(parts)

    assert_equal(2, grouped.length, 'parts under different parents stay separate')
    assert_equal(2, grouped[0]['quantity'], 'repeated parts aggregate')
    assert_equal(%w[10 11], grouped[0]['entity_ids'], 'aggregated entity identifiers')
    assert_equal('Cabinet', grouped[0]['hierarchy_text'], 'hierarchy label')
  end

  def self.test_selection_descendant_filtering
    analyzer = SketchupShopDocs::Analyzer
    parts = [
      part('101', ['Cabinet A', 'Carcass'], [0, 0, 0]).merge('ancestor_ids' => %w[cab-a carcass-a]),
      part('102', ['Cabinet A', 'Drawer'], [0, 1, 0]).merge('ancestor_ids' => %w[cab-a drawer-a]),
      part('201', ['Cabinet B', 'Carcass'], [1, 0, 0]).merge('ancestor_ids' => %w[cab-b carcass-b])
    ]
    assert_equal(%w[101 102], analyzer.filter_parts_for_selection(parts, ['cab-a']).map { |p| p['entity_id'] }, 'selecting assembly keeps only its descendant leaf parts')
    assert_equal(['102'], analyzer.filter_parts_for_selection(parts, ['drawer-a']).map { |p| p['entity_id'] }, 'selecting sub-assembly keeps only its lower parts')
    assert_equal(['201'], analyzer.filter_parts_for_selection(parts, ['201']).map { |p| p['entity_id'] }, 'selecting leaf part keeps that part')
    assert_equal([], analyzer.filter_parts_for_selection(parts, []), 'empty selection returns no filtered subset')
  end

  def self.test_cut_list_selection_sync
    root = File.expand_path('..', __dir__)
    analyzer = SketchupShopDocs::Analyzer
    materials = SketchupShopDocs::Materials
    parts = [
      part('101', ['Cabinet A', 'Carcass'], [0, 0, 0]).merge('ancestor_ids' => %w[cab-a carcass-a]),
      part('102', ['Cabinet A', 'Drawer'], [0, 1, 0]).merge('ancestor_ids' => %w[cab-a drawer-a]),
      part('201', ['Cabinet B', 'Carcass'], [1, 0, 0]).merge('ancestor_ids' => %w[cab-b carcass-b])
    ]
    material = materials.normalize(
      'id' => 'birch',
      'name' => 'Birch',
      'type' => 'lumber',
      'stock_sizes' => [{ 'length' => 72, 'width' => 4, 'thickness' => 1 }]
    )
    material_index = { material['id'] => material }
    focused_parts = analyzer.group_parts(analyzer.filter_parts_for_selection(parts, ['cab-a']))
    all_buy_list = analyzer.build_buy_list(analyzer.group_parts(parts), material_index, 0.125, [material])
    focused_buy_list = analyzer.build_buy_list(focused_parts, material_index, 0.125, [material])
    warning_parts = [
      part('101', ['Cabinet A'], [0]).merge('name' => 'Selected part', 'material_id' => '', 'inferred' => true, 'inferred_length' => true),
      part('201', ['Cabinet B'], [1]).merge('name' => 'Unselected part', 'material_id' => '', 'inferred' => true)
    ]
    all_part_warnings = analyzer.warnings_for_parts(warning_parts, {}, 0.125)
    focused_part_warnings = analyzer.warnings_for_parts([warning_parts.first], {}, 0.125)
    stock_material = materials.normalize('id' => 'unstocked', 'name' => 'Unstocked', 'type' => 'lumber')
    stock_warning_part = part('301', ['Cabinet C'], [2]).merge('material_id' => 'unstocked', 'inferred' => false)
    analyzer.warnings_for_parts([stock_warning_part], { 'unstocked' => stock_material }, 0.125)
    analyzer_src = File.read(File.join(root, 'shop_docs', 'analyzer.rb'))
    js = File.read(File.join(root, 'shop_docs', 'ui', 'app.js'))

    assert_equal(3, all_buy_list.sum { |row| row['required_count'] }, 'full-model purchase summary includes every part')
    assert_equal(2, focused_buy_list.sum { |row| row['required_count'] }, 'focused purchase summary includes selected descendants only')
    assert_equal(true, all_part_warnings.any? { |warning| warning.include?('Unselected part') }, 'full-model warnings include unselected parts')
    assert_equal(false, focused_part_warnings.any? { |warning| warning.include?('Unselected part') }, 'focused warnings exclude unselected parts')
    assert_equal(true, focused_part_warnings.any? { |warning| warning.include?('Selected part') }, 'focused warnings retain selected-part issues')
    assert_equal('Material is not assigned.', warning_parts.first['material_warning'], 'material issues are classified for inline display')
    assert_equal(true, stock_warning_part['other_warnings'].any? { |warning| warning.include?('stock size') }, 'stock warnings remain available for the warning column')
    assert_equal(true, analyzer_src.include?("'focused_buy_list' => focused_buy_list"), 'analysis returns a focused purchase summary')
    assert_equal(true, analyzer_src.include?("'focused_warnings' => focused_warnings"), 'analysis returns selection-scoped warnings')
    assert_equal(true, analyzer_src.include?('global_warnings + warnings_for_parts(focused_parts'), 'focused warnings retain global model warnings')
    assert_equal(true, js.include?('const hasFocusedSelection = (state.focused || []).length > 0 && Array.isArray(state.focused_parts);'), 'cut list detects active model selection')
    assert_equal(true, js.include?('const buyList = hasFocusedSelection ? (state.focused_buy_list || []) : (state.buy_list || []);'), 'cut list and purchase summary use the same selection')
    assert_equal(true, js.include?('state.focused_warnings'), 'warning panels follow the active model selection')
  end

  def self.test_manufacturing_notes
    analyzer = SketchupShopDocs::Analyzer
    summary = analyzer.manufacturing_notes(
      'part_number' => 'P-01',
      'grain' => 'Long',
      'edge_treatment' => '1/8" chamfer',
      'notes' => 'Pre-finish inside'
    )
    assert_equal('Part P-01 · Grain: Long · Edge: 1/8" chamfer · Pre-finish inside', summary, 'combined manufacturing notes')
    assert_equal('', analyzer.manufacturing_notes({}), 'empty notes produce empty summary')
  end

  def self.test_report_helpers
    reports = SketchupShopDocs::Reports
    assert_equal('My_Project__', reports.safe_filename('My Project:?'), 'safe filename')
    assert_equal('&lt;&amp;&quot;', reports.escape('<&"'), 'HTML escaping')
    assert_equal(true, reports.part_lines([{ 'hierarchy_text' => 'Cab', 'name' => 'Side', 'material_name' => 'Maple', 'quantity' => 2, 'length_text' => '24"', 'width_text' => '12"', 'thickness_text' => '3/4"', 'grain' => 'Long', 'edge_treatment' => 'Chamfer', 'notes' => 'Test' }]).first.include?('Grain: Long'), 'PDF part lines include grain')
  end

  def self.test_report_buy_list_stock_size
    state = {
      'project' => { 'title' => 'Test project', 'notes' => '', 'scenes' => [], 'assembly_steps' => '' },
      'parts' => [{ 'hierarchy_text' => 'Model root', 'name' => 'Side', 'material_name' => 'Hard Maple', 'quantity' => 1, 'length_text' => '24 in', 'width_text' => '4 in', 'thickness_text' => '1 in', 'grain' => 'Long', 'edge_treatment' => 'Ease', 'notes' => '' }],
      'buy_list' => [{ 'material_name' => 'Hard Maple', 'stock_size_text' => '72 x 4 x 1', 'required_length_text' => '24 in', 'required_area' => 96, 'suggested_quantity' => 1, 'purchase_unit' => 'board', 'estimate_note' => 'Estimate' }],
      'warnings' => []
    }
    html = SketchupShopDocs::Reports.render_html(state)
    assert_equal(true, html.include?('<th>Stock size</th>'), 'exported purchase table includes stock size')
    assert_equal(true, html.include?('72 x 4 x 1'), 'exported purchase row shows selected size')
    assert_equal(true, html.include?('<h2>Part List</h2>'), 'part list remains a distinct material-level section')
    assert_equal(true, html.include?('Grain: Long'), 'exported HTML part list includes grain')
    assert_equal(true, html.include?('Edge: Ease'), 'exported HTML part list includes edge treatment')
  end

  def self.test_extension_version_and_ui_contracts
    root = File.expand_path('..', __dir__)
    loader = File.read(File.join(root, 'shop_docs.rb'))
    main = File.read(File.join(root, 'shop_docs', 'main.rb'))
    html = File.read(File.join(root, 'shop_docs', 'ui', 'index.html'))
    js = File.read(File.join(root, 'shop_docs', 'ui', 'app.js'))
    reports = File.read(File.join(root, 'shop_docs', 'reports.rb'))

    assert_equal(true, loader.include?("VERSION = '0.2.16'"), 'extension version bumped to 0.2.16')
    assert_equal(true, html.include?('v0.2.16'), 'UI displays the current extension version')
    assert_equal(true, html.include?('id="cut-warnings"'), 'cut list shows validation warnings')
    assert_equal(true, html.include?('id="toggle-parts-scope"'), 'parts view provides toggle to show all parts')
    assert_equal(true, html.include?('id="part-dialog"'), 'part editor opens in a modal dialog')
    assert_equal(false, html.include?('id="edit-focused-part"'), 'selection bar has no Edit button for the parent component')
    assert_equal(true, js.include?('data-index="${index}"'), 'part row Edit button binds to the clicked row index')
    part_form = html[/<form id="part-form".*?<\/form>/m]
    raise 'part form was not found' unless part_form
    %w[name material_id grain edge_treatment notes].each do |field|
      assert_equal(true, part_form.include?("name=\"#{field}\""), "part form allows editing #{field}")
    end
    %w[length width thickness].each do |field|
      assert_equal(true, part_form.include?("name=\"#{field}\""), "part form allows explicit #{field}")
    end
    assert_equal(false, part_form.include?('name="part_number"'), 'part number remains model-only')
    save_part = main[/def save_part\(json\).*?(?=^  def save_project)/m]
    raise 'save_part method was not found' unless save_part
    assert_equal(true, save_part.include?('Analyzer.parse_part_dimensions(data)'), 'part save validates and parses explicit dimensions')
    assert_equal(true, save_part.include?('dimension_entities.each'), 'dimension overrides apply to every aggregated instance')
    assert_equal(true, js.include?('focused[`explicit_${key}_text`]'), 'part editor distinguishes explicit values from geometry estimates')
    assert_equal(true, js.include?('data-action="duplicate-material"'), 'materials table supports duplicating materials')
    assert_equal(true, reports.include?('Geom::Bounds2d.new'), 'LayOut entities use Geom::Bounds2d')
    assert_equal(true, reports.include?('GROW_MODE_BOUNDED'), 'LayOut text blocks wrap within page margins')
    materials_src = File.read(File.join(root, 'shop_docs', 'materials.rb'))
    assert_equal(true, materials_src.include?('if materials.empty?'), 'empty catalog restores default materials')
  end

  def self.test_compact_parts_table
    root = File.expand_path('..', __dir__)
    html = File.read(File.join(root, 'shop_docs', 'ui', 'index.html'))
    js = File.read(File.join(root, 'shop_docs', 'ui', 'app.js'))
    css = File.read(File.join(root, 'shop_docs', 'ui', 'styles.css'))
    parts_table = html[/<table class="parts-table">.*?<\/table>/m]
    raise 'parts table was not found' unless parts_table

    assert_equal(true, parts_table.include?('<th class="part-identity">Part</th>'), 'parts table combines part and hierarchy under one header')
    assert_equal(false, parts_table.include?('<th>Hierarchy</th><th>Part</th>'), 'parts table no longer uses separate name and hierarchy columns')
    assert_equal(true, parts_table.include?('<col class="part-column">'), 'parts table defines explicit column widths')
    assert_equal(true, parts_table.include?('aria-label="Other part warnings"'), 'warning icon header describes remaining warnings')
    assert_equal(true, js.include?('class="part-identity"'), 'part name and hierarchy share a table cell')
    assert_equal(true, js.include?('class="part-hierarchy">${escapeHtml(part.hierarchy_text)}'), 'hierarchy is displayed beneath the part name')
    assert_equal(true, js.include?("warningMarker('Dimension inferred'"), 'inferred-dimension warning marker has accessible text')
    assert_equal(true, js.include?('function dimensionCell(part, key)'), 'inferred dimensions receive inline warning markers')
    assert_equal(true, js.include?('function materialCell(part)'), 'material warnings receive inline warning markers')
    assert_equal(true, css.include?('.parts-table { table-layout: fixed; }'), 'parts table uses fixed column layout')
    assert_equal(true, css.include?('.parts-table .part-actions { padding-right: 4px;'), 'edit action column uses compact spacing')
  end

  def self.test_cut_buffer_preset_list
    root = File.expand_path('..', __dir__)
    html = File.read(File.join(root, 'shop_docs', 'ui', 'index.html'))
    js = File.read(File.join(root, 'shop_docs', 'ui', 'app.js'))
    cut_buffer_control = html[/<select id="cut-buffer".*?<\/select>/m]
    raise 'cut buffer selector was not found' unless cut_buffer_control

    assert_equal(false, cut_buffer_control.include?('value="0"'), 'zero is not a cut buffer preset')
    assert_equal(false, cut_buffer_control.include?('>None</option>'), 'None is not listed in the cut buffer presets')
    assert_equal(true, cut_buffer_control.include?('value="custom"'), 'custom cut buffer remains available')
    assert_equal(true, js.include?("select.value = isPreset ? value : 'custom'"), 'saved non-preset values remain editable as custom')
  end

  def self.part(entity_id, hierarchy_path, hierarchy_order)
    {
      'entity_id' => entity_id,
      'hierarchy_path' => hierarchy_path,
      'hierarchy_order' => hierarchy_order,
      'name' => 'Side',
      'part_number' => '',
      'material_id' => 'birch',
      'sketchup_material_name' => '',
      'material_issue' => nil,
      'length' => 24.0,
      'width' => 4.0,
      'thickness' => 0.75,
      'grain' => '',
      'edge_treatment' => '',
      'notes' => '',
      'inferred' => false,
      'quantity' => 1
    }
  end

  def self.run
    failures = []
    TESTS.each do |test|
      public_send(test)
      puts "PASS #{test}"
    rescue StandardError => error
      failures << [test, error]
      puts "FAIL #{test}: #{error.message}"
    end

    puts "#{TESTS.length - failures.length}/#{TESTS.length} tests passed."
    raise "#{failures.length} Shop Docs unit test(s) failed." unless failures.empty?
  end
end

ShopDocsUnitTests.run
