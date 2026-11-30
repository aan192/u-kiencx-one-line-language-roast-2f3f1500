/**
 * main.ts - make.fun bounty entry runner
 *
 * Writes this entry's one-line language roast to entry.txt in the output
 * directory (MAKEFUN_OUTPUT_DIR). The text is 98 characters, inside the
 * sealed gate of 1 to 160 characters for /output/entry.txt.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = `One missing \`>\` in C++ and the compiler prints 400 lines of errors, none of which mention the \`>\`.`;

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Error writing entry.txt: ${message}\n`);
    process.exit(1);
  }
}

main();
