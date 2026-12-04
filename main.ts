// Entry for make.fun competition
// u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16
// Writes a single apology line to the output entry.txt.
// Deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I fixed the bug so confidently I never once checked whether it was actually your bug.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
