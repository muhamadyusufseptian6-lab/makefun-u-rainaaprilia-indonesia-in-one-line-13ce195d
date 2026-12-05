// Indonesia in One Line — entry program.
// Writes one line (at most 280 characters) promoting Indonesia to the
// world into <output-dir>/entry.txt. Deterministic: same input, same
// bytes, every run. Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The scene is real and checkable: Pura Luhur Poten, the Hindu temple,
// stands in the Tengger caldera's sea of sand below Mount Bromo, and
// the pre-dawn viewpoint is the classic 4 a.m. sunrise trip.
const LINE =
  "At 4 a.m. on Mount Bromo, the fog lifts and a Hindu temple stands in a sea of sand under a sky full of stars — Indonesia does not ask you to visit, it dares you to stay away.";

function main(): void {
  const outDir = resolve(process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output");
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error(`line is ${LINE.length} characters, must be 1-280`);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
