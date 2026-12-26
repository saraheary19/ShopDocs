# Shop Docs Development Rules

- After every bug fix or code correction, add or update a focused regression test in `test/run_tests.rb` and run the complete unit suite before considering the fix complete.
- Run the suite from SketchUp's Ruby Console after loading the updated extension:

  ```ruby
  load 'C:\\Git\\Sketchup\\test\\run_tests.rb'
  ```

- If a SketchUp Ruby runtime is unavailable, state plainly that the unit suite was not run. Do not report it as passing based only on static checks; provide the command above for verification.
- For UI changes, also run `node --check shop_docs/ui/app.js` and perform a browser smoke test of the affected interaction.
- After changing extension source, rebuild `ShopDocs.rbz` and verify that its file tree and the installed Plugins tree match the source layout, including the nested `shop_docs/ui/` directory.
