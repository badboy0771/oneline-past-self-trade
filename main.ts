// One Line to Your Past Self Before That Trade
// make.fun bounty: u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966
//
// This program writes exactly ONE line to /output/entry.txt: the warning
// the entrant wishes they could send back to themselves moments before
// one specific trade they regret.
//
// The trade: a 25x leveraged PEPE long, opened at 3:12 a.m. with next
// month's rent money, at $0.000012 — liquidated at $0.0000114 before the
// 7 a.m. alarm. The line is addressed to past-me, names the coin, the
// leverage, the entry price, the liquidation price, the hour, and the
// rent money — everything that makes it a real trade instead of advice.
//
// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters, not
// only whitespace, exactly one line, no explanation attached.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry. One line, English, deterministic — the same bytes every run.
const ENTRY =
  "Past me, that 25x PEPE long at $0.000012 you open at 3:12 a.m. with next month's rent liquidates at $0.0000114 before your 7 a.m. alarm — close the app and sleep.";

// Gate check, done locally before writing so a bad line never ships.
function validate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry is ${line.length} chars, must be 1-280`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back what was written and confirm it is byte-for-byte the entry:
// the judge only ever sees entry.txt, so the file on disk is the entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry line");
}
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
