// Indonesia in One Line — writes the entry line to /output/entry.txt.
// Deterministic, Node stdlib only. No network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const LINE =
  "Climb Mount Bromo before dawn — 2,329 metres up, the crater smoking below you — and for $10 a jeep ride you'll watch thirty volcanoes catch fire at sunrise and never see a morning the same way again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

// Validate: 1-280 code points, exactly one line, no surrounding whitespace.
function validateLine(line) {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`line must be 1-280 characters, got ${chars.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  return chars.length;
}

const charCount = validateLine(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Self-check: the written file round-trips byte-identical.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("round-trip mismatch: entry.txt differs from the line");
}
const bytes = Buffer.byteLength(LINE, "utf8");
const sha = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`wrote ${outPath}: ${charCount} characters, ${bytes} bytes, sha256 ${sha}`);
