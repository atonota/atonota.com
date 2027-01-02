// WCAG 2.2, 2.4.9: on one page, links with the same name lead to the same place. Reads every built page in dist.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { LOCALES } from '../src/lib/registry.mjs';

const html = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? html(join(dir, f.name)) : f.name.endsWith('.html') ? [join(dir, f.name)] : []));
const nameOf = (attributes, inside) => (/\saria-label="([^"]*)"/.exec(attributes)?.[1] ?? inside.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<img[^>]*\salt="([^"]*)"[^>]*>/g, '$1').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim().toLowerCase();
/** The query of the contact link only sets a default on the same page. */
const place = (href) => href.replace(/\?intent=\w+$/, '');

for (const dir of [...LOCALES.map((l) => `dist${l.prefix}`), 'dist/404.html']) {
  test(`links of the same name lead to the same place in ${dir}`, () => {
    const found = [];
    for (const file of dir.endsWith('.html') ? [dir] : [...html(dir), `${dir}.html`]) {
      const names = new Map();
      for (const [, attributes, inside] of readFileSync(file, 'utf8').replace(/<(script|style|template)\b[\s\S]*?<\/\1>/g, '').matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
        const href = /\shref="([^"]*)"/.exec(attributes)?.[1];
        if (href) names.set(nameOf(attributes, inside), (names.get(nameOf(attributes, inside)) ?? new Set()).add(place(href)));
      }
      for (const [name, places] of names) if (places.size > 1) found.push(`${file}: "${name}" ${[...places].join(' | ')}`);
    }
    assert.deepEqual(found, []);
  });
}
