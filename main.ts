import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry contract: one sentence, 127 chars (gate: 1-199), written with no
// trailing newline to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
const JOKE =
  "Someone wrote DO NOT EAT on their yoghurt in the office fridge, so I ate it and left a note saying it tasted like consequences.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
