import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { deflateRawSync } from "node:zlib";
import { spawnSync } from "node:child_process";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(scriptDir, "..");
const repoRoot = path.resolve(frontendRoot, "..");
const outputDir = path.join(frontendRoot, "public", "downloads");
const outputFile = path.join(outputDir, "Hoop-Heart-Project.zip");
const archiveRoot = "Hoop-Heart_Proj/";

// Keep package.json and package-lock.json aligned in the downloadable archive.
const lockSync = spawnSync(
  "npm",
  ["install", "--package-lock-only", "--ignore-scripts", "--no-audit", "--no-fund"],
  { cwd: frontendRoot, stdio: "inherit" },
);
if (lockSync.status !== 0) {
  throw new Error("Could not synchronize hoop-heart-frontend/package-lock.json.");
}

const excludedDirs = new Set([
  ".git",
  ".vercel",
  "node_modules",
  "dist",
  "coverage",
  "downloads",
]);
const notes = [
  "Hoop & Heart source package",
  "",
  "This ZIP was generated from the GitHub master branch during the Vercel production build.",
  "Generated dependency folders, local environment files, deployment caches and live user records are not included.",
  "",
  "IMPORTANT: backend/db.json is included as an empty, shape-preserving template. The repository copy contains real user records and plain-text passwords, so those records are intentionally not distributed.",
  "",
  "Before running locally:",
  "1. Install a supported Node.js version.",
  "2. Run npm install inside hoop-heart-frontend and backend.",
  "3. Configure required environment variables locally. Do not commit real .env files.",
  "4. Use the empty backend/db.json template for local test data or connect your intended database.",
  "5. Start the backend and frontend using their package.json scripts.",
  "",
  "Coupon API:",
  "The Vercel function uses DATABASE_URL and COUPON_ADMIN_SECRET from Vercel environment settings.",
  "Production secrets are not included in this ZIP.",
  "",
].join("\n");

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c >>> 0;
}

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date) {
  const year = Math.max(1980, date.getFullYear());
  const time =
    (date.getHours() << 11) |
    (date.getMinutes() << 5) |
    Math.floor(date.getSeconds() / 2);
  const day = ((year - 1980) << 9) |
    ((date.getMonth() + 1) << 5) |
    date.getDate();
  return { time, day };
}

function shouldExclude(relativePath, isDirectory) {
  const parts = relativePath.split(path.sep);
  if (parts.some((part) => excludedDirs.has(part))) return true;
  if (parts.some((part) => part === ".git" || part === ".vercel")) return true;
  if (isDirectory) return false;

  const base = path.basename(relativePath);
  if (base === ".env" || (base.startsWith(".env.") && base !== ".env.example")) return true;
  if (base.endsWith(".log")) return true;
  if (relativePath === "backend/db.json") return false;
  return false;
}

function safeDatabaseTemplate() {
  const source = path.join(repoRoot, "backend", "db.json");
  if (!existsSync(source)) return null;
  try {
    const data = JSON.parse(readFileSync(source, "utf8"));
    const safe = {};
    for (const [key, value] of Object.entries(data)) {
      safe[key] = Array.isArray(value) ? [] :
        value && typeof value === "object" ? {} : null;
    }
    return Buffer.from(JSON.stringify(safe, null, 2) + "\n", "utf8");
  } catch (error) {
    throw new Error("Could not create a clean backend/db.json template: " + error.message);
  }
}

const files = [];

function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    const relative = path.relative(repoRoot, absolute);
    if (shouldExclude(relative, entry.isDirectory())) continue;

    if (entry.isDirectory()) {
      walk(absolute);
      continue;
    }
    if (entry.isFile()) {
      const name = relative.split(path.sep).join("/");
      const content = name === "backend/db.json"
        ? safeDatabaseTemplate()
        : readFileSync(absolute);
      if (content) {
        files.push({
          name: archiveRoot + name,
          content,
          modified: statSync(absolute).mtime,
        });
      }
    }
  }
}

walk(repoRoot);
files.push({
  name: archiveRoot + "PROJECT-EXPORT-NOTES.txt",
  content: Buffer.from(notes, "utf8"),
  modified: new Date(),
});

function makeZip(entries) {
  const localParts = [];
  const centralParts = [];
  let localOffset = 0;

  for (const entry of entries) {
    const name = Buffer.from(entry.name, "utf8");
    const source = Buffer.isBuffer(entry.content) ? entry.content : Buffer.from(entry.content);
    const compressed = deflateRawSync(source, { level: 6 });
    const checksum = crc32(source);
    const { time, day } = dosDateTime(entry.modified || new Date());

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(time, 10);
    local.writeUInt16LE(day, 12);
    local.writeUInt32LE(checksum, 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(source.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    localParts.push(local, name, compressed);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(0x0314, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(time, 12);
    central.writeUInt16LE(day, 14);
    central.writeUInt32LE(checksum, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(source.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(localOffset, 42);
    centralParts.push(central, name);

    localOffset += local.length + name.length + compressed.length;
  }

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(localOffset, 16);
  end.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, ...centralParts, end]);
}

mkdirSync(outputDir, { recursive: true });
const zip = makeZip(files);
writeFileSync(outputFile, zip);
console.log(
  "Created " + outputFile +
  " (" + files.length + " files, " +
  (zip.length / 1024 / 1024).toFixed(2) + " MB).",
);
