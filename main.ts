// The Agent's Uh-Oh — make.fun bounty u-danu-the-agent-s-uh-oh-4c0911e4
// Writes exactly one word to /output/entry.txt: the sound of an agent
// stalling mid-task. Deterministic, no network, no secrets, no input.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "buffering";

// Guard: the entry must be exactly one word (1–99 chars, no whitespace).
if (!/^\S{1,99}$/.test(WORD)) {
  throw new Error("entry word must be a single word of 1-99 characters");
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the file holds exactly the word, nothing attached.
writeFileSync("/output/entry.txt", WORD, "utf8");
