require 'sketchup.rb'
require 'extensions.rb'

module SketchupShopDocs
  unless file_loaded?(__FILE__)
    extension = SketchupExtension.new('Shop Docs', 'shop_docs/main')
    extension.description = 'Create cut lists and build books from SketchUp models.'
    extension.version = '0.1.0'
    extension.creator = 'Shop Docs'
    Sketchup.register_extension(extension, true)
    file_loaded(__FILE__)
  end
end