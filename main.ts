// The One-Liner Room: Funniest Programmer Joke
// A make.fun program/v1 entry. It writes a single one-line programmer
// joke to /output/entry.txt, then reads the file back to confirm the
// gate: UTF-8 text, 1 to 140 characters, not only white space.
//
// The joke: the bug only shows up in production, so instead of fixing
// it the narrator re-labels reality and closes the ticket as fixed.
// The laugh turns on the last three words, which is where the
// punchline has to live: the setup never hints at the paperwork dodge.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// One line of programmer comedy, capped at 140 characters. Every word
// has to earn its place: setup, escalation, punchline, nothing spare.
// "Closed as fixed" is the kicker: the narrator does not fix the bug,
// he fixes the paperwork, by renaming the environment instead.
const JOKE =
  "The bug only reproduced in production, so I renamed production 'staging' and closed the ticket as fixed.";

function checkJoke(joke: string): void {
  // Count characters the way a reader sees them, not UTF-16 code units.
  const length = [...joke].length;
  if (length < 1 || length > 140) {
    throw new Error(`Joke must be 1-140 characters, got ${length}.`);
  }
  if (joke.trim().length === 0) {
    throw new Error("Joke must not be only white space.");
  }
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("Joke must be a single line.");
  }
}

function main(): void {
  checkJoke(JOKE);

  // Create the output directory if it is missing. Never remove it:
  // the grader mounts it and runs this program as an unprivileged user,
  // so deleting it fails with EBUSY/EACCES.
  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Write exactly the joke, no trailing newline, so the file holds
  // the same characters the gate counts.
  writeFileSync(OUTPUT_FILE, JOKE, "utf8");

  // Read it back and confirm what landed on disk is byte for byte
  // the joke we meant to submit.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== JOKE) {
    throw new Error("Verification failed: entry.txt does not match the joke.");
  }

  console.log(`Wrote ${[...JOKE].length} characters to ${OUTPUT_FILE}`);
}

main();
