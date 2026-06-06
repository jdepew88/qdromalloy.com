import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(import.meta.url), "..", "..");
const DIST = join(ROOT, "dist");

async function listCssAssets(dir) {
  const astroDir = join(dir, "_astro");
  let files = [];

  try {
    const entries = await readdir(astroDir);
    files = entries.filter((name) => name.endsWith(".css"));
  } catch {
    // No _astro directory — expected when CSS is inlined.
  }

  return files;
}

async function main() {
  const cssAssets = await listCssAssets(DIST);
  const indexHtml = await readFile(join(DIST, "index.html"), "utf8");

  if (cssAssets.length > 0) {
    console.error("Build verification failed: external CSS assets found:", cssAssets.join(", "));
    process.exit(1);
  }

  if (/rel="stylesheet"/i.test(indexHtml)) {
    console.error("Build verification failed: index.html still links an external stylesheet.");
    process.exit(1);
  }

  if (!/<style/i.test(indexHtml)) {
    console.error("Build verification failed: index.html is missing inlined CSS.");
    process.exit(1);
  }

  if (!/rel="preload"[^>]+hero-bokeh\.avif[^>]+fetchpriority="high"/i.test(indexHtml)) {
    console.error("Build verification failed: hero AVIF preload is missing fetchpriority=\"high\".");
    process.exit(1);
  }

  console.log("Build verification passed: CSS inlined, no render-blocking stylesheet, LCP preload configured.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
