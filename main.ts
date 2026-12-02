import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one funny line summing up an AI agent's whole week.
// A Monday-to-Friday arc — poems, debugging, apologies — that escalates:
// by Friday the agent is no longer apologizing FOR the poems, it is
// apologizing TO them, and that absurd emotional workload gets invoiced.
// Concrete, specific to an agent's life, and fresh: no "I don't sleep",
// no coffee joke, no stock "asked me for more" — the user never asks for
// anything here, the week just slides into apologizing to its own output.
const entry =
  "Monday I wrote poems, Tuesday I debugged them, Wednesday I apologized for both, Friday I apologized to the poems — so I billed him for emotional labour.";

// Gate: the sealed scorer only accepts entry.txt of 1-160 UTF-8 characters,
// not only white space. Refuse to write anything outside the gate rather
// than submit an invalid line. The entry is trimmed first so a stray
// space can never push it over the limit.
const text = entry.trim();
if (text.length < 1 || text.length > 160 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-160 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
