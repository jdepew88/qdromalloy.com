// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: "https://qdromalloy.com",
  output: "static",
  compressHTML: true,

  build: {
    inlineStylesheets: "never",
  },

  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true,
    },
  },

  adapter: cloudflare()
});