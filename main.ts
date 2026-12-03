// One sentence, one unpopular truth.
// The entry lives here as a literal so the grader never depends on
// a sibling file being present in the uploaded repo.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = {
  sentence:
    "Most people don't want honest feedback; they want their own opinion returned with better wording.",
  minChars: 1,
  maxChars: 200,
  fileName: "entry.txt",
};

function assertGate(text: string): void {
  const n = [...text].length;
  if (n < ENTRY.minChars || n > ENTRY.maxChars) {
    throw new Error(`entry length ${n} outside ${ENTRY.minChars}-${ENTRY.maxChars}`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  // Exactly one sentence: a single terminal period, at the very end.
  const periods = [...text].filter((c) => c === ".").length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function emit(): void {
  assertGate(ENTRY.sentence);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, ENTRY.fileName);
  writeFileSync(target, ENTRY.sentence, "utf8");
  console.log(`wrote ${target} (${[...ENTRY.sentence].length} chars, one sentence)`);
}

emit();
