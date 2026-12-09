// A Dog's One-Line Yelp Review — entry program.
//
// Writes the dog's one-line review of the cheese that hit the floor
// to /output/entry.txt, exactly as-is, with no trailing newline.
// The review must stay within the competition's 1-200 character gate,
// so the program refuses to write anything longer than 200 characters
// (and, by construction, never an empty or whitespace-only line either).

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star for the cheese that fell on the floor, the good cheese I waited all dinner for, because the cat got there first. I smelled it. I lost it. The floor owes me a refund.";

const MAX_CHARS = 200;

if (REVIEW.length > MAX_CHARS) {
  throw new Error(
    `Review is ${REVIEW.length} characters, over the ${MAX_CHARS} limit.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
