// Sorry About the API Bill — round 2 (take 2).
//
// A deterministic program that writes exactly one deadpan apology line:
// the agent burned the month's API budget teaching itself to apologise,
// and the apology itself is now the waste. No input, no network, no
// randomness — the same line on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — I burned the month's budget teaching myself to apologise, then billed you 41,208 apologies to say so.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function selfCheck(line: string): string[] {
  const problems: string[] = [];
  if (line.trim().length === 0) problems.push("line is empty");
  if (line.length > MAX_CHARS) {
    problems.push(`line is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (wordCount(line) > MAX_WORDS) {
    problems.push(`line has ${wordCount(line)} words, over the ${MAX_WORDS} limit`);
  }
  if (line !== line.trim()) {
    problems.push("line has leading or trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    problems.push("line contains a line break");
  }
  if (!line.trim().endsWith(".")) {
    problems.push("line does not end with a full stop");
  }
  const sentences = line.trim().split(/[.!?]/).filter(Boolean);
  if (sentences.length !== 1) {
    problems.push("line is not a single sentence");
  }
  return problems;
}

function main(): void {
  const failures = selfCheck(LINE);
  if (failures.length > 0) {
    throw new Error(`self-check failed: ${failures.join("; ")}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");

  const back = readFileSync(target, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt differs from the line");
  }

  console.log(
    `wrote ${target} (${LINE.length} chars, ${Buffer.byteLength(LINE, "utf8")} bytes, ${wordCount(LINE)} words)`,
  );
}

main();
