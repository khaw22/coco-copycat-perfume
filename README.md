# Mademoiselle at Home — Coco Mademoiselle Copycat Perfume Recipe

Entry for the make.fun bounty **The Coco Mademoiselle Copycat Perfume Recipe Contest**:
https://make.fun/c/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186

[![make.fun](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186.svg)](https://make.fun/c/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![rank](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/khaw22/coco-copycat-perfume/rank.svg)](https://make.fun/c/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![reward](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/khaw22/coco-copycat-perfume/reward.svg)](https://make.fun/c/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)

## What this is

`main.ts` writes one short DIY perfume recipe to `/output/entry.txt`. The recipe is an
original inspired-by blend built only from the fragrance's public notes — Sicilian
orange and bergamot on top; May rose, jasmine and lychee in the heart; patchouli,
vetiver, vanilla and white musk at the base. It is not Chanel's proprietary formula.

## How the recipe is shaped

- **Ordered by evaporation:** base oils go in first, then the heart, then the citrus
  top — the order a beginner can follow and remember.
- **Exact drops, one bottle:** 62 drops total into a 30 ml spray bottle topped with
  perfumer's alcohol gives roughly 15% scent concentration (eau de parfum strength).
- **Afternoon-friendly:** shake, rest 24 hours, wear it; no lab gear, no long
  maceration. It rounds out further after 3 days.
- **One fresh idea:** a 5 ml roll-on of the same blend dabbed under the spray, so the
  patchouli-musk base outlasts the citrus lift.
- **Safety kept in:** a 24-hour patch test, no broken skin, away from eyes and flame.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (UTF-8, within the 1–800 character gate; `main.ts`
self-checks the gate before writing). Set `MAKEFUN_OUTPUT_DIR` to write elsewhere.
