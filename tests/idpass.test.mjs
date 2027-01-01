// The product is called idpass everywhere, its old addresses still lead to the new ones, and the texts of its
// page have the same shape and the same figures in every language, in short whole sentences.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { site } from '../src/site.config.mjs';
import { translator } from '../src/i18n/pick.mjs';
import { withAmerican } from '../src/i18n/american.mjs';
import { idpassPage } from '../src/data/idpass.mjs';

const root = new URL('../', import.meta.url);
const record = (path) => withAmerican(parse(readFileSync(new URL(`src/content/${path}.yaml`, root), 'utf8')));
const OLD_NAME = /idp[ _]pass/i;

test('the product is called idpass', () => {
  assert.equal(site.idpass.name, 'idpass');
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' }).split('\0').filter((f) => /\.(md|mdx|mjs|js|ts|astro|json|yaml|yml|html|txt|svg|csv)$/.test(f));
  assert.ok(files.length > 100);
  const left = files.filter((f) => {
    try {
      return OLD_NAME.test(readFileSync(new URL(f, root), 'utf8'));
    } catch (error) {
      if (error.code === 'ENOENT') return false;
      throw error;
    }
  });
  // This file names the old spelling to look for it.
  assert.deepEqual(left.filter((f) => !/^tests\/idpass\./.test(f)), []);
});

test('new addresses say idpass and the old ones stay on the record', () => {
  const old = {
    'portfolio/idp-pass': { 'de-DE': 'idp-pass', 'en-GB': 'idp-pass', 'en-US': 'idp-pass', 'tr-TR': 'idp-pass' },
    'news/idpass-investment': { 'de-DE': 'atonota-beteiligt-sich-an-idp-pass', 'en-GB': 'atonota-invests-in-idp-pass', 'en-US': 'atonota-invests-in-idp-pass', 'tr-TR': 'atonota-idp-passe-yatirim-yapiyor' },
  };
  for (const [path, slugs] of Object.entries(old)) {
    const entry = record(path);
    assert.deepEqual(entry.old_slugs, slugs, path);
    for (const locale of LOCALE_CODES) {
      assert.match(entry.translations[locale].slug, /idpass/, `${path} ${locale}`);
      assert.doesNotMatch(entry.translations[locale].slug, /idp-pass/, `${path} ${locale}`);
    }
  }
  for (const locale of LOCALE_CODES) assert.equal(record('portfolio/idp-pass').translations[locale].slug, 'idpass');
});

const pages = Object.fromEntries(['tr-TR', 'en-GB', 'de-DE', 'en-US'].map((l) => [l, idpassPage(translator(l))]));
const steps = (flow) => [...flow.steps, ...flow.choice.options.flatMap((o) => o.steps)];
const sentences = (p) => [
  p.flow.story, p.flow.note, p.flow.choice.hint, ...steps(p.flow).map((s) => s.does), p.labels.text, ...p.labels.items.map((l) => l.text),
  ...p.sections.flatMap((s) => [s.lead, s.note, ...(s.items ?? []).map((i) => i.text), ...(s.steps ?? [])]),
].filter(Boolean);
const names = (p) => [
  p.flow.title, p.flow.choice.title, ...p.flow.stops, ...p.flow.choice.options.map((o) => o.label), ...steps(p.flow).flatMap((s) => [s.who, s.screen.title, ...s.screen.rows.flatMap((r) => r.slice(0, 2))]),
  p.labels.title, ...p.labels.items.map((l) => l.label), ...p.sections.flatMap((s) => [s.title, ...(s.items ?? []).map((i) => i.title)]),
];
const figures = (text) => (text.match(/\d+(?:[.,:]\d+)*/g) ?? []).map((n) => n.replace(/[.,:]/g, '')).sort();

test('the page covers every part of the product that was asked for', () => {
  const ids = pages['tr-TR'].sections.map((s) => s.id);
  assert.deepEqual(ids, ['people', 'sign-in', 'recovery', 'second-step', 'devices', 'organisation', 'roles', 'deletion', 'records', 'backup', 'developers', 'licence', 'status', 'limits']);
  assert.deepEqual(pages['tr-TR'].labels.items.map((l) => l.id), ['code', 'extra', 'trial', 'none']);
  // Every label that an item carries is explained.
  const used = new Set(pages['tr-TR'].sections.flatMap((s) => (s.items ?? []).map((i) => i.state)).filter(Boolean));
  assert.deepEqual([...used].sort(), ['code', 'extra', 'none', 'trial']);
});

for (const [locale, page] of Object.entries(pages)) {
  test(`short whole sentences without questions in ${locale}`, () => {
    for (const text of [...sentences(page), ...names(page)]) {
      assert.ok(typeof text === 'string' && text.trim() === text && text, 'empty text');
      assert.doesNotMatch(text, /[;?–—·→]|\s\/\s|'/, text);
    }
    for (const text of names(page)) assert.doesNotMatch(text, /\.$/, `no full stop in ${text}`);
    for (const text of sentences(page)) {
      assert.match(text, /\.$/, text);
      for (const s of text.split(/(?<=\.)\s+/)) assert.ok(s.split(/\s+/).length <= 15, `more than 15 words: ${s}`);
    }
    assert.deepEqual(figures([...sentences(page), ...names(page)].join(' ')), figures([...sentences(pages['tr-TR']), ...names(pages['tr-TR'])].join(' ')), 'same figures as Turkish');
  });
}
