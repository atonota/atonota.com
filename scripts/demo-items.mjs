// Collects every demo item: content records and sections marked `demo: true` (drafts included),
// invented site settings and downloaded photos. demo-report.mjs writes them into
// DEMO-ICERIK-LISTESI.md, the owner's editing checklist.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { company } from '../src/site.config.mjs';
import { IMAGE_DIR, REGISTRY_FILE, loadRegistry, photoIsDemo } from '../src/lib/image-registry.mjs';

// American English is derived from the British text, so there is nothing to fill in for it.
export const LOCALES = ['de-DE', 'en-GB', 'tr-TR'];

export function demoItems(root = 'src/content') {
  const items = [];
  if (company.demo) {
    const titles = Object.fromEntries(LOCALES.map((l) => [l, 'Şirket bilgileri (legal_company_name, registered_address, contact_channels)']));
    items.push({ path: 'src/site.config.mjs', collection: 'settings', id: 'company', section: null, titles, published: LOCALES, drafts: [] });
  }
  for (const collection of readdirSync(root).sort()) {
    for (const file of readdirSync(join(root, collection)).filter((f) => f.endsWith('.yaml')).sort()) {
      const path = join(root, collection, file);
      const record = parse(readFileSync(path, 'utf8'));
      const titles = Object.fromEntries(LOCALES.map((l) => [l, record.translations?.[l]?.title ?? '']));
      const published = LOCALES.filter((l) => record.translations?.[l]?.status === 'published');
      const drafts = LOCALES.filter((l) => record.translations?.[l]?.status !== 'published');
      if (record.demo) items.push({ path, collection, id: record.id, section: null, titles, published, drafts });
      for (const section of record.sections ?? []) {
        if (section.demo) {
          const sectionTitles = Object.fromEntries(LOCALES.map((l) => [l, record.translations?.[l]?.texts?.[section.id]?.title ?? section.id]));
          items.push({ path, collection, id: record.id, section: section.id, titles: sectionTitles, published, drafts });
        }
      }
    }
  }
  // Every downloaded photo is demo content until the owner approves or replaces it.
  for (const image of loadRegistry()) {
    if (!photoIsDemo(image)) continue;
    const titles = Object.fromEntries(LOCALES.map((l) => [l, `Fotoğraf: ${IMAGE_DIR}/${image.file}`]));
    items.push({ path: REGISTRY_FILE, collection: 'images', id: image.id, section: null, file: `${IMAGE_DIR}/${image.file}`, titles, published: LOCALES, drafts: [] });
  }
  return items;
}
