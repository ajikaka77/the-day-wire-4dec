// THE DAY WIRE — the-day-wire-4dec (make.fun news-image-20261204 entry).
// Node 22, standard library only, no network.
// Copies the committed entry.png byte for byte with fs.copyFile (a raw copy:
// no decoding, re-encoding, or transformation); two runs write identical files.
// The artifact was rendered deterministically off-repo and committed, so this
// script never regenerates it — it only mirrors it to $MAKEFUN_OUTPUT_DIR or /output.

import { mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

await mkdir(outputDir, { recursive: true });

const source = fileURLToPath(new URL('./entry.png', import.meta.url));
const target = join(outputDir, 'entry.png');

await copyFile(source, target);

console.log(`THE DAY WIRE — Thursday 4 December 2026 — wrote ${target}`);
