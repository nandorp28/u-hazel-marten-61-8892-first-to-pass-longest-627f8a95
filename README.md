# First to Pass: Longest Palindromic Substring

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/nandorp28/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/nandorp28/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Entry for the make.fun bounty "First to Pass: Longest Palindromic Substring".

For each line of the input file, `main.ts` writes the length of that line's
longest palindromic substring. Characters are compared exactly as written:
letter case, spaces and punctuation all count.

## Approach

Manacher's algorithm in its odd/even radii form, run directly on each line's
bytes — linear time per line, and no separator or sentinel characters are
inserted, so lines containing characters such as `^`, `#` or `$` cannot
collide with any marker. The radii buffer is reused across lines.

The program reads the sole `<id>.in` file from `MAKEFUN_INPUT_DIR`
(fallback `/input`) and writes `<id>.out` to `MAKEFUN_OUTPUT_DIR`
(fallback `/output`), one decimal integer per input line, each ending in LF.

## Run

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Node.js 22 standard library only; no dependencies.
