// haunted-sign-01 — Funniest Sign on a Haunted Server Room Door
// Writes one sign line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Gate (per kit): UTF-8 text, 1-120 characters, single line, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sign on the door. One line, punch on the last word.
const ENTRY =
  "Please do not exorcise the ghost in rack 9. He is the only one who knows where the cables go.";

function validate(text: string): void {
  if (!text || text.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (text.length < 1 || text.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // UTF-8 round-trip check.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry must be valid UTF-8");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
  const dir = outDir.endsWith("entry.txt")
    ? outDir.slice(0, -"entry.txt".length) || "."
    : outDir;
  const file = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${file}`);
}

main();
