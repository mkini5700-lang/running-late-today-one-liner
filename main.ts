// The Funniest Reason You Are Running Late Today.
//
// Internal round-robin winner (7-0 against seven other angles, see
// TOURNAMENT.md), then genuinely revised before entry:
//   - "chased it" became "followed it": chasing is frantic and expected,
//     following is deadpan — the speaker treats a pigeon like a suspect
//     under surveillance, which makes "out of principle" land harder;
//   - the colon became an em dash and a comma was added before "and",
//     giving the excuse the rhythm of something said slightly out of
//     breath at a doorway.
// The theft is small, the response is wildly disproportionate, and the
// last three words reframe the whole delay as a matter of honour.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Three beats: the apology, the tiny crime, the disproportionate pursuit.
const beats: string[] = [
  "Sorry I'm late —",
  "a pigeon stole my croissant,",
  "and I followed it three blocks out of principle.",
];

const entry = beats.join(" ");

if (beats.some((beat) => beat.trim().length === 0)) {
  throw new Error("every beat must be non-empty");
}
if (entry.trim().length < 1 || entry.includes("\n") || entry.length > 200) {
  throw new Error(`entry must be one line of 1-200 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry + "\n") {
  throw new Error("written entry does not match the validated line");
}
