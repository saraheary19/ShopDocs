require 'sketchup.rb'
require 'extensions.rb'

module SketchupShopDocs
  remove_const(:VERSION) if const_defined?(:VERSION)
  VERSION = '0.2.16'.freeze

  if !file_loaded?(__FILE__)
    extension = SketchupExtension.new('Shop Docs', 'shop_docs/main')
    extension.description = 'Create cut lists and build books from SketchUp models.'
    extension.version = VERSION
    extension.creator = 'Shop Docs'
    Sketchup.register_extension(extension, true)
    file_loaded(__FILE__)
  elsif !defined?(@loaded_version) || @loaded_version != VERSION
    base = File.join(__dir__, 'shop_docs')
    %w[materials.rb analyzer.rb reports.rb main.rb].each do |file|
      load File.join(base, file)
    end
    send_initial_state if respond_to?(:send_initial_state) && @dialog && @dialog.visible?
  end
  @loaded_version = VERSION
end