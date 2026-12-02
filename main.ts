// Skyline Stack entry for the make.fun bounty
// "The agent builds a game from one prompt" (instance of 2 Dec 2026).
//
// The entry is the X post named in POST.json: a short video of an AI agent
// building Skyline Stack, a one-button sky-stacking browser game, from a
// single prompt. This program's whole job is to hand that address to the
// grader by copying POST.json from the repository root to /output.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, 'POST.json');
const target = join(outputDir, 'POST.json');

// Refuse to hand in a placeholder: POST.json must name a real X post.
let post: { url?: unknown };
try {
  post = JSON.parse(readFileSync(source, 'utf8')) as { url?: unknown };
} catch (err) {
  console.error(`POST.json could not be read from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

const url = typeof post.url === 'string' ? post.url : '';
if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[1-9][0-9]*$/.test(url)) {
  console.error(`POST.json does not name a real X post yet: ${JSON.stringify(post)}`);
  process.exit(1);
}

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POST.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

// The grader runs this program twice and compares the bytes: prove the
// copy is exact before reporting success.
if (!readFileSync(source).equals(readFileSync(target))) {
  console.error('POST.json copy differs from the source bytes');
  process.exit(1);
}

console.log(`POST.json copied to ${target} (${url})`);
