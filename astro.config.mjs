// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://qdromalloy.com",
  output: "static",
  prefetch: false,
  compressHTML: true,
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
