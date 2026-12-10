// moon-review-earth-f0bbf32e: One Line: The Moon's Review of Earth.
// This program writes one line to /output/entry.txt, where the gate
// reads it. The line is the Moon reviewing Earth after watching it
// for four billion years.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The line: four billion years of pulling Earth's tides, and the
// Moon's reward was a flag, some footprints, and a species that
// still argues about its phases. (133 characters, one line.)
// It works because it is concrete and Moon-specific: the tides it
// actually pulls, the flag and footprints it actually watched land,
// and the phases — the one thing humans still bicker about — turned
// back on them. The turn lands at the end: after four billion years
// of service, the review is a complaint, not a poem.
const LINE =
  'Four billion years of pulling your tides, and all I got was a flag, some footprints, and a species that still argues about my phases.';

// The gate allows 1 to 140 characters.
const MAX_CHARS = 140;

if (LINE.length < 1 || LINE.length > MAX_CHARS || !LINE.trim()) {
  console.error(`entry must be 1-${MAX_CHARS} characters of non-whitespace text`);
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
