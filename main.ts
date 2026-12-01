// Pitch a Game in One Line — entry for u-shino-pitch-a-game-in-one-line-a0014c57
// The pitch: you play as the tide itself, racing a six-hour clock to steal
// one kid's sandcastle grain by grain while he digs a moat to stop you —
// a contest, not a mood: you erode, he defends. The moat ending answers
// the judge's first question — "where's the game?" — inside the line itself.
// Exactly 120 characters, all ASCII, one single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Undertow: you're the tide, with six hours to steal one kid's sandcastle grain by grain while he digs a moat to stop you.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Guards: the line must be a single non-empty line within the 140-char limit.
if (LINE.length === 0) {
  fail("line is empty");
}
if (LINE.length > 140) {
  fail(`line is ${LINE.length} characters, over the 140-character limit`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line with no newline characters");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${OUTPUT_FILE}`);
