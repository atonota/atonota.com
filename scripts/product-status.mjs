// Run from a checkout alongside the three public product sites.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LOCALE_CODES } from '../src/lib/registry.mjs';

const file = 'src/product-status.json';
const source = readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const snapshot = JSON.parse(source);
if (new Date(snapshot.checkedAt).toISOString().slice(0, 10) !== snapshot.checkedAt) {
  throw new Error('Invalid checkedAt date');
}
for (const id of ['corecore', 'idp-pass']) {
  for (const locale of LOCALE_CODES) {
    if (!snapshot.products[id]?.labels[locale]?.trim()) throw new Error(`Missing ${id} label in ${locale}`);
  }
}
for (const site of ['corecore.dev', 'corecore.app', 'idpass.dev']) {
  const target = fileURLToPath(new URL(`../../${site}/${file}`, import.meta.url));
  if (process.argv.includes('--write')) writeFileSync(target, source);
  if (readFileSync(target, 'utf8') !== source) throw new Error(`Product status differs in ${site}`);
  console.log(site, snapshot.checkedAt);
}
