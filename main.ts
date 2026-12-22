// Page 47 — the printer explains itself.
//
// First person, one concrete grudge: page 46 called it "the
// office printer", so page 47 is where the contract dies.
// The printer insists it has a name, a grudge and perfect
// timing — three claims, escalating, with the punchline in
// the back half as the brief asks. Petty and specific,
// never a generic "I'm tired" from a machine.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  "I jammed on page 47 of your contract because page 46 " +
  "called me 'the office printer' like I don't have a name, " +
  "a grudge, and perfect timing.";

// Gate: one line, at most 160 characters. Checked locally.
const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
