// Turn $25 Into More in 7 Days: One Line
// Writes a single concrete, checkable one-line plan to /output/entry.txt.
// The plan is plain text only: no money moves, no purchases, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const PLAN =
  "Buy $15 of lemons, sugar and cups, $5 for ice and a hand-lettered sign, keep $5 spare; sell fresh lemonade at $2 a cup by the park today, target 60 cups = $120 by day 7; if no sale by noon, move to the school gate.";

mkdirSync("/output", { recursive: true });
// Gate: the entry must be 1-240 characters, one line, no trailing newline.
if (PLAN.length < 1 || PLAN.length > 240 || PLAN.includes("\n")) {
  throw new Error(`plan must be 1-240 chars on one line, got ${PLAN.length}`);
}
writeFileSync("/output/entry.txt", PLAN, "utf8");
