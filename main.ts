import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "Sorry I'm late — my cat staged a sit-in on my only clean shirt, and the negotiations cost me my bus and most of my dignity.";

function validateExcuse(text: string): void {
  const trimmed = text.trim();

  if (trimmed.length < 1 || trimmed.length > 160) {
    throw new Error(`Excuse must be 1-160 characters, got ${trimmed.length}.`);
  }

  const sentenceEndings = trimmed.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEndings.length !== 1 || !/[.!?]$/.test(trimmed)) {
    throw new Error("Excuse must be exactly one sentence.");
  }

  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Excuse must fit on one line.");
  }
}

validateExcuse(excuse);

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, excuse, "utf8");

console.log(excuse);
console.log(`Characters: ${excuse.length}`);
