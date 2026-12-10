// Sauvage at Home: One DIY Recipe — v2 entrypoint.
// Reads the locked recipe text from entry.txt (same directory as this
// file) and writes it byte-for-byte to /output/entry.txt, so the grader
// reproduces the exact submitted text. No output directory is ever
// removed; only the single output file is written.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const recipe = readFileSync(join(here, "entry.txt"), "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");

console.log(`Wrote /output/entry.txt (${recipe.length} characters).`);
