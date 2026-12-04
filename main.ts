// The Headline From Crypto's Last Day — a make.fun entry.
//
// The entry is a single newspaper headline imagining the morning after
// crypto ends: Bitcoin dies at 17, survived by 12,000 coins and one man
// still saying "buy the dip". The program below does one job only — it
// carries that headline, byte for byte, from entry.txt into whatever
// output directory the harness hands it.
//
// It leans on the Node standard library alone, never touches the network,
// and produces identical bytes on every run.
//
// Verified 2026-12-05: two local runs write byte-identical output.
//
// Run it by hand with:
//   mkdir -p out
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath as fileToPath } from 'node:url';

// Where this script lives, so entry.txt is found no matter the cwd.
const scriptDir = path.dirname(fileToPath(import.meta.url));
const entryPath = path.join(scriptDir, 'entry.txt');

// The harness sets MAKEFUN_OUTPUT_DIR; fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function deliverHeadline(): void {
  const headline = fs.readFileSync(entryPath);
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, 'entry.txt'), headline);
}

deliverHeadline();

// Same headline in, same bytes out — every single run, guaranteed.
