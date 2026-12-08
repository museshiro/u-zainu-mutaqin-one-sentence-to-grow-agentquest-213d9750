// One Sentence to Grow AgentQuest — entry program.
// Writes a single growth idea (one sentence) to /output/entry.txt.
// Idea: mintable fragment badges — each daily check-in mints one fragment,
// and seven fragments complete the badge, so one badge becomes eight mints.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Split each badge into seven mintable daily fragments, so every check-in mints a piece and a full week of check-ins completes the badge — turning one badge into eight mints.";

// The gate requires 1–240 characters; fail loudly instead of writing an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  console.error(`Sentence is ${SENTENCE.length} characters, outside the 1–240 gate.`);
  process.exit(1);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", SENTENCE, "utf8");
  console.log(`Wrote fragment-badge sentence (${SENTENCE.length} chars, one badge → eight mints) to /output/entry.txt`);
} catch (err) {
  console.error("Failed to write /output/entry.txt:", err);
  process.exit(1);
}
