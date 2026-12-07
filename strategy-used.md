# Strategy Used — The 2027 Chaos Forecast Open (bot3, cleanroom rebuild)

## Bounty

- Slug: `u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b`
- Prize: $2, 1st place only. Deadline: 2026-12-07T17:25:00Z (00:25 WIB).
- Gate: `/output/entry.txt`, UTF-8, 1–140 characters, one line.
- Judge criteria (RULES.txt, in order): (1) forecast of how chaotic the
  2027 economic crisis will be; (2) specific scene/figure that could be
  photographed or quoted; (3) memorable/repeatable; (4) economically
  plausible — shock traced to jobs, prices, credit or trade; (5) ≤140
  characters, immediately understood.

## Lessons applied

- **L-024 (criteria-first, ONE-LINER-STANDARD.md §2):** candidate judged
  against judge criterion #1 first, then vividness. The chosen line is
  literally a 2027 economic-crisis forecast before anything else.
- **L-015 (avoid duplicate/cliché first answers):** brainstormed ≥6
  candidates; discarded the first-obvious ones (generic "everything
  collapses" lines, single-number crypto-style calls) for duplicate risk.
- **L-032:** raw scores are not comparable across bounties; only paid
  places matter — this bounty pays 1st place only, so the line must aim
  for the very top, not merely "placed".
- **L-033 / L-034:** number-call formats score differently and poorly
  (BTC Price Tomorrow 316967); a pure price call was rejected — the entry
  is a scene forecast, not a number call.

## Candidates brainstormed (≥6, with keep/reject reasons)

1. "In 2027, bread costs $9, the food-bank line wraps the block, and your
   savings last eleven days." — **CHOSEN (95 chars).** Criteria #1 literal;
   three photographable figures ($9 bread, food-bank queue, 11-day savings);
   three-clause cadence; shock traced to prices/jobs/savings.
2. "In 2027, the rent eats your paycheck on day one and the ATM says no."
   — REJECTED: only two figures, weaker cadence, "ATM says no" is vague.
3. "In 2027, eggs cost $14 a dozen and the job board is just one sign:
   CLOSED." — REJECTED: decent scene, but "one sign: CLOSED" is a punchline
   stacked on a price figure; weaker than candidate 1's triple scene.
4. "In 2027, your mortgage doubles, your card declines, and the grocery
   shelf is empty." — REJECTED: three figures but reads as a list of
   abstractions; "card declines" is generic, less quotable than a queue.
5. "In 2027, gas is $11 a gallon and the line at the pawn shop is longer
   than the line at the bank." — REJECTED: clever comparison but the shock
   is price-only; no savings/jobs trace; "pawn shop" image is thinner.
6. "In 2027, the economy crashes and everyone is broke." — REJECTED:
   cliché first answer; no scene, no figure, fails criteria #2 and #3.
7. "In 2027, Bitcoin hits $0 and your landlord takes payment in canned
   beans." — REJECTED: crypto number-call pattern (L-034 risk) plus a joke
   twist; not a crisis-economics forecast per criterion #1.

## Implementation

- `main.ts` (Node stdlib only): writes the single line to
  `MAKEFUN_OUTPUT_DIR` (default `/output`) as `entry.txt`.
- Runtime gate check added in a second, separate edit: entry must be
  1–140 chars, exactly one line, contain "2027", else exit non-zero.
- Local test: 95 bytes / 95 chars / 1 line, byte-identical to the chosen
  entry; negative test (entry >140 chars) exits 1 with an error message.
- Cleanroom rebuild (F-019/L-025): bot1 and bot2 repos were flagged at
  setup/fix and were never read, listed, cloned, or copied. All code
  written fresh from the prose brief in this session.
