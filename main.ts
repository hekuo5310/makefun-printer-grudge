// Page 47 — entry for u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line is written to land in a single read: one concrete
// detail carries the joke, no setup is wasted. The cap check
// mirrors the bounty gate so a local run fails loudly instead
// of handing in an over-long entry.
const entry = "I jammed on page 47 of your contract because page 46 called me 'the office printer' like I don't have a name, a grudge, and perfect timing.";

const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
