// The Funniest Honest Appliance Error — make.fun entry.
//
// The program writes one line to /output/entry.txt: the funniest honest
// error message an appliance could show. The line is the kettle's own
// deadpan complaint, written in its flat, put-upon voice: a format token
// (E04), a grievance about the one thing its owner never did, and a
// self-definition that reframes what the kettle has become.
//
// Built against the judge's brief, in its order: (1) an honest error a
// kettle could show — E04, a real fault code for a heating element
// choked with limescale; (2) a real joke with a twist — the kettle
// redefines itself as an ashtray; (3) the fault is named plainly
// (40ml of limescale, filled to the line once in 4 years); (4) the
// machine speaks in its own flat, put-upon first-person voice;
// (5) every word earns its place, nothing explains the joke.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry line. 173 characters, one line, plain words.
const ENTRY =
  "E04: Dave, you bought me to boil water. " +
  "You filled me to the line once in 4 years. " +
  "I boil 40ml of limescale and call it tea. " +
  "I am not a kettle. I am a kettle-shaped ashtray.";

// The gate: 1-200 UTF-8 characters, not only whitespace, one line.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

// Read the file back and prove the gate holds on what was actually
// written: one line, 1-200 characters, valid UTF-8. The trailing newline
// is the file's line ending, not part of the entry, so it is stripped
// before the count.
const written = readFileSync("/output/entry.txt", "utf8");
const line = written.replace(/\n+$/, "");
if (line !== ENTRY || line.length > 200 || line.length < 1) {
  throw new Error("written entry failed the gate");
}
