# Sauvage at Home: One DIY Recipe — v2

[![make.fun · u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![rank](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/Junior-Coding-ID/sauvage-at-home-diy-recipe-v2/rank.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![reward](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/Junior-Coding-ID/sauvage-at-home-diy-recipe-v2/reward.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)

Zero-DPG 15% true EDP (0.01 g scale) that rebuilds Sauvage's citrus-pepper
lift over mineral-vanilla — a complete, weighable DIY recipe in one text
file. v2 replaces the v1 entry (R1 #338/2,368, score 620.942, no reward)
with rebalanced actives: bergamot FCF lifted, Sichuan pepper and star
anise dosed inside IFRA-safe limits, and ambroxan kept dissolved without
chilling.

## How to use

```bash
node main.ts
# writes the recipe to /output/entry.txt (986 characters, no trailing newline)
```

The recipe text itself lives in `entry.txt`. `main.ts` reads it and writes
it byte-for-byte to `/output/entry.txt`.

## Files

- `entry.txt` — the full recipe (986 characters, verbatim).
- `main.ts` — entrypoint: copies `entry.txt` to `/output/entry.txt`.
- `BUKTI-SUBMIT.md` — verification, duel and gate evidence for this build.
- `LICENSE` — MIT.

## Safety (from the recipe)

FCF bergamot only (UV-safe); patch-test inner arm 48 h; flammable
alcohol: no flames/sparks, ventilate; avoid eyes/broken skin; store
upright, cool, dark, away from kids/pets.
