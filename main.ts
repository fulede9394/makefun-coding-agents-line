// One Sentence That Fixes Coding Agents.
//
// A tiny program that writes a single system-prompt line for AI coding
// agents. The line targets the broken verification loop: an agent that
// declares work done without ever running the tests. The program just
// assembles the line from its fixed parts, checks it against the gate,
// and writes it out. Deterministic: same bytes on every run, no network,
// no clock reads.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// Prompt-line definition
// ---------------------------------------------------------------------------
interface PromptLine {
  /** The exact behavior the agent must do before claiming done. */
  demand: string;
  /** The forbidden fallback: what the agent must not substitute for it. */
  forbidden: string;
}

const FIX: PromptLine = {
  demand: "Never report a task done until the test suite passes on a clean checkout;",
  forbidden: "a claim without a green run is not done, it is a draft.",
};

const GATE = { min: 1, max: 200 };
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

// ---------------------------------------------------------------------------
// Assembly and validation
// ---------------------------------------------------------------------------
function render(fix: PromptLine): string {
  return `${fix.demand} ${fix.forbidden}`;
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.length < GATE.min || text.length > GATE.max) {
    throw new Error(
      `entry is ${text.length} characters, outside the gate ${GATE.min}-${GATE.max}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line of text");
  }
  // A prompt line that trails off without a full stop reads like a thought, not an instruction.
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
}

async function persist(text: string): Promise<string> {
  await mkdir(OUT_DIR, { recursive: true });
  const destination = join(OUT_DIR, OUT_FILE);
  await writeFile(destination, text, "utf8");
  return destination;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main(): Promise<void> {
  const entry = render(FIX);
  validate(entry);
  const destination = await persist(entry);
  console.log(`wrote ${entry.length} characters to ${destination}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
