// Your Fridge Light Saw Everything at 3 A.M. — make.fun entry.
//
// The speaker names itself in the line: the crust is left "by my bulb",
// so the fridge light is explicit, not inferred from context. Instead of
// testifying about the 3 a.m. slice, it negotiates — the crust is its
// price for blaming the dog at breakfast. The witness can be bought,
// and cheaply. Deadpan; no wordplay for its own sake.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 126 code points / 128 UTF-8 bytes (script-measured), under the
// 160-character gate with room to spare; shorter also helps the
// smaller-text exact-tie break.
const LINE =
  "3 a.m., last cold pepperoni slice, 'so it won't go to waste' — leave the crust by my bulb and I'll blame the dog at breakfast.";

const MAX_CHARS = 160;

// Mirror the sealed gate before writing: UTF-8 text of 1–160 characters,
// not only white space, a single line. Count code points, not UTF-16
// units, so the em dash is measured the way the gate counts characters.
// Refuse loudly rather than emit a dead entry.
function assertGate(line: string): void {
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// UTF-8, no trailing newline: entry.txt is exactly the line, byte for
// byte, on every run — determinism the two-run check can verify.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
