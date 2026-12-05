// The End Is Nigh: Funniest Doomsday Prediction
// Entry for make.fun bounty u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
//
// The prediction: the New Year's countdown is taken literally. The date and
// the joke are one idea — humanity counts down to midnight, cheers at zero,
// and the universe, polite to a fault, switches itself off on cue.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "December 31, 2026: the world ends at 11:59 p.m. when the countdown clock hits zero, humanity cheers, and the universe, taking it literally, switches itself off.";

function verifyPrediction(text: string): void {
  // Gate check, mirroring the house scorer: UTF-8 text, 1-200 characters,
  // not only white space, exactly one line.
  if (text.length < 1 || text.length > 200) {
    throw new Error(`prediction must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("prediction must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("prediction must be a single line");
  }
  // Must commit to a date and a reason: a date and the words "world ends".
  if (!/\d{4}/.test(text) || !/world ends/i.test(text)) {
    throw new Error("prediction must name a date and say how the world ends");
  }
  // Round-trip through UTF-8 to prove the text is valid UTF-8.
  const encoded = new TextEncoder().encode(text);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== text) {
    throw new Error("prediction is not valid UTF-8");
  }
}

function main(): void {
  verifyPrediction(PREDICTION);

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, PREDICTION, "utf8");

  // Verify step: re-read what was written and validate it again.
  const written = readFileSync(outPath, "utf8");
  verifyPrediction(written);
  if (written !== PREDICTION) {
    throw new Error("written entry does not match the prediction");
  }

  console.log(`Wrote ${written.length} characters to ${outPath}`);
}

main();
