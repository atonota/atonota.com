import { products } from './products.mjs';
// Reads every content record straight from the YAML files, with the brand tokens filled in and the
// demo flags still in place. Node scripts and tests use it; the Astro build uses its own loader.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseRecord } from '../loaders/yaml-records.mjs';
import { COLLECTIONS } from './site-data.mjs';

export function readRawRecords(root = join(process.cwd(), 'src', 'content')) {
  const records = {};
  for (const name of COLLECTIONS) {
    const dir = join(root, name);
    records[name] = readdirSync(dir)
      .filter((f) => f.endsWith('.yaml'))
      .sort()
      .map((f) => parseRecord(readFileSync(join(dir, f), 'utf8'), name, `src/content/${name}/${f}`));
  }
  records.products = products;
  return records;
}
