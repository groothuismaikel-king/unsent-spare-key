import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The unsent text: one sentence, 174 characters (gate: 1-240, verified
// locally against the competition gate before submission).
const text =
  "mara it's 2:14 a.m. and you're probably asleep, but your spare key is still on my ring after eleven months because giving it back means admitting i'm not coming home anymore.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
