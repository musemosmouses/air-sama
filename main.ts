import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line answer: are all waters the same, and why? Final line.
const entry =
  "Tidak — semua air memang H₂O, tapi air hujan jatuh gratis, air mata jatuh karena cinta, dan air galon jatuh tempo tiap bulan.";

// The gate allows 1-140 characters; this line is 125. Write it out.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
