/**
 * Writes a one-line roast of C++ to `entry.txt` in the output directory.
 *
 * The joke lands because a single missing `>` sends the compiler into hundreds
 * of lines of template errors that never once name the bracket that is missing:
 * the tool buries a one-character mistake under noise that omits the cause.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const DEFAULT_OUTPUT_DIR = "/output";

const roast =
  "One missing `>` in C++ and the compiler prints 400 lines of errors, none of which mention the `>`.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
const entryPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, roast, { encoding: "utf8" });
process.stdout.write(`${roast}\n`);
