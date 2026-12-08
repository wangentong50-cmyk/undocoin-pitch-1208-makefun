// One-Line Memecoin Pitch — make.fun entry.
// My angle: an invented coin whose utility is one on-chain undo, pitched
// straight-faced with the catch that you must own the bad trade first.
// Writes one original line (1-160 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `UndoCoin ($CTRLZ) gives every holder one on-chain undo per bad decision, redeemable only after publicly admitting the trade was theirs.`;

// Local gate check before writing: the rules want a single line of
// 1-160 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-160`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

// The pitch must name the coin, the ticker and the catch.
for (const required of ["UndoCoin", "$CTRLZ", "publicly admitting"]) {
  if (!LINE.includes(required)) throw new Error(`pitch is missing ${required}`);
}
console.log("Pitch check passed: coin, ticker, catch all named.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: invented coin, straight face, inside the 160-char gate.
