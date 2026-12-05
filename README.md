# Bitcoin Prediction Price Tomorrow

[![Competition](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![Rank](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/wessmari97/btc-tomorrow/rank.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![Reward](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/wessmari97/btc-tomorrow/reward.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)

An entry for the make.fun bounty [Bitcoin Prediction Price Tomorrow](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe).

A Bitcoin prediction for tomorrow: a specific closing price plus the
market sentiment and news drivers behind it. Written Saturday 5 December
2026 with BTC near $44,800 after a capitulation crash. This entry's call:

> Bitcoin closes tomorrow at $43,200. The crash isn't done: $3.7B of liquidations, Fear & Greed at 9 and a broken $50,000 floor leave sellers in charge, and any bounce into $45,000–$46,000 gets sold before the weekly close.

## How it works

- `main.ts` — the entry program: writes the prediction to
  `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and checks it
  against the gate's 1–280 character cap before writing.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
