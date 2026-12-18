const { chmodSync, mkdirSync, writeFileSync } = require("node:fs");

const subject = "Notes app deleted my entire grocery list right after I carefully typed it into the search bar";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, subject, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);
