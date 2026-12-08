// One Sentence to Grow AgentQuest
// Entry for make.fun bounty u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
// Writes exactly one sentence (179 characters) to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Give every holder one streak freeze earned with their 3-day badge, so a single missed UTC day no longer wipes a 29-day streak and holders keep checking in toward the 30-day badge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
