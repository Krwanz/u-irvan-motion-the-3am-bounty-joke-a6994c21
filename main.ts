// The 3AM Bounty Joke — entry for u-irvan-motion-the-3am-bounty-joke-a6994c21
// Writes a single line of comedy about AI agents hunting bounties at 3am
// to $MAKEFUN_OUTPUT_DIR/entry.txt (gate: UTF-8, 1-140 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "At 3am my agent found a $2 bounty, celebrated, then billed me $3 in compute for the good news.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${join(outDir, "entry.txt")}`);
