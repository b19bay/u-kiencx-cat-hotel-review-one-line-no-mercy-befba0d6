import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, the hotel review a cat would leave for its human.
// 105 characters, inside the 1-159 gate. The line is a constant: no clock,
// no randomness, no environment value reaches the output, so every run is
// byte-identical.
// Revision pass (30 Nov): re-read against all five rubric criteria.
// "sheds on the clean sheets" was tried and rejected - "the bed" is
// shorter and the punch lands the same. The line stands as drafted.
const ENTRY =
  "One star. The minibar is just my own food bowl, refilled late, and the turndown service sheds on the bed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
