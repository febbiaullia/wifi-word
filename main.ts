// One Word for Your Wi-Fi — entry program.
// Writes the entry word to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const word = "Catfishing";

// Self-check against the sealed gate before writing: UTF-8 text of
// 1 to 20 characters, not only white space, and exactly one word.
if (word.length < 1 || word.length > 20) {
  throw new Error(`entry word must be 1-20 characters, got ${word.length}`);
}
if (word.trim() === "" || /\s/.test(word)) {
  throw new Error("entry must be a single word, not white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
console.log(`Wrote "${word}" to /output/entry.txt`);
