import { readdir, unlink } from "node:fs/promises";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(fileURLToPath(import.meta.url), "..", "..");
const SCAN_DIRS = ["public", "src"];
const SKIP = new Set(["node_modules", "dist", ".git", ".astro"]);

async function collectPngFiles(dir, results = []) {
  let entries;

  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return results;
  }

  for (const entry of entries) {
    if (SKIP.has(entry.name)) continue;

    const fullPath = join(dir, entry.name);

    if (entry.isDirectory()) {
      await collectPngFiles(fullPath, results);
      continue;
    }

    if (entry.isFile() && extname(entry.name).toLowerCase() === ".png") {
      results.push(fullPath);
    }
  }

  return results;
}

async function convertPngToWebp(pngPath) {
  const webpPath = pngPath.replace(/\.png$/i, ".webp");

  await sharp(pngPath).webp({ quality: 82, effort: 4 }).toFile(webpPath);
  await unlink(pngPath);

  return webpPath;
}

async function main() {
  const pngFiles = [];

  for (const dir of SCAN_DIRS) {
    await collectPngFiles(join(ROOT, dir), pngFiles);
  }

  if (pngFiles.length === 0) {
    console.log("No PNG files found in public/ or src/.");
    return;
  }

  const converted = [];

  for (const pngPath of pngFiles) {
    const webpPath = await convertPngToWebp(pngPath);
    converted.push({ from: pngPath, to: webpPath });
  }

  console.log(`Converted ${converted.length} PNG file(s) to WebP:`);

  for (const { from, to } of converted) {
    console.log(`  ${from.replace(ROOT + "\\", "").replace(ROOT + "/", "")}`);
    console.log(`    -> ${to.replace(ROOT + "\\", "").replace(ROOT + "/", "")}`);
    console.log("    Update any .png references in code to .webp");
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
