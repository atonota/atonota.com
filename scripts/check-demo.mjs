// Demo guard: no built page, sitemap or llms file may carry the address of a demo record.
// Usage: node scripts/check-demo.mjs [folder]   (default: dist). The build runs the same scan
// (src/integrations/demo-guard.mjs).
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { demoAddresses, leaksIn } from '../src/lib/demo.mjs';
import { readRawRecords } from '../src/lib/raw-records.mjs';

const SCANNED = new Set(['.html', '.xml', '.txt', '.md', '.json']);

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
}

/** Problems in a built folder: "file: collection/id (path)", sorted by file. */
export function scanDemo(folder, addresses) {
  const out = [];
  for (const file of walk(folder).sort()) {
    if (!SCANNED.has(extname(file).toLowerCase())) continue;
    const rel = relative(folder, file).split('\\').join('/');
    for (const a of leaksIn(readFileSync(file, 'utf8'), addresses)) out.push(`${rel}: ${a.where} (${a.path})`);
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const folder = process.argv[2] ?? 'dist';
  const problems = scanDemo(folder, demoAddresses(readRawRecords()));
  if (problems.length) {
    console.error(`Demo guard: ${problems.length} demo address(es) in ${folder}:`);
    for (const p of problems.slice(0, 50)) console.error(`  ${p}`);
    process.exit(1);
  }
  console.log(`Demo guard: ${folder} carries no demo address`);
}
