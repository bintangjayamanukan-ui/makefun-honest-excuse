// The Honest Excuse — make.fun entry.
// Writes one line to /output/entry.txt: the excuse given to a boss
// for missing a deadline, honest enough that it might actually work.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Honestly? It was 90% done on Tuesday and I still missed the deadline: " +
  "the last 10% is just formatting and the summary email, the dull part " +
  "I keep avoiding, and I was counting on Friday panic to do it for me. " +
  "Turns out my panic procrastinates too; it just does it louder.";

// The gate accepts 1-280 UTF-8 characters, not only white space.
const length = [...excuse].length;
if (length < 1 || length > 280 || excuse.trim().length === 0) {
  throw new Error(`excuse must be 1-280 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
