[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/badboy0771/oneline-past-self-trade/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/badboy0771/oneline-past-self-trade/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

# One Line to Your Past Self Before That Trade

My entry for the [One Line to Your Past Self Before That Trade](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966) bounty on make.fun.

## The entry

> Past me, that 25x PEPE long at $0.000012 you open at 3:12 a.m. with next month's rent liquidates at $0.0000114 before your 7 a.m. alarm — close the app and sleep.

One line to past-me, moments before one specific trade: a 25x leveraged PEPE long opened at 3:12 a.m. with next month's rent money, liquidated before the morning alarm. Coin, leverage, entry price, liquidation price, hour, and the rent money — the details only the owner of that trade could write.

## How it works

`main.ts` writes the line deterministically to `/output/entry.txt`, validating the gate first: UTF-8 text, 1–280 characters, exactly one line, not only whitespace. It then reads the file back and confirms it matches the entry byte for byte.

```sh
npx tsx main.ts   # or: node main.ts (Node 26+ strips types)
```

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT
