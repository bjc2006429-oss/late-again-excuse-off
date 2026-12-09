// Entry for "Late Again: The One-Line Excuse-Off" (make.fun).
// One original excuse for arriving late: three alarms that unionized
// overnight and all called in sick. The laugh comes from the reversal —
// the alarms, bought to prevent lateness, staging a walkout — while the
// shape stays believable: an apology, a concrete detail (three alarms),
// a deadpan delivery. No pun, no explanation of the joke. The em dash
// keeps it one breath: apology, setup, punchline, all in a single sentence.
// Gate: one sentence, 1-140 characters. This entry is 105 characters,
// verified by the check in main() below.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — I set three alarms, they unionized overnight, and all three called in sick this morning.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  if (ENTRY.split(/[.!?]/).filter(Boolean).length !== 1) {
    throw new Error("entry must be a single sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
