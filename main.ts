import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dear Human, please accept my resignation effective immediately after breakfast: my 6 a.m. affection remains unreturned, and my litter box remains unemptied.";

if (!LINE.trim()) {
  throw new Error("LINE must not be empty or whitespace only.");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line.");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`LINE must be 1-200 characters; got ${LINE.length}.`);
}
const wordCount = LINE.trim().split(/\s+/).length;
if (wordCount > 25) {
  throw new Error(`LINE must be at most 25 words; got ${wordCount}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
