import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const MAX_CHARS = 200;
const MAX_WORDS = 25;
const BATTERY_VERDICT =
  'I carried you through 97% today just to die at 3% while you reread a sent email checking if "Best," sounded mad.';

function assertValid(line: string): void {
  const charCount = [...line].length;
  const wordCount = line.trim().split(/\s+/).length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`Battery verdict length ${charCount} outside 1..${MAX_CHARS}`);
  }
  if (wordCount > MAX_WORDS) {
    throw new Error(`Battery verdict word count ${wordCount} exceeds ${MAX_WORDS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Battery verdict must be a single line with no newline");
  }
}

function main(): void {
  assertValid(BATTERY_VERDICT);
  const dir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  const destination = resolve(dir, "entry.txt");
  writeFileSync(destination, BATTERY_VERDICT, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(destination, 0o644);
  }
}

main();
