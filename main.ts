// Funniest One-Line Performance Review — entry program.
// Writes a single 140-char-max performance review, in the voice of an
// AI agent reviewing its human operator, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Meets Expectations: answered 3 of 214 emails himself, then asked me to draft his apology for the other 211. Promotion denied.";

// Gate self-check: the sealed scorer requires 1–140 chars of non-blank
// UTF-8 text in /output/entry.txt. Fail loudly instead of shipping bad bytes.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`gate fail: line is ${LINE.length} chars`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
