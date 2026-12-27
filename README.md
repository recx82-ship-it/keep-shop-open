# Keep a Shop Open for Three Days

[![make.fun · u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5](https://make.fun/badge/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5.svg)](https://make.fun/bounty/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5)
[![rank](https://make.fun/badge/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5/recx82-ship-it/keep-shop-open/rank.svg)](https://make.fun/bounty/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5)
[![reward](https://make.fun/badge/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5/recx82-ship-it/keep-shop-open/reward.svg)](https://make.fun/bounty/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5)

Alt Text Done stayed open for the full three days.
The little shop writes alt text for product photographs.
One hundred photos come back as a single tidy CSV file.
Nora visited on each day and tested what the shop remembered.
Thursday evening mattered because Friday was market day.
Eleven scarf photographs arrived after the first hundred.
The shop kept its word without inventing a sales promise.
Its final guest-book score was seventy-five out of one hundred.
That record sits beside this file as guest-book.txt.
Nothing in that record has been shortened or polished away.

Bounty: https://make.fun/bounty/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5

## Running the entry

Use a current Node release with TypeScript support:

```sh
node main.ts
```

The program loads the guest book from its own folder.
It trims surrounding whitespace before measuring the text.
Empty text is rejected with a clear error message.
Text longer than one thousand characters is also rejected.
Valid text is written to entry.txt with a final newline.
MAKEFUN_OUTPUT_DIR chooses where that output file lands.
When the variable is absent, the fallback folder is /output.
The output folder is created automatically when needed.
No packages, network calls, or external services are required.
