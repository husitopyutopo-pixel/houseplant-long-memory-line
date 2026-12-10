// The Houseplant's Long Memory — one-line houseplant note, Branch B text entry.
// Gate: /output/entry.txt must be UTF-8 text, 1 to 200 characters, non-blank, single line.
// Determinism: the entry is one fixed string constant; no randomness, no network, no input files.
// The program writes that fixed string verbatim and fails loudly if the gate checks fail.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for finally remembering the watering can \u2014 my drooping leaves had almost given up waiting for you.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`gate failed: entry is ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("gate failed: entry must be a single line");
}
console.log(`wrote ${LINE.length} characters to ${outFile}`);
