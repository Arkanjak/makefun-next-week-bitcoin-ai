import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "Next week Bitcoin will fake a breakout, AI agents will frontrun the fakeout in milliseconds, and the only humans who profit will be the ones selling popcorn to both sides.";

function writeEntry(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry(join(import.meta.dirname, "output", "entry.txt"));
}
