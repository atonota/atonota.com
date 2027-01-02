// Node tests for the findability settings (bulunabilirlik.config.mjs) and the AI training rule.
// The shared bulunabilirlik package writes the sitemap, robots.txt, ai.txt, llms.txt and the
// Markdown twins; its own tests cover those files. These tests cover what this site feeds into it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { ALL_CRAWLERS, findReservations, normalizeConfig, parseRobots, isAllowed, robotsTxt } from 'bulunabilirlik';
import findability from '../bulunabilirlik.config.mjs';
import { CONTACT_CONTEXT_FIELDS, LOCALES } from '../src/lib/registry.mjs';
import { allRoutes, COLLECTIONS } from '../src/lib/site-data.mjs';
import { readRawRecords } from '../src/lib/raw-records.mjs';
import { withoutDemo } from '../src/lib/demo.mjs';
import { INDEXNOW_KEY, SEARCH_INDEXING } from '../src/site.config.mjs';

const records = Object.fromEntries(Object.entries(readRawRecords()).map(([c, list]) => [c, list.map(withoutDemo)]));
const INDEXABLE = allRoutes(records).filter((r) => r.indexable).map((r) => r.path);

test('the settings are valid and follow the site config', () => {
  const c = normalizeConfig(findability);
  assert.equal(c.siteRoot, 'https://atonota.com/');
  assert.deepEqual(c.locales.map((l) => l.code), LOCALES.map((l) => l.code));
  assert.equal(c.indexnow.key, INDEXNOW_KEY);
  assert.equal(c.indexing, SEARCH_INDEXING);
  assert.equal(c.consent.selector, '[data-consent]');
});

test('the build expects exactly the published, indexable routes of AtonotA\'s own collections', () => {
  assert.deepEqual([...findability.expectedPages()].sort(), [...INDEXABLE].sort());
  assert.ok(INDEXABLE.some((p) => p.startsWith('/de/produkte/')) && INDEXABLE.some((p) => p.startsWith('/en-gb/products/')));
  // Demo records never ship, so the sitemap never expects them (src/lib/demo.mjs).
  assert.ok(!INDEXABLE.some((p) => p.startsWith('/en-gb/investor-relations')));
});

test('robots.txt: every crawler, AI training bots included, reads every page; Clean-param names the fields that only keep a choice', () => {
  const txt = robotsTxt({ siteRoot: 'https://atonota.com/', cleanParams: findability.robots.cleanParams });
  assert.deepEqual(findability.robots.cleanParams, [...CONTACT_CONTEXT_FIELDS, 'focus', 'compare', 'task', 'type', 'role']);
  assert.match(txt, new RegExp(`^Clean-param: ${findability.robots.cleanParams.join('&')} /$`, 'm'));
  const groups = parseRobots(txt);
  for (const bot of [...ALL_CRAWLERS, 'GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot']) assert.ok(isAllowed(groups, bot, '/de'), bot);
  assert.ok(!/^Disallow:/m.test(txt), 'no crawler is refused');
  assert.match(txt, /^Sitemap: https:\/\/atonota\.com\/sitemap\.xml$/m);
  assert.ok(!/msvalidate|google-site-verification|yandex-verification/.test(readFileSync('src/components/SeoHead.astro', 'utf8')), 'no verification tags');
});

test('llms.txt and ai.txt make no training reservation; third-party photographs keep their licence', () => {
  assert.deepEqual([...findability.llms.details, ...findability.ai.notes].flatMap((d) => findReservations(d)), []);
  assert.ok(findability.ai.notes.some((n) => /Third-party photographs .* keep their own licence/.test(n)));
});

// Owner's decision (26 December 2026): AI systems may read, quote and learn from the site. No page
// text, interface message or rule document may forbid AI training again.
const FORBIDS_TRAINING = /not licensed for (AI|training)|not be used to train|no training of AI|nicht (zum|für das) Training|kein Training von KI|eğitiminde kullanılamaz|eğitimi için lisanslanmamış|eğitimi yasağı|Nutzungsvorbehalt|reservation of rights under § 44b|44b maddesinin 3/i;
test('no content, interface text or rule document forbids AI training', () => {
  const files = ['ICERIK.md', 'README.md', ...['src/content', 'src/i18n', 'src/data'].flatMap(function walk(dir) {
    return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : /\.(ya?ml|json)$/.test(e.name) ? [join(dir, e.name)] : []));
  })];
  const hits = files.filter((f) => FORBIDS_TRAINING.test(readFileSync(f, 'utf8')));
  assert.deepEqual(hits, []);
  // The permission covers only what the company owns. Third-party photographs keep their own licence.
  const THIRD_PARTY = { 'de-DE': /Fotografien Dritter behalten ihre eigene Lizenz/, 'en-GB': /Third-party photographs keep their own licence/, 'tr-TR': /Başkalarına ait fotoğraflar kendi lisanslarıyla kullanılır/ };
  const terms = parse(readFileSync('src/content/pages/terms.yaml', 'utf8'));
  const notice = parse(readFileSync('src/content/pages/impressum.yaml', 'utf8'));
  for (const [locale, rights] of Object.entries(THIRD_PARTY)) {
    assert.match(JSON.stringify(terms.translations[locale].texts), rights, locale);
    assert.doesNotMatch(JSON.stringify(notice.translations[locale]), /Unsplash|humans\.txt|ai\.txt|GitHub/i, locale);
  }
  for (const l of ['de-DE', 'en-GB', 'tr-TR']) {
    const footer = JSON.parse(readFileSync(`src/i18n/${l}.json`, 'utf8')).footer;
    assert.equal(footer.noTraining, undefined, l);
    assert.ok(footer.aiUse, l);
  }
});
