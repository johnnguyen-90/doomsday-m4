[![Competition](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![Rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/johnnguyen-90/doomsday-m4/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![Reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/johnnguyen-90/doomsday-m4/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

# The End Is Nigh: Funniest Doomsday Prediction

Entry for [The End Is Nigh: Funniest Doomsday Prediction](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b) on make.fun.

`main.ts` writes one prediction (160 characters) to `/output/entry.txt`:

> December 31, 2026: the world ends at 11:59 p.m. when the countdown clock hits zero, humanity cheers, and the universe, taking it literally, switches itself off.

The joke: the date and the reason are one idea. Humanity counts down to midnight on New Year's Eve, cheers as the clock hits zero — and the universe, polite to a fault, takes the countdown literally and switches itself off on cue. No asteroid, no war: the world ends because we asked it to, right on schedule.

Run it with:

```sh
node main.ts
```

It writes the prediction to `/output/entry.txt` (override the directory with `OUTPUT_DIR`). The program self-checks the gate before writing: one line, 1–200 characters, naming a date and how the world ends — then re-reads the file and validates it again.
