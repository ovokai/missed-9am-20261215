// Missed the 9 AM Call? Best One-Line Excuse Wins
// Writes one believable, funny excuse line to entry.txt in the output dir.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// The excuse: specific, lived-in, no alarm-clock or traffic cliché.
// The 8:55 detail pins it to this morning; the shoe walking out the door
// is the punch, delivered inside the line with no explanation bolted on.
const excuse =
  "Sorry — my toddler hid my phone in her shoe at 8:55, then wore that shoe to nursery.";

// Gate guard: the sealed scorer wants 1–120 UTF-8 characters, one line.
if (excuse.length < 1 || excuse.length > 120 || excuse.includes("\n")) {
  throw new Error(`excuse out of bounds: ${excuse.length} chars`);
}

mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, excuse + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(excuse);
