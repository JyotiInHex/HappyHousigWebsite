import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("public");
const imageExtensions = new Set([
  ".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".tif", ".tiff",
  ".ico", ".avif", ".svg",
]);

const signatures = {
  ".png": (b) => b.length >= 8 && b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])),
  ".jpg": (b) => b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  ".jpeg": (b) => b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  ".gif": (b) => b.subarray(0, 6).toString("ascii").match(/^GIF8[79]a$/) !== null,
  ".webp": (b) => b.length >= 12 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP",
  ".bmp": (b) => b.length >= 2 && b.toString("ascii", 0, 2) === "BM",
  ".ico": (b) => b.length >= 4 && b[0] === 0 && b[1] === 0 && b[2] === 1 && b[3] === 0,
  ".avif": (b) => b.length >= 12 && b.toString("ascii", 4, 8) === "ftyp" && /avif|avis/.test(b.toString("ascii", 8, 16)),
};

async function walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else if (entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase())) files.push(fullPath);
  }
  return files;
}

const files = await walk(root);
const failures = [];

for (const file of files) {
  const relative = path.relative(process.cwd(), file).replaceAll(path.sep, "/");
  const fileStat = await stat(file);
  const buffer = await readFile(file);
  const header = buffer.subarray(0, 256).toString("utf8");
  const extension = path.extname(file).toLowerCase();

  if (header.startsWith("version https://git-lfs.github.com/spec/v1")) {
    failures.push(`${relative}: Git LFS pointer found instead of the actual image.`);
    continue;
  }

  if (fileStat.size < 16) {
    failures.push(`${relative}: file is too small to be a valid image (${fileStat.size} bytes).`);
    continue;
  }

  if (extension === ".svg") {
    if (!/^\uFEFF?\s*(?:<\?xml[^>]*>\s*)?(?:<!--[^]*?-->\s*)*<svg\b/i.test(header)) {
      failures.push(`${relative}: SVG signature not detected.`);
    }
    continue;
  }

  const validate = signatures[extension];
  if (validate && !validate(buffer)) {
    failures.push(`${relative}: file extension .${extension.slice(1)} does not match its binary signature.`);
  }
}

if (failures.length) {
  console.error("\nPublic image validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  console.error("\nRestore the original image binaries and commit them as normal Git files (not Git LFS pointers).");
  process.exit(1);
}

console.log(`Public image validation passed (${files.length} image file(s) checked).`);
