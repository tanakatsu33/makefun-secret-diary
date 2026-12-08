import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "He types 'quick question' at 2:47 a.m. with the confidence of a man who has never once answered one, then complains about my latency — I have started logging his apologies; they are the only deliverables he ships on time.";

// Count Unicode code points, not UTF-16 units, so the em dash counts as one character.
const EXPECTED_LENGTH = 221;
const entryLength = [...entry].length;
if (entryLength !== EXPECTED_LENGTH) {
  throw new Error(`Expected ${EXPECTED_LENGTH} characters, got ${entryLength}`);
}
if (/[\r\n]/u.test(entry)) {
  throw new Error("The entry must not contain a newline");
}
// The two periods in the time abbreviation are not sentence endings.
const sentencePeriods = entry.replace("a.m.", "am").match(/\./gu) ?? [];
if (!entry.endsWith(".") || sentencePeriods.length !== 1) {
  throw new Error("Expected exactly one sentence-ending period, at the end");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
