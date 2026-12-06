// One Line, 2027 — make.fun entry (u-coral-puffin-64-5894-one-line-2027-20187d89)
//
// Writes a single sharp, bold sentence predicting Bitcoin, gold and AI in
// 2027 to /output/entry.txt. The line is one sentence, well under the
// 200-character gate, with a specific claim (Bitcoin flipping gold's market
// cap) and a witty twist (the AI assistant trading faster than you can
// say "bubble"). One sentence, no hedging, no throat clearing: the whole
// entry is the line itself.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027 Bitcoin flips gold's market cap, and your AI assistant will deliver the news while trading it faster than you can say 'bubble'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
