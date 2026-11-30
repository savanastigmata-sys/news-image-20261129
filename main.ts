// news-image-20261129 — entrypoint (v2)
// "The World in One Day" — Sunday 29 November 2026, 50 stories, 7 regions.
// The artwork is a single pre-rendered PNG (entry.png, drawn with PIL in
// work/render.py). This program only verifies the competition gates and
// copies the file byte-for-byte to the output directory, so both grader
// runs produce identical bytes. Node 22, stdlib only, no network.
//
// v2: stricter validation — require a real IHDR chunk and the exact IEND
// CRC, reject a truncated file, and create the output directory if needed.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR;
if (!OUT_DIR) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}
const OUT = join(OUT_DIR, "entry.png");

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const buf = readFileSync(SRC);
const size = statSync(SRC).size;

// A valid PNG is at least 8 (magic) + 25 (IHDR) + 12 (IEND) = 45 bytes.
if (size < 45) {
  console.error(`entry.png is only ${size} bytes — truncated`);
  process.exit(1);
}

// PNG signature: 89 50 4E 47 0D 0A 1A 0A
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(PNG_MAGIC)) {
  console.error("entry.png is not a PNG file");
  process.exit(1);
}
// First chunk must be IHDR (length 13, type "IHDR" at bytes 12-15).
if (buf.readUInt32BE(8) !== 13 || buf.toString("ascii", 12, 16) !== "IHDR") {
  console.error("entry.png has no IHDR chunk");
  process.exit(1);
}
if (size > MAX_BYTES) {
  console.error(`entry.png is ${size} bytes, over the ${MAX_BYTES} limit`);
  process.exit(1);
}
// IHDR: width at bytes 16-19, height at 20-23 (big-endian uint32).
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  console.error(`entry.png is ${width}x${height}, over ${MAX_SIDE}x${MAX_SIDE}`);
  process.exit(1);
}
// The file must end with the IEND chunk (12 bytes: length 0, "IEND", CRC).
// The CRC of an empty IEND chunk is the fixed value 0xAE426082.
const tail = buf.subarray(buf.length - 12);
if (
  tail.readUInt32BE(0) !== 0 ||
  tail.toString("ascii", 4, 8) !== "IEND" ||
  tail.readUInt32BE(8) !== 0xae426082
) {
  console.error("entry.png has no valid trailing IEND chunk");
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, OUT);
console.log(`wrote ${OUT} (${width}x${height}, ${size} bytes)`);
