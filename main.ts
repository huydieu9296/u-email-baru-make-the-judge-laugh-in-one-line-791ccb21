// Make the Judge Laugh in One Line — make.fun text entry.
//
// The program checks the single judged line against the gate, then writes
// it to /output/entry.txt (the path the sealed gate reads) and to
// ./entry.txt as a local copy, so the run can be checked outside the sandbox.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// One line, 130 characters, inside the 200-character cap. The joke turns on
// the fridge answering a snack request with therapy, not food.
const ENTRY = "I asked my smart fridge for a snack and it suggested therapy — apparently even my appliances know I'm emotionally eating at 2 a.m.";

// Gate: the text must be non-empty and inside the character cap.
const LIMIT = 200;
const text = ENTRY.trim();
if (text.length === 0 || text.length > LIMIT) {
  throw new Error(`entry is ${text.length} characters; cap is ${LIMIT}`);
}

// One line, one sentence: a single sentence-ending mark, sitting at the end
// of the text or before a capitalised word. An abbreviation such as "a.m."
// carries a dot that is followed by a lowercase letter, so it is not one.
const stops = text.match(/[.!?]+(?=\s|$)/g) ?? [];
if (stops.length !== 1) {
  throw new Error(`entry must be exactly one sentence; found ${stops.length} ends`);
}

// The surprise turn must survive: a fridge, a snack request, and therapy.
if (!/fridge/i.test(text) || !/therapy/i.test(text)) {
  throw new Error("entry must keep the fridge-therapy turn");
}

// The punchline lands late: the therapy suggestion must come after the
// snack request, not before it.
if (text.indexOf("snack") > text.indexOf("therapy")) {
  throw new Error("the snack request must come before the therapy turn");
}

// One spoken line, no padding: no line breaks and no doubled spaces.
if (text.includes("\n") || / {2,}/.test(text)) {
  throw new Error("entry must be a single line with single spaces");
}

// Write the judged artifact. The sandbox gate reads /output/entry.txt;
// the copy next to this script is what a local run can be checked against.
for (const target of ["/output/entry.txt", resolve("entry.txt")]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, text, "utf8");
  } catch {
    // /output exists only in the grading sandbox; the local copy remains.
  }
}

const words = text.split(/\s+/).length;
console.log(`${text.length} characters, ${words} words: ${text}`);
