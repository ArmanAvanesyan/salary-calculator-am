import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  build: {
    target: "es2022",
    outDir: "dist/client",
    emptyOutDir: true,
    lib: {
      entry: resolve(root, "src/ssr-client.ts"),
      name: "SalarySsrClient",
      formats: ["es"],
      fileName: () => "ssr-client.js",
    },
    rollupOptions: {
      output: {
        assetFileNames: "widget-page[extname]",
      },
    },
  },
});
