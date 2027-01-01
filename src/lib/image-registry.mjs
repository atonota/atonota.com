// The photo registry (src/data/images.yaml): one entry per file under src/assets/images.
// Pure Node helpers shared by the build (src/lib/images.ts), the scripts and the tests.
// Content refers to photos by id: `image:` on a record (head photo and card), `photo:` on
// team, testimonial and office items.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { withAmerican } from '../i18n/american.mjs';

export const IMAGE_DIR = 'src/assets/images';
export const REGISTRY_FILE = 'src/data/images.yaml';

/** Parses the registry text and checks the fields every entry needs. */
export function parseRegistry(text) {
  const data = parse(text);
  const list = data?.images;
  if (!Array.isArray(list)) throw new Error(`${REGISTRY_FILE}: "images" must be a list`);
  for (const e of list) {
    for (const field of ['id', 'file', 'page', 'author', 'licence', 'downloaded']) {
      if (!e[field]) throw new Error(`${REGISTRY_FILE}: image ${e.id ?? '?'} has no ${field}`);
    }
    e.downloaded = String(e.downloaded instanceof Date ? e.downloaded.toISOString().slice(0, 10) : e.downloaded);
  }
  return list.map((e) => (e.alt ? { ...e, alt: withAmerican(e.alt) } : e));
}

export function loadRegistry(root = '.') {
  return parseRegistry(readFileSync(join(root, REGISTRY_FILE), 'utf8'));
}

/**
 * A photo is demo content while it is marked demo, and a stock photo (anything but the owner's own
 * photo) also stays on the demo list until the owner writes `approved: true`. Used by the demo
 * report and the credits list, so both say the same.
 */
export function photoIsDemo(entry) {
  return entry.demo === true || (entry.licence !== 'Own photo' && entry.approved !== true);
}

/** Section types whose items may carry a `photo`, and what the photo shows. */
const ITEM_ROLES = { team: 'person', testimonials: 'person', offices: 'place' };

/**
 * Every photo reference in the content: [{ path, id, where, role }].
 * role "head" is a record's own photo, "person" a portrait next to a name, "place" an office.
 */
export function imageReferences(root = '.') {
  const out = [];
  const dir = join(root, 'src/content');
  for (const collection of readdirSync(dir).sort()) {
    for (const file of readdirSync(join(dir, collection)).filter((f) => f.endsWith('.yaml')).sort()) {
      const path = `src/content/${collection}/${file}`;
      const record = parse(readFileSync(join(dir, collection, file), 'utf8'));
      if (record.image) out.push({ path, id: record.image, where: 'image', role: 'head' });
      for (const section of record.sections ?? []) {
        const role = ITEM_ROLES[section.type];
        for (const item of section.items ?? []) {
          if (item.photo) out.push({ path, id: item.photo, where: `${section.id}/${item.id}`, role: role ?? 'other' });
        }
      }
    }
  }
  return out;
}
