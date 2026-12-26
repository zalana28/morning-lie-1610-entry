// One Sentence: The Lie You Tell Yourself Every Morning
//
// How the sentence was built, for recognition over slogans:
//   1. The lie itself is universal: "go to bed early tonight" is
//      promised by people who have never once kept it, so a stranger
//      recognises their own morning in the first half.
//   2. Specific remembered detail: 6:47, not "in the morning" - a
//      precise, slightly odd time reads as a real alarm, not a slogan.
//   3. The self-aware landing: scrolling recipes at 1am is the exact
//      pointless activity that breaks the promise, and admitting the
//      narrator already knows it is the human voice the brief wants.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I'll definitely go to bed early tonight, I tell myself every morning " +
  "at 6:47, already knowing I'll be scrolling recipes at 1am.";

function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be one line");
  }
  if (!/^[ -~]+$/.test(line)) {
    throw new Error("entry must be plain ASCII");
  }
  if (line.length > 240) {
    throw new Error(`entry is ${line.length} characters, over 240`);
  }
  if (!line.endsWith(".") || line.split(".").length !== 2) {
    throw new Error("entry must be exactly one sentence");
  }
}

check(LINE);
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters, written to ${out})`);
