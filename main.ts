// Rice Cooker Waits — make.fun entry
// Bounty: u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
// "What Your Rice Cooker Has Been Waiting to Say"
//
// The program writes a single line, in the voice of the rice cooker,
// to /output/entry.txt — byte-exact, no trailing newline.

import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. 130 characters, one line, inside the 1-140 gate.
// First-person rice-cooker voice: the machine answers back after years
// of watching its owner measure the water with a finger, miss, and
// blame the cooker when the rice turns to soup.
const LINE =
  "You measure the water with your finger, miss, then blame me when the rice turns to soup. My finger is a thermostat \u2014 I never miss.";

// The gate, sealed by the competition: /output/entry.txt must be UTF-8
// text of 1 to 140 characters, not only white space.
const GATE_MIN = 1;
const GATE_MAX = 140;

// Fail loudly if the line ever drifts outside the gate, instead of
// writing an entry the scorer would mark invalid.
function validateLine(line: string): void {
  if (line.length < GATE_MIN || line.length > GATE_MAX) {
    throw new Error(
      `entry line is ${line.length} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  validateLine(LINE);

  // Clear only the contents of the output directory, never the
  // directory itself (the grader mounts /output).
  if (existsSync(OUT_DIR)) {
    for (const name of readdirSync(OUT_DIR)) {
      rmSync(join(OUT_DIR, name), { recursive: true, force: true });
    }
  }
  mkdirSync(OUT_DIR, { recursive: true });

  writeFileSync(OUT_FILE, LINE, "utf8");
}

main();
