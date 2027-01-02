// American English is derived from the British text (src/i18n/american.mjs). These tests hold the rules
// of that step: what changes, what never changes, and that no British spelling reaches an American page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { WORDS, american, americanText, withAmerican } from '../src/i18n/american.mjs';
import { translator } from '../src/i18n/pick.mjs';
import { LOCALE_CODES, PAGE_REGISTRY } from '../src/lib/registry.mjs';
import { makeContext } from '../src/lib/context.mjs';

test('spelling keeps the case of the word', () => {
  assert.equal(americanText('Organisation, licence and DEFENCE. Data-centre colours'), 'Organization, license and DEFENSE. Data-center colors');
  assert.equal(americanText('By post: a flat with a lift, two flats, one enquiry'), 'By mail: an apartment with an elevator, two apartments, one inquiry');
  assert.equal(americanText('A flat route and one flat; update the rota'), 'A flat route and one apartment; update the schedule');
  assert.equal(americanText('1600 Amphitheatre Parkway'), '1600 Amphitheatre Parkway');
  assert.equal(americanText('cyber security and 51 per cent'), 'cybersecurity and 51 percent');
});

test('dates follow the American order', () => {
  assert.equal(americanText('on 13 May 2027.'), 'on May 13, 2027.');
  assert.equal(americanText('Monday 28 December 2026'), 'Monday, December 28, 2026');
  assert.equal(americanText('Since 1 June 2024 the law applies'), 'Since June 1, 2024, the law applies');
});

test('addresses, targets, tokens and code fields stay as they are', () => {
  for (const same of ['https://example.com/centre?colour=grey', '[x](/~page/investment_focus#centres)', '[x](/~page/founders?focus=defence)', '{{licence}}', 'centre@example.com']) assert.equal(americanText(same), same);
  assert.deepEqual(american({ slug: 'data-centre', title: 'Data centre' }), { slug: 'data-centre', title: 'Data center' });
});

test('a text written for American readers wins over the derived one', () => {
  const both = withAmerican({ 'en-GB': { a: 'colour', b: 'centre' }, 'en-US': { b: 'downtown' } });
  assert.deepEqual(both['en-US'], { a: 'color', b: 'downtown' });
  assert.equal(translator('en-US')('renk', 'colour', 'Farbe'), 'color');
  assert.equal(translator('en-GB')('renk', 'colour', 'Farbe'), 'colour');
});

test('every page has one address per language', () => {
  assert.deepEqual(LOCALE_CODES, ['en-GB', 'en-US', 'de-DE', 'tr-TR']);
  for (const [id, entry] of Object.entries(PAGE_REGISTRY)) assert.equal(typeof entry['en-US']?.[1], 'string', id);
});

test('links to the sister sites lead to their English edition', () => {
  const ctx = makeContext({ locale: 'en-US', records: {}, routes: [] });
  assert.equal(ctx.external('https://corecore.dev'), 'https://corecore.dev/en-gb');
});

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
test('no British spelling reaches an American page (when a build exists)', { skip: !existsSync('dist/en-us.html') && !existsSync('dist/en-us') }, () => {
  const british = new RegExp(`\\b(?:${Object.keys(WORDS).join('|')}|cyber security|per cent|by post|equipment hire|car parks?|a lift|(?:each|one|third) flat)\\b`, 'i');
  const found = [];
  for (const file of walk('dist/en-us').filter((f) => f.endsWith('.html'))) {
    const page = readFileSync(file, 'utf8');
    const text = page
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
      .replace(/<(\w+)[^>]*\blang="(?:de|tr|en-GB)[^"]*"[^>]*>[\s\S]*?<\/\1>/g, ' ')
      .replace(/<p><a href="[^"]*" lang="en">[^<]*<\/a>/g, ' ');
    // Keys of JSON inside a data attribute are names for the code.
    // Visible text and the attributes that people read or hear.
    const parts = [text.replace(/<[^>]+>/g, ' '), ...[...text.matchAll(/\b(?:alt|title|aria-label|content|placeholder|data-(?!href|img)[\w-]+)="([^"]*)"/g)].map((m) => m[1].replace(/&quot;[\w-]+&quot;:/g, ' ')).filter((v) => !/^https?:/.test(v))];
    for (const part of parts) {
      const hit = british.exec(part);
      if (hit) found.push(`${file}: ${part.slice(Math.max(0, hit.index - 30), hit.index + 40).trim()}`);
    }
  }
  assert.deepEqual([...new Set(found)], []);
});
