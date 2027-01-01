import { defineConfig } from "vite";

export default defineConfig({
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "app/dist-model3d",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: "src/model3d.tsx",
      name: "ShopDocsModel3D",
      formats: ["iife"],
      fileName: () => "model3d.js",
      cssFileName: "model3d",
    },
  },
});
