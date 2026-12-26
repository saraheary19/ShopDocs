require 'base64'
require 'cgi'

module SketchupShopDocs
  module Reports
    extend self

    def export_all(model, state)
      raise 'LayOut Ruby API is not available in this SketchUp installation.' unless defined?(Layout::Document)

      directory = UI.select_directory(title: 'Choose Shop Docs export folder')
      return nil unless directory

      base_name = safe_filename(state['project']['title'])
      targets = [
        File.join(directory, "#{base_name}_shop_docs.html"),
        File.join(directory, "#{base_name}_shop_docs.layout"),
        File.join(directory, "#{base_name}_shop_docs.pdf")
      ]
      existing = targets.select { |path| File.exist?(path) }
      unless existing.empty?
        answer = UI.messagebox("These files already exist:\n#{existing.map { |path| File.basename(path) }.join("\n")}\n\nReplace them?", MB_YESNO)
        return nil unless answer == IDYES
      end

      image_path = capture_view(model)
      image_data = image_path && Base64.strict_encode64(File.binread(image_path))
      File.write(targets[0], render_html(state, image_data))
      export_layout(model, state, image_path, targets[1], targets[2])
      targets
    ensure
      File.delete(image_path) if image_path && File.exist?(image_path)
    end

    def render_html(state, image_data = nil)
      project = state['project']
      parts = state['parts']
      buy_list = state['buy_list']
      warnings = state['warnings']

      <<-HTML
        <!doctype html>
        <html lang="en">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>#{escape(project['title'])} | Shop Docs</title>
          <style>
            :root{font-family:Georgia,"Times New Roman",serif;color:#252d28;background:#f1f3ef}
            *{box-sizing:border-box}body{margin:0}main{max-width:1100px;margin:0 auto;padding:36px 28px}
            header{border-bottom:3px solid #4f7864;padding-bottom:20px;margin-bottom:28px}
            h1{font-size:34px;margin:0 0 8px}h2{font-size:22px;margin:34px 0 12px}
            p,li{line-height:1.5}.meta{color:#607166;font:13px Arial,sans-serif}
            img{display:block;width:100%;max-height:480px;object-fit:contain;background:#fff;border:1px solid #d7ded8}
            table{width:100%;border-collapse:collapse;background:#fff;font:13px Arial,sans-serif}
            th,td{text-align:left;padding:9px 10px;border-bottom:1px solid #e0e5e1;vertical-align:top}
            th{color:#395c49;background:#e7eee9}tr:last-child td{border-bottom:0}
            .warning{border-left:3px solid #c48135;padding:7px 12px;background:#fff8ed;font:13px Arial,sans-serif}
            .notes{white-space:pre-wrap}footer{margin-top:36px;border-top:1px solid #ccd5ce;padding-top:12px;color:#78847c;font:12px Arial,sans-serif}
            @media print{main{padding:0;max-width:none}h2{break-after:avoid}table{break-inside:auto}tr{break-inside:avoid}}
          </style>
        </head>
        <body><main>
          <header><p class="meta">SKETCHUP SHOP DOCS / BUILD PACKET</p><h1>#{escape(project['title'])}</h1><p class="meta">#{escape(Time.now.strftime('%Y-%m-%d'))} · #{parts.length} part types</p></header>
          #{image_data ? "<img alt=\"Current SketchUp model view\" src=\"data:image/png;base64,#{image_data}\">" : ''}
          #{section('Project notes', project['notes'])}
          #{scene_section(project['scenes'])}
          #{table_section('Part List', ['Hierarchy', 'Part', 'Material', 'Qty', 'Length', 'Width', 'Thickness', 'Notes'], parts.map { |part| [part['hierarchy_text'], part['name'], part['material_name'], part['quantity'], part['length_text'], part['width_text'], part['thickness_text'], part['notes_summary'] || Analyzer.manufacturing_notes(part)] })}
          #{table_section('Material Buy List', ['Material', 'Stock size', 'Required length', 'Required area (reference sq in)', 'Suggested buy', 'Estimate'], buy_list.map { |row| [row['material_name'], row['stock_size_text'], row['required_length_text'], format('%.1f', row['required_area']), row['suggested_quantity'] ? "#{row['suggested_quantity']} #{row['purchase_unit']}" : 'Not estimated', row['estimate_note']] })}
          #{section('Assembly Steps', project['assembly_steps'])}
          #{warnings.empty? ? '' : "<h2>Review Before Building</h2>#{warnings.map { |warning| "<p class=\"warning\">#{escape(warning)}</p>" }.join}"}
          <footer>Generated from the active SketchUp model. Verify dimensions and purchase estimates before fabrication.</footer>
        </main></body></html>
      HTML
    end

    def export_layout(model, state, image_path, layout_path, pdf_path)
      document = Layout::Document.new
      page_info = document.page_info
      page_info.width = 8.5
      page_info.height = 11.0
      page_info.left_margin = 0.5
      page_info.right_margin = 0.5
      page_info.top_margin = 0.5
      page_info.bottom_margin = 0.5
      layer = document.layers.first

      add_layout_text(document, layer, document.pages.first, state['project']['title'], 0.5, 0.45, 20, true, 7.5, 0.45)
      add_layout_text(document, layer, document.pages.first, "Build book · #{Time.now.strftime('%Y-%m-%d')}", 0.5, 0.9, 10, false, 7.5, 0.3)
      if image_path && File.exist?(image_path)
        image_bounds = Geom::Bounds2d.new(0.5, 1.25, 7.5, 3.95)
        image = Layout::Image.new(image_path, image_bounds)
        document.add_entity(image, layer, document.pages.first)
      end
      add_layout_text(document, layer, document.pages.first, state['project']['notes'], 0.5, 5.5, 10, false, 7.5, 5.0) unless state['project']['notes'].to_s.empty?

      scenes = model.pages.to_a
      if !model.path.empty? && !model.modified? && defined?(Layout::SketchUpModel)
        scenes.each_with_index do |scene, index|
          page = document.pages.add("Scene - #{scene.name}")
          add_layout_text(document, layer, page, scene.name, 0.5, 0.45, 18, true, 7.5, 0.5)
          viewport_bounds = Geom::Bounds2d.new(0.5, 1.1, 7.5, 9.4)
          viewport = Layout::SketchUpModel.new(model.path, viewport_bounds)
          viewport.current_scene = index + 1
          document.add_entity(viewport, layer, page)
          viewport.render if viewport.render_needed?
        end
      elsif !scenes.empty?
        note = 'The model has unsaved changes or no saved file path. The current view snapshot is included on the cover; open the model scenes in SketchUp for the other views.'
        add_text_pages(document, layer, 'Available Model Scenes', scenes.map(&:name) + ['', note])
      end

      add_text_pages(document, layer, 'Part List', part_lines(state['parts']))
      add_text_pages(document, layer, 'Material Buy List', buy_lines(state['buy_list']))
      unless state['project']['assembly_steps'].to_s.empty?
        add_text_pages(document, layer, 'Assembly Steps', state['project']['assembly_steps'].split(/\r?\n/))
      end
      unless state['warnings'].empty?
        add_text_pages(document, layer, 'Review Before Building', state['warnings'])
      end

      document.save(layout_path)
      document.export(pdf_path)
    end

    def add_text_pages(document, layer, title, lines)
      rows_per_page = 28
      chunks = lines.empty? ? [['No entries.']] : lines.each_slice(rows_per_page).to_a
      chunks.each_with_index do |chunk, index|
        page = document.pages.add(chunks.length > 1 ? "#{title} #{index + 1}" : title)
        add_layout_text(document, layer, page, title, 0.5, 0.45, 18, true, 7.5, 0.45)
        add_layout_text(document, layer, page, chunk.join("\n"), 0.5, 0.95, 9, false, 7.5, 9.4)
      end
    end

    def add_layout_text(document, layer, page, value, x, y, size, bold, width = nil, height = nil)
      text_value = value.to_s
      return if text_value.empty?

      text = if width && height
        bounds = Geom::Bounds2d.new(x, y, width, height)
        entity = Layout::FormattedText.new(text_value, bounds)
        entity.grow_mode = Layout::FormattedText::GROW_MODE_BOUNDED
        entity
      else
        entity = Layout::FormattedText.new(
          text_value,
          Geom::Point2d.new(x, y),
          Layout::FormattedText::ANCHOR_TYPE_TOP_LEFT
        )
        entity.grow_mode = Layout::FormattedText::GROW_MODE_UNBOUNDED
        entity
      end
      style = text.style(0)
      style.font_family = 'Arial'
      style.font_size = size.to_f
      style.text_bold = bold
      text.apply_style(style, 0, text_value.length)
      document.add_entity(text, layer, page)
    end

    def part_lines(parts)
      parts.map do |part|
        notes = part['notes_summary'] || Analyzer.manufacturing_notes(part)
        line = "#{part['hierarchy_text']} | #{part['name']} | #{part['material_name']} | Qty #{part['quantity']} | L #{part['length_text']} x W #{part['width_text']} x T #{part['thickness_text']}"
        notes.empty? ? line : "#{line} | #{notes}"
      end
    end

    def buy_lines(rows)
      rows.map do |row|
        amount = row['suggested_quantity'] ? "#{row['suggested_quantity']} #{row['purchase_unit']}" : 'not estimated'
        "#{row['material_name']} | Stock size #{row['stock_size_text']} | Required length #{row['required_length_text']} | Suggested buy #{amount} | #{row['estimate_note']}"
      end
    end

    def table_section(title, headers, rows)
      return "<h2>#{escape(title)}</h2><p>No entries.</p>" if rows.empty?

      head = headers.map { |header| "<th>#{escape(header)}</th>" }.join
      body = rows.map do |row|
        "<tr>#{row.map { |cell| "<td>#{escape(cell)}</td>" }.join}</tr>"
      end.join
      "<h2>#{escape(title)}</h2><table><thead><tr>#{head}</tr></thead><tbody>#{body}</tbody></table>"
    end

    def section(title, value)
      return '' if value.to_s.strip.empty?

      "<h2>#{escape(title)}</h2><p class=\"notes\">#{escape(value)}</p>"
    end

    def scene_section(scenes)
      return '' if scenes.nil? || scenes.empty?

      list = scenes.map { |scene| "<li>#{escape(scene)}</li>" }.join
      "<h2>Model scenes</h2><ul>#{list}</ul>"
    end

    def capture_view(model)
      path = File.join(Sketchup.temp_dir, "shop_docs_view_#{Time.now.to_i}_#{rand(1_000_000)}.png")
      written = model.active_view.write_image(filename: path, width: 1600, height: 1000, antialias: true)
      raise IOError, 'SketchUp did not write the model-view image.' unless written && File.file?(path)

      path
    rescue StandardError
      File.delete(path) if path && File.exist?(path)
      raise
    end

    def safe_filename(value)
      name = value.to_s.strip.gsub(/[<>:"\\\/|?*]/, '_').gsub(/\s+/, '_')
      name.empty? ? 'SketchUp_Project' : name
    end

    def escape(value)
      CGI.escapeHTML(value.to_s)
    end
  end
end