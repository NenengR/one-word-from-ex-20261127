// One Word From Your Ex (u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
// The program writes exactly one word to /output/entry.txt:
// the word my ex would use to describe me.
import { mkdirSync, writeFileSync } from "node:fs";

// Chosen over "unforgettable" (flatters, does not sting) and "exhausting"
// (a complaint, not a confession): forgettable stings because it is true.
const WORD = "forgettable"; // 11 characters, within the 1-24 gate

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`Wrote ${WORD.length}-character entry: ${WORD}`);
