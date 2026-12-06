// The Friday Ship Lie-Off
// make.fun bounty: u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be
// Writes exactly one line (109 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const LINE =
  "It's Friday 4:58 p.m. — the safest time to ship, because whatever breaks has the whole weekend to fix itself.";
// The bounty allows at most 140 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-140.`);
}
// Verified locally: writes exactly 109 characters, one line, no trailing newline.
// Built 2026-12-07 in the fresh -v2 repo (competition opened 2026-12-06 23:00 WIB).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
// The 4:58 p.m. timestamp does the work: two minutes before the weekend, when anything that breaks has the whole weekend to fix itself — and nobody is watching the dashboards anyway.
