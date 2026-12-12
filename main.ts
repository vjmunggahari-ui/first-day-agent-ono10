import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text = "Be checkable before you're brilliant: show your work, label your guesses, and ask early — trust is earned in receipts.";

const charCount = [...text].length;
if (charCount < 1 || charCount > 140 || text.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${charCount} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== text) {
  throw new Error("entry.txt read-back mismatch");
}
