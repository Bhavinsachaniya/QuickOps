import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOURCE_DIR = path.resolve(__dirname, "..", "public", "projects");
const OUTPUT_DIR = path.join(SOURCE_DIR, "optimized");

const TARGET_WIDTHS = [480, 640, 1024];
const SOURCE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp"]);
const FORMATS = [
  {
    extension: "avif",
    encode: (pipeline) => pipeline.avif({ quality: 60, effort: 4 }),
  },
  {
    extension: "webp",
    encode: (pipeline) => pipeline.webp({ quality: 82, effort: 4 }),
  },
];

async function fileIsUpToDate(outputPath, sourceMtimeMs) {
  try {
    const stat = await fs.stat(outputPath);
    return stat.mtimeMs >= sourceMtimeMs;
  } catch {
    return false;
  }
}

async function optimizeProjectImages() {
  const force = process.argv.includes("--force");
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const entries = await fs.readdir(SOURCE_DIR, { withFileTypes: true });
  const sourceFiles = entries
    .filter(
      (entry) =>
        entry.isFile() &&
        SOURCE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()),
    )
    .map((entry) => entry.name)
    .sort();

  const expectedOutputs = new Set();
  let generatedCount = 0;
  let skippedCount = 0;

  for (const fileName of sourceFiles) {
    const sourcePath = path.join(SOURCE_DIR, fileName);
    const sourceStat = await fs.stat(sourcePath);
    const slug = path.parse(fileName).name;

    for (const width of TARGET_WIDTHS) {
      for (const format of FORMATS) {
        const outputName = `${slug}-${width}w.${format.extension}`;
        const outputPath = path.join(OUTPUT_DIR, outputName);
        expectedOutputs.add(outputName);

        if (!force && (await fileIsUpToDate(outputPath, sourceStat.mtimeMs))) {
          skippedCount += 1;
          continue;
        }

        const resized = sharp(sourcePath).resize({
          width,
          withoutEnlargement: true,
        });
        await format.encode(resized).toFile(outputPath);
        generatedCount += 1;
      }
    }
  }

  const existingOutputs = await fs.readdir(OUTPUT_DIR, { withFileTypes: true });
  let removedCount = 0;
  for (const entry of existingOutputs) {
    if (entry.isFile() && !expectedOutputs.has(entry.name)) {
      await fs.unlink(path.join(OUTPUT_DIR, entry.name));
      removedCount += 1;
    }
  }

  console.log(
    `[optimize-project-images] sources=${sourceFiles.length} generated=${generatedCount} skipped=${skippedCount} removed=${removedCount}`,
  );
}

optimizeProjectImages().catch((error) => {
  console.error("[optimize-project-images] Failed to optimize images:", error);
  process.exitCode = 1;
});
