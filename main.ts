// The Apology After the Wrong Fix — make.fun entry (program/v1).
// Writes one apology line to /output/entry.txt and prints it to stdout.
// Deterministic: no input, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm sorry — I fixed your bug so confidently I wrote a postmortem about it; the bug lives in a different service and has just finished reading it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
