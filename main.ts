// One Funny Line
// A single sharp one-liner: the setup promises self-improvement, the payoff
// admits the real purchase was a better way to avoid everything.
import * as fs from "node:fs";
import * as path from "node:path";

const entryConfig = {
  // The joke: premium gear, deployed against feelings instead of noise.
  line: "I bought noise-cancelling headphones so I could ignore my problems in high fidelity.",
  minChars: 1,
  maxChars: 200,
  fileName: "entry.txt",
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return path.join(process.cwd(), "output");
}

function validate(text: string): void {
  // Gate mirror: kit caps the entry at 200 chars, single UTF-8 line of text.
  // Guard: the gate rejects whitespace-only text, so the letter check matters.
  const trimmed = text.trim();
  if (trimmed.length < entryConfig.minChars) {
    throw new Error("entry is empty");
  }
  if (text.length > entryConfig.maxChars) {
    throw new Error(`entry is ${text.length} chars, over the ${entryConfig.maxChars} cap`);
  }
  if (!/[a-z]/i.test(text)) {
    throw new Error("entry has no letters");
  }
}

function emitEntry(): string {
  validate(entryConfig.line);
  const dir = resolveOutputDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, entryConfig.fileName);
  fs.writeFileSync(target, entryConfig.line, "utf8");
  return target;
}

const writtenTo = emitEntry();
console.log(`wrote ${entryConfig.line.length} chars to ${writtenTo}`);
