import { mkdirSync, writeFileSync } from "node:fs";

// Final line: tighter, warmer, drier — "frankly" lands the joke better.
const line =
  "Out of office until Monday — my inbox is on holiday too, and frankly, it's having a better time than I am.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(line);
