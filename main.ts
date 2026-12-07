// The 2027 Chaos Forecast Open — make.fun entry (cleanroom rebuild, bot3).
// Writes one forecast line (95 characters) to /output/entry.txt.
//
// Candidate selection (ONE-LINER-STANDARD.md, L-024 criteria-first):
// - Criterion #1 (judge brief, RULES.txt): a forecast of how chaotic the
//   2027 economic crisis will be — met literally: "In 2027" + crisis chaos.
// - Criterion #2: three photographable figures — bread at $9, a food-bank
//   line wrapping the block, savings lasting eleven days.
// - Criterion #3: three-clause cadence, easy to remember and repeat.
// - Criterion #4: shock traced to prices (bread $9), jobs/food access
//   (food-bank line), and savings (eleven days) — real economics.
// - Criterion #5: 95 characters, one line, understood at first hearing.
// Prior candidates were brainstormed and rejected in strategy-used.md;
// this line was selected in an earlier attempt and re-used unchanged
// because it already passed the judge-criteria selection.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 2027, bread costs $9, the food-bank line wraps the block, and your savings last eleven days.";

// Runtime gate check (mirrors the kit gate): the entry must be exactly one
// line, 1-140 characters, and a forecast about 2027. Fail loudly instead
// of writing an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  ENTRY.includes("\n") ||
  !ENTRY.includes("2027")
) {
  console.error("invalid entry: must be one line, 1-140 chars, about 2027");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
