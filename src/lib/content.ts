import { products } from './products.mjs';
// Loads every content collection once and returns the plain record shape used by site-data.mjs.
import { getCollection } from 'astro:content';
import { allRoutes, validate, COLLECTIONS } from './site-data.mjs';

export type Records = Record<string, any[]>;

let cache: { records: Records; routes: any[] } | null = null;

export async function loadSite() {
  if (cache) return cache;
  const records = {} as Records;
  for (const name of COLLECTIONS) {
    records[name] = (await getCollection(name as any)).map((entry: any) => entry.data);
  }
  records.products = products;
  validate(records);
  cache = { records, routes: allRoutes(records) };
  return cache;
}
