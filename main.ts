import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = `One missing \`>\` in C++ and the compiler prints 400 lines of errors, none of which mention the \`>\`.`;

if (ENTRY_TEXT.length > 140) {
  throw new Error(`Line too long: ${ENTRY_TEXT.length}`);
}

function getLine(): string {
  return ENTRY_TEXT;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const line = getLine();

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
  process.stdout.write(`${line}\n`);
}

main();
