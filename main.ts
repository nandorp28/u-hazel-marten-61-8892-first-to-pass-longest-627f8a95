// Longest palindromic substring length, one answer per input line.
//
// Reads the sole <id>.in file from MAKEFUN_INPUT_DIR (fallback /input)
// and writes <id>.out to MAKEFUN_OUTPUT_DIR (fallback /output).
// Input lines are printable ASCII, each terminated by LF; characters
// are compared exactly as written (case, spaces and punctuation count).
//
// Algorithm: Manacher's algorithm in its odd/even radii form, run
// directly on the line's bytes. No separator or sentinel characters
// are inserted, so lines containing characters such as ^, # or $
// cannot collide with any marker. Linear time per line.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Scratch radii storage, grown to the longest line seen and reused
// for every line (a test may hold 20,000 lines; allocating two fresh
// arrays per line would dominate the run). Only indices < n are read,
// and the odd pass finishes before the even pass reuses the buffer.
let radii = new Int32Array(0);

// Length of the longest palindromic substring of buf[start..end).
function longestPalindrome(buf: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n <= 1) return n;
  if (radii.length < n) radii = new Int32Array(n);

  let best = 1;

  // Odd radii: d1[i] = number of palindromes centred at i, i.e. the
  // longest odd palindrome centred at i has length 2 * d1[i] - 1.
  const d1 = radii;
  let left = 0;
  let right = -1; // rightmost reached index (inclusive) of best-known span
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(d1[left + right - i], right - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (best === n) return best; // whole line is a palindrome
  }

  // Even radii: d2[i] = radius of the longest even palindrome centred
  // between i - 1 and i, i.e. its length is 2 * d2[i].
  const d2 = radii;
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(d2[left + right - i + 1], right - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
    const len = 2 * k;
    if (len > best) best = len;
    if (best === n) return best; // whole line is a palindrome
  }

  return best;
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  const names = readdirSync(inputDir)
    .filter((name) => name.endsWith(".in"))
    .sort();
  if (names.length === 0) {
    throw new Error(`no .in file in ${inputDir}`);
  }
  const inputName = names[0];
  const data = readFileSync(join(inputDir, inputName));

  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      // LF terminates a line; the piece after the final LF is not a line.
      answers.push(String(longestPalindrome(data, lineStart, i)));
      lineStart = i + 1;
    }
  }
  // Spec guarantees a final LF, so lineStart === data.length here.
  // If a trailing unterminated piece ever appeared, treat it as a line
  // rather than silently dropping it.
  if (lineStart < data.length) {
    answers.push(String(longestPalindrome(data, lineStart, data.length)));
  }

  mkdirSync(outputDir, { recursive: true });
  const outputName = inputName.slice(0, -".in".length) + ".out";
  const text = answers.length === 0 ? "" : answers.join("\n") + "\n";
  writeFileSync(join(outputDir, outputName), text);
}

main();
