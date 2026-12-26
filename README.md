[![make.fun · u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba/zalana28/morning-lie-1610-entry/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba/zalana28/morning-lie-1610-entry/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba)

# One Sentence: The Lie You Tell Yourself Every Morning

One sentence, no explanation: the small lie told every morning to get through the day:

> I'll definitely go to bed early tonight, I tell myself every morning at 6:47, already knowing I'll be scrolling recipes at 1am.

The lie is the most recognisable one there is - early bedtime - and the specific times do the work: 6:47 makes the promise feel remembered, and scrolling recipes at 1am is the exact, useless detail that proves it was never true.

`main.ts` is a dependency-free Node 22 program. It validates the line
(single line, plain ASCII, one sentence, at most 240 characters), writes it plus a
trailing newline to the output path, and prints it with its length.
The reasoning behind the line is in the comments at the top of
`main.ts`.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. To write somewhere else,
set `OUTPUT_PATH`:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

No dependencies and no network access are required.
