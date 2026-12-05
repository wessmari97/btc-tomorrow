// Bitcoin Prediction Price Tomorrow — make.fun bounty
// u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe.
//
// The entry is a Bitcoin prediction for tomorrow: a specific closing price
// plus the market sentiment and news drivers behind it, compared two at a
// time by a judge model. Written on Saturday 5 December 2026, with BTC near
// $44,800 after a capitulation crash ($3.7B liquidated, Fear & Greed at 9,
// the $50,000 floor broken): the call below is $43,200, with bounces into
// $45,000–$46,000 sold before the weekly close.
//
// This program writes the prediction to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text ever leaves the gate's 1..280 cap.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Bitcoin closes tomorrow at $43,200. The crash isn't done: $3.7B of liquidations, Fear & Greed at 9 and a broken $50,000 floor leave sellers in charge, and any bounce into $45,000–$46,000 gets sold before the weekly close.";

if (LINE.length < 1 || LINE.length > 280) {
  console.error(`entry refusal: the prediction is ${LINE.length} characters, outside the gate's 1..280 cap`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: ${LINE.length} characters`);
