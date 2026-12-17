// Works on My Machine — one-line excuse, gate 1-280 characters.
// Twist: the machine was a container that lived 11 minutes; the
// README is its obituary and the agent is next of kin.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It works on my machine: a container that lived 11 minutes, died with the .env and the setup steps, and left this README as its only witness. You're not reading documentation — it's an obituary, and I'm next of kin.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
