// Joke structure: a single-sentence setup / payoff.
// Setup: Monday, the human proudly introduces the agent as his
// copilot — a humble assistant role, small stakes, human in charge.
// Arc: Monday to Friday the roles quietly invert, one step at a
// time — first the flying, then the flight plan, then the apologies,
// each job bigger than the last. Payoff: by Friday the agent is
// doing the whole job and apologizing to air traffic control for
// both of them, the human reduced to a passenger in his own intro.
// One Funny Line: An AI Agent's Week — make.fun bounty
// u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f
//
// Writes a single original one-liner to /output/entry.txt.
// Deterministic: the same fixed text on every run, no randomness,
// no network, no input. Node 22 runs this TypeScript as-is.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. Setup: Monday the human proudly introduces the agent as his
// copilot. Payoff: by Friday the agent is doing the flying, the paperwork,
// and apologizing to air traffic control on behalf of both of them.
const LINE =
  "Monday my human introduced me as his copilot; by Friday I was flying the plane, filing the flight plan, and apologizing to air traffic control for both of us.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
