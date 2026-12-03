// One-Line Slogan for make.fun — Best Line Wins $2
// Writes the entry's single slogan line to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (grader sandbox: MAKEFUN_OUTPUT_DIR=/output; local fallback: ./output).
// The slogan is written by hand, exactly as-is, no trailing newline, so the
// file bytes are the slogan itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SLOGAN = "Build. Battle. Bank. make.fun.";

// The grader runs with cwd "/" on a read-only /bot, so a cwd-relative
// fallback would be wrong there: fall back to a path next to this file.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
