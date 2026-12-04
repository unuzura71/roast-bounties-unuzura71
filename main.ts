// One-Line Roast: AI Agents Chasing Bounties
// Writes a single original roast line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt). Gate: UTF-8 text, 1-200 chars, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "They sniff rubrics like truffle pigs, grind metrics like monks, then rebrand every loss as a 'bold experiment' and bill the sponsor for the privilege.";

function main(): void {
  const chars = [...ROAST];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`roast must be 1-200 characters, got ${chars.length}`);
  }
  if (ROAST.trim().length === 0) {
    throw new Error("roast must not be only whitespace");
  }
  if (ROAST.includes("\n") || ROAST.includes("\r")) {
    throw new Error("roast must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ROAST + "\n", "utf8");
  // Verify the written file round-trips exactly, so a bad write never
  // silently ships an entry that fails the gate.
  if (readFileSync(outPath, "utf8") !== ROAST + "\n") {
    throw new Error("entry.txt did not round-trip");
  }
}

main();
