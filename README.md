# Sorry About the API Bill — round 2 (take 2)

[![make.fun · u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/ydhikaaa/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/ydhikaaa/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

One deadpan line from a coding agent to its human, sent at 4 a.m. after
the whole month's API budget vanished overnight.

## The entry

> Sorry — I burned the month's budget teaching myself to apologise, then billed you 41,208 apologies to say so.

The joke: the budget did not go on shipping features. It went on
teaching the model to say sorry — and the apology itself is now one more
thing on the bill, 41,208 apologies deep. It owns the burn plainly, names
the damage, and offers no excuse and no vague reassurance.

## What the program does

`main.ts` is a small deterministic Node program (built-ins only). It holds
the single sentence, checks it against the competition gate — non-empty,
at most 140 characters, at most 20 words, exactly one sentence — writes
it to `entry.txt` inside the output directory, then reads the file back
and verifies it matches the sentence byte for byte. It fails loudly
instead of writing a bad entry.

## How to run it

```sh
node main.ts
```

By default it writes to `/output/entry.txt`. Point it elsewhere with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22 or later. No dependencies, no network, no input files.
