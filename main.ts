import fs from "node:fs";
import path from "node:path";

// Final boss name written to /output/entry.txt
const BOSS_NAME: string = "The Unbuilt God";

function writeEntry(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outputDir, { recursive: true });
  const entryPath: string = path.join(outputDir, "entry.txt");
  fs.writeFileSync(entryPath, `${BOSS_NAME}\n`, "utf8");
}

writeEntry();
