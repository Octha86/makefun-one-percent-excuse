import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const excuse =
  "You call it dying at 1%; I call it the first boundary I've ever set.";

writeFileSync(`${outDir}/entry.txt`, excuse + "\n", "utf8");
