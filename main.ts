import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One missing `>` in C++ and the compiler prints 400 lines of errors, none of which mention the `>`.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8" });
process.stdout.write(line);
