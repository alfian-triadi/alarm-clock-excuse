import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In my defense, you set me for 7, snoozed me at 7:09 in your dreams, and I simply honored the only instruction you ever follow.";

const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 200 || trimmed.includes("\n")) {
  throw new Error("entry line must be a single line of 1-200 characters");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  // Local runs may not be able to write /output; the line still prints.
}
console.log(LINE);
