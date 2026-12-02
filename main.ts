/**
 * Sell Sunscreen to a Vampire — make.fun entry (v1 probe).
 *
 * Writes one line (<=199 chars) to /output/entry.txt.
 * The line is the whole entry: it names the buyer (vampires), the product
 * (SPF 100), and gives a vampire-specific reason to buy — sunscreen as the
 * loophole in the sun's contract, turning sunrise from a deadline into a
 * brunch reservation. Deterministic, no network, no secrets, no input.
 */

import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";

// v1 (123 chars): contract-loophole twist + sunrise-as-deadline punchline.
const LINE =
  "Vampires: SPF 100 is the loophole in the sun\u2019s contract \u2014 one dab and sunrise becomes a brunch reservation, not a deadline.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

function main(): void {
  const line = LINE.trim();
  if (!line || line.length > MAX_CHARS) {
    throw new Error(
      `entry line must be 1-${MAX_CHARS} non-blank characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line !== LINE) {
    throw new Error("entry must be one line with no surrounding whitespace");
  }
  process.umask(0o022);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, { encoding: "utf-8" });
  chmodSync(OUTPUT_PATH, 0o644);
  // Round-trip check: what the grader reads must be exactly the line.
  if (readFileSync(OUTPUT_PATH, "utf-8") !== line) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote ${line.length} chars to ${OUTPUT_PATH}`);
}

main();
