// The ecosystem page: its data is complete in every language, its links are real, its privacy rules follow
// the privacy notice, and every combination of the planner gives an ordered plan.
import { PRODUCT_NOTES } from '../src/data/ecosystem-products.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { withAmerican } from '../src/i18n/american.mjs';
import { groups, products } from '../src/lib/products.mjs';
import { areaLinks, nodeLinks, plan } from '../src/lib/ecosystem.mjs';
import { CASES, COUNTRIES, JOBS, NODES, PATHS, REPOS, ROLES, SECTORS, UI, ecosystem } from '../src/data/ecosystem.mjs';

const slugs = new Set(groups.flatMap((g) => g.items.map((i) => i.slug)));
const privacy = withAmerican(parse(readFileSync(new URL('../src/content/pages/privacy.yaml', import.meta.url), 'utf8')));
const PARTS = new Set(['idpass', 'corecore', ...slugs]);

/** Every localised text inside a value, with the path that leads to it. */
function texts(value, locale, path = '') {
  if (!value || typeof value !== 'object') return [];
  if (!Array.isArray(value) && locale in value) return [[path, value[locale]]];
  return Object.entries(value).flatMap(([k, v]) => texts(v, locale, `${path}.${k}`));
}

for (const locale of LOCALE_CODES) {
  test(`every text exists in ${locale} and reads as plain sentences`, () => {
    const all = texts(ecosystem, locale);
    assert.ok(all.length > 250);
    assert.equal(all.length, texts(ecosystem, 'tr-TR').length);
    for (const [path, text] of all) {
      assert.ok(typeof text === 'string' && text.trim(), path);
      assert.doesNotMatch(text, /[?;–—·→]|idp ?pass(?!\}\})|corecore(?!\}\})/i, `${path}: ${text}`);
      for (const sentence of text.split(/(?<=[.!])\s+/)) assert.ok(sentence.split(/\s+/).length <= 18, `${path}: ${sentence}`);
    }
  });

  test(`response periods in ${locale} repeat the privacy notice`, () => {
    const notice = privacy.translations[locale].texts;
    assert.equal(notice.laws.rows.length, COUNTRIES.length);
    for (const country of COUNTRIES) {
      assert.ok(notice.laws.rows[country.law], country.id);
      for (const number of country.period[locale].match(/\d+/g) ?? []) assert.ok(JSON.stringify([notice.exercise, notice.laws]).includes(number), `${country.id}: ${number}`);
    }
  });
}

test('the map holds identity, platform, eight areas, tools, developers and partners', () => {
  const ids = NODES.map((n) => n.id);
  for (const id of ['idpass', 'corecore', 'tools', 'developers', 'partners', ...groups.map((g) => g.id)]) assert.ok(ids.includes(id), id);
  assert.equal(new Set(ids).size, ids.length);
  for (const [a, b] of nodeLinks(groups, products)) assert.ok(ids.includes(a) && ids.includes(b) && a !== b);
});

test('links between areas come from the related products only', () => {
  const area = new Map(products.map((p) => [p.id, p.topic.group]));
  for (const { from, to } of areaLinks(products)) {
    assert.notEqual(from, to);
    assert.ok(products.some((p) => p.topic.related.some((r) => new Set([area.get(p.id), area.get(r), from, to]).size === 2)));
  }
});

test('steps, sectors and examples name real parts', () => {
  for (const job of JOBS) for (const step of job.steps) assert.ok(slugs.has(step.part), step.part);
  for (const sector of SECTORS) assert.ok(slugs.has(sector.part), sector.part);
  for (const c of CASES) for (const step of [...c.steps, ...c.choice.options.flatMap((o) => o.steps)]) assert.ok(PARTS.has(step.part), step.part);
});

test('every combination gives an ordered plan, and a missing permission stops it', () => {
  let stopped = 0;
  for (const role of ROLES) for (const sector of SECTORS) for (const country of COUNTRIES) for (const job of JOBS) {
    const result = plan({ role: role.id, sector: sector.id, country: country.id, job: job.id });
    assert.deepEqual(result.steps.slice(0, 2), ['signin', 'company']);
    assert.ok(result.rules.includes(`country-${country.id}`));
    assert.equal(new Set(result.steps).size, result.steps.length);
    if (result.outcome === 'stopped') {
      stopped += 1;
      assert.equal(result.steps.at(-1), `denied-${job.id}`);
      assert.ok(result.skipped.length >= 4);
      assert.ok(!result.steps.some((s) => s.startsWith('job-')));
    } else {
      assert.deepEqual(result.skipped, []);
      assert.ok(result.steps.indexOf(`sector-${sector.id}`) > result.steps.indexOf(`job-${job.id}-1`));
    }
  }
  assert.ok(stopped > 0);
});

test('every example has a way that succeeds and a way that a missing permission stops', () => {
  assert.ok(CASES.length >= 3 && CASES.length <= 4);
  for (const c of CASES) {
    const kinds = c.choice.options.map((o) => o.kind);
    assert.ok(kinds.includes('ok') && kinds.includes('stop'), c.id);
  }
});

test('the three ways in and the repositories are complete, and internal projects stay out', () => {
  assert.deepEqual(PATHS.map((p) => p.id), ['developers', 'partners', 'founders']);
  const names = REPOS.map((r) => r.name);
  for (const name of ['corecore', 'corecore-web', 'idpass', 'bulunabilirlik', 'genux', 'safeboard']) assert.ok(names.includes(name), name);
  assert.ok(REPOS.every((r) => r.licence === 'MIT'));
  assert.doesNotMatch(JSON.stringify(ecosystem), /titanlar|agency|crmail|tesvikdestek|v1test|metaops|astor/i);
  assert.ok(UI);
});

test('every planned product has one plain sentence in four languages', async () => {
  const { groups } = await import('../src/lib/products.mjs');
  for (const item of groups.flatMap((group) => group.items)) {
    const note = item.description ?? PRODUCT_NOTES[item.slug];
    for (const locale of ['tr-TR', 'en-GB', 'de-DE', 'en-US']) {
      assert.ok(note?.[locale], `${item.slug} ${locale}`);
      assert.doesNotMatch(note[locale], /[?;–—·→]/, item.slug);
    }
  }
});

test('the ecosystem and the open source page know the same repositories', async () => {
  const { REPOSITORIES } = await import('../src/data/open-source.mjs');
  const all = REPOSITORIES.flatMap((group) => group.items.map((item) => item.repo));
  const names = REPOS.map((r) => r.name);
  assert.deepEqual(names.filter((name) => !all.includes(name)), []);
  // The texts name these numbers: seven of ten, three are product websites.
  assert.deepEqual([all.length, names.length], [10, 7]);
});

test('no built page uses an id twice', async () => {
  const { readdirSync, readFileSync, existsSync } = await import('node:fs');
  if (!existsSync('dist')) return;
  for (const file of readdirSync('dist', { recursive: true }).filter((name) => name.endsWith('.html'))) {
    const ids = [...readFileSync(`dist/${file}`, 'utf8').replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${file}: ${ids.filter((id, i) => ids.indexOf(id) !== i)}`);
  }
});
