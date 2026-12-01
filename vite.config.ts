import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Single-page application: the build emits a static HTML shell plus client assets
// (dist/client) that any static host can serve with an index fallback.
export default defineConfig({
  resolve: { tsconfigPaths: true },
  server: { port: 8080, host: true },
  plugins: [
    tanstackStart({ spa: { enabled: true, prerender: { outputPath: "/index.html" } } }),
    viteReact(),
    tailwindcss(),
  ],
});
