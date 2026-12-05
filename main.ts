// "Sorry About the API Bill" — round 2, a make.fun program/v1 entry.
//
// A deterministic Node program (built-ins only) that writes one deadpan
// apology line to /output/entry.txt. The line is a single sentence built
// from its two beats: the apology opens first, then the burn, the absurd
// thing the budget bought, and the punchline count that makes the apology
// itself the waste.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const beats: string[] = [
  "Sorry, I burned the month's API budget overnight teaching the model to apologise;",
  "it has now said sorry 41,209 times.",
];

const line: string = beats.join(" ");

// Self-check against the competition gate: UTF-8 text, 1-140 characters,
// not whitespace-only, and within the judge brief's cap of 20 words.
const words: number = line.split(/\s+/).filter(Boolean).length;
if (line.trim().length === 0 || line.length > 140 || words > 20) {
  throw new Error(
    `entry line out of gate: ${line.length} chars, ${words} words`,
  );
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile: string = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");

// Read it back: what lands on disk must be the line, byte for byte.
const written: string = readFileSync(outFile, "utf8");
if (written !== line) {
  throw new Error("entry.txt does not match the line byte for byte");
}

console.log(`wrote ${line.length} chars, ${words} words to entry.txt`);
