// One Line to Your Younger Self — make.fun entry.
// Reads the single line from one-line.txt and writes it to
// /output/entry.txt, where the sealed scorer reads it.
// Gate (competition.yaml / RULES.txt): /output/entry.txt must be UTF-8
// text of 1-200 characters, not only whitespace, a single line. The
// trailing newline below is the file's line terminator; the scorer
// reads the line itself, and the read-back check below verifies the
// written line matches one-line.txt exactly after trimming.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "one-line.txt");
const raw = readFileSync(sourcePath, "utf8");
const line = raw.trim();

// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only whitespace, a single line.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing space");
}
if (!/[.!?]$/.test(line)) {
  throw new Error("entry must end with terminal punctuation");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, line + "\n", "utf8");

// Read it back: what lands on disk must be exactly the line we wrote.
const written = readFileSync(target, "utf8").trim();
if (written !== line) {
  throw new Error("entry.txt does not match one-line.txt");
}

console.log(line);
