import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const sourceRoot = path.resolve("images");
const outputRoot = path.resolve("public/images");
const supportedExtensions = new Set([".png", ".jpg", ".jpeg"]);
const quality = "80";

function walkFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      return walkFiles(fullPath);
    }

    return [fullPath];
  });
}

function ensureDir(directory) {
  fs.mkdirSync(directory, { recursive: true });
}

function toOutputPath(filePath) {
  const relativePath = path.relative(sourceRoot, filePath);
  const extension = path.extname(relativePath);

  return path.join(
    outputRoot,
    path.dirname(relativePath),
    `${path.basename(relativePath, extension)}.webp`,
  );
}

if (!fs.existsSync(sourceRoot)) {
  throw new Error(`No se encontro el directorio fuente: ${sourceRoot}`);
}

fs.rmSync(outputRoot, { recursive: true, force: true });
ensureDir(outputRoot);

const imageFiles = walkFiles(sourceRoot).filter((filePath) =>
  supportedExtensions.has(path.extname(filePath).toLowerCase()),
);

for (const imageFile of imageFiles) {
  const outputPath = toOutputPath(imageFile);

  ensureDir(path.dirname(outputPath));

  execFileSync(
    "cwebp",
    ["-q", quality, "-m", "6", "-mt", imageFile, "-o", outputPath],
    { stdio: "ignore" },
  );
}

console.log(`Optimized ${imageFiles.length} images into ${path.relative(process.cwd(), outputRoot)}.`);
