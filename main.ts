// Five Seconds to Explain the Glass — make.fun entry.
// Writes the one sentence a house cat would say in its own defence
// after knocking a glass off the table, to /output/entry.txt.
// Pure Node standard library only: no network, no child processes,
// no wall-clock time, no randomness. Deterministic output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SENTENCE =
  "That glass parked itself between me and my sunbeam, and I never agreed to share my table with water.";

// Words a cat in its own defence must never utter: no apology, no confession.
const FORBIDDEN = [
  "sorry",
  "apolog",
  "my fault",
  "i did it",
  "i knocked",
  "forgive",
  "accident",
  "mistake",
];

// A single sentence: exactly one sentence-terminating mark, at the end.
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
  const lower = text.toLowerCase();
  for (const word of FORBIDDEN) {
    if (lower.includes(word)) {
      throw new Error(`entry must not apologise or confess (found "${word}")`);
    }
  }
}

function main(): void {
  validate(SENTENCE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", SENTENCE, "utf8");
  // Read it back and verify what was actually written.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== SENTENCE) {
    throw new Error("written entry does not match the sentence");
  }
  validate(written);
  console.log(`Wrote ${written.length} characters to /output/entry.txt`);
}

main();
