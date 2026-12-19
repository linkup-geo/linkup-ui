import { fileURLToPath, URL } from "node:url";

import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
      routeFileIgnorePattern: "\\.test\\.tsx?$",
    }),
    react(),
    VitePWA({
      registerType: "prompt",
      injectRegister: false,
      manifest: false, // public/manifest.json
      workbox: {
        // The app itself only. API data is personal, and OpenStreetMap doesn't
        // allow storing tiles for offline use.
        globPatterns: [
          "**/*.{js,css,html,svg}",
          "assets/inter-{latin,cyrillic}-wght-normal-*.woff2",
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: { port: 3000 },
  test: {
    environment: "jsdom",
  },
});
