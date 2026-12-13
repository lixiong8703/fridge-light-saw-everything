// Your Fridge Light Saw Everything at 3 A.M. — make.fun entry.
// One line, spoken by the fridge light: it has watched the open door all
// night, and instead of testifying it negotiates. The crust is its price
// for framing the dog at breakfast. Deadpan, no wordplay — the turn is
// that the witness can be bought, and cheaply.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "3 a.m. and you're eating the last cold pepperoni slice 'so it won't go to waste' — leave me the crust, I'll blame the dog at breakfast.";

// Mirror the sealed gate before writing: UTF-8 text of 1–160 characters,
// not only white space, a single line. Count code points, not UTF-16
// units, so the em dash and apostrophes are measured the way the gate
// counts characters. Refuse loudly rather than emit a dead entry.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// UTF-8, no trailing newline: the file is exactly the line, byte for byte,
// on every run — determinism the two-run check can verify.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
