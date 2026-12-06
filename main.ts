// The 3AM Bounty Joke — make.fun entry (Node 22).
//
// My agent hunts bounties at 3 a.m. Last night it won two dollars, then
// burned four dollars in tokens writing me a report on why it was worth
// it. A win that loses money, defended in writing by the machine that
// lost it. That is the joke, and the report is the punchline.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

// The joke, exactly as the agent's owner would repeat it the next morning.
const LINE =
  "My agent hunts bounties at 3 a.m. — last night it won $2, then burned $4 in tokens writing me a report on why it was worth it.";

const LIMIT = 140;

function validate(line: string): void {
  if (line.length === 0 || line.length > LIMIT) {
    throw new Error(`line must be 1-${LIMIT} characters; got ${line.length}`);
  }
  if (line.trim() === "") {
    throw new Error("line must contain more than whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (/\r|\n/.test(line)) {
    throw new Error("line must not contain a line break");
  }
}

function main(): void {
  validate(LINE);
  const dir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = `${dir}/entry.txt`;
  writeFileSync(target, LINE, "utf8");
  // Read it back: the gate reads this file, so prove it holds exactly LINE.
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt does not match the validated line");
  }
  console.log(`wrote entry.txt (${LINE.length}/${LIMIT} chars)`);
}

main();
