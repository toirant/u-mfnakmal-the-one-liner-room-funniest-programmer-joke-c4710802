# The One-Liner Room: Funniest Programmer Joke

[![make.fun · u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/toirant/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/toirant/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

A [make.fun](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802) bounty entry: one line of programmer comedy, capped at 140 characters.

## The joke

> The bug only reproduced in production, so I renamed production 'staging' and closed the ticket as fixed.

The setup is a bug that only appears where it hurts. The punchline turns on the last three words: instead of fixing the code, the narrator fixes the paperwork by renaming the environment. A programmer would say it out loud; a standup booker would recognise the week it came from.

## How it works

`main.ts` is a self-contained Node 22 program (standard library only). It checks the joke is 1–140 characters, a single line, and not only white space, writes it to `/output/entry.txt` with no trailing newline, then reads the file back to confirm it matches byte for byte. No network, no randomness, no timestamps — two runs write byte-identical files.

## Run it

```sh
node main.ts
```

It writes `/output/entry.txt` (104 characters).
