// The open source page: every text exists in three languages, every claim keeps its limit, and every
// number on the page stands beside its source.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { AI_NOTE, CASES, COMPARE, MIT, OPTIONS, READERS, REPOSITORIES, REPOSITORY_HEAD, SCOPE, VALUES, VIEW, WORLD } from '../src/data/open-source.mjs';

const all = { AI_NOTE, CASES, COMPARE, MIT, OPTIONS, READERS, REPOSITORIES, REPOSITORY_HEAD, SCOPE, VALUES, VIEW, WORLD };
const page = parse(readFileSync(new URL('../src/content/pages/open_source.yaml', import.meta.url), 'utf8'));
/** Every [Turkish, English, German] text with the path that leads to it. */
const texts = [];
const walk = (value, path) => {
  if (Array.isArray(value) && value.length === 3 && value.every((v) => typeof v === 'string')) return texts.push([path, value]);
  if (value && typeof value === 'object') for (const [key, item] of Object.entries(value)) walk(item, `${path}.${key}`);
};
walk(all, 'data');
for (const [locale, tr] of Object.entries(page.translations)) for (const [id, item] of Object.entries(tr.texts)) for (const [field, text] of Object.entries(item)) texts.push([`yaml.${locale}.${id}.${field}`, [text]]);

test('every text is written in all three languages and asks no question', () => {
  assert.ok(texts.length > 60);
  for (const [path, versions] of texts) {
    for (const text of versions) {
      assert.ok(text.trim(), path);
      assert.doesNotMatch(text.replace(/\]\([^)]*\)/g, ']'), /[?!;—–·→]/, path);
    }
    if (versions.length === 3 && versions[0].length > 40) assert.equal(new Set(versions).size, 3, path);
  }
});

test('sentences stay short: no Turkish sentence has more than 18 words', () => {
  for (const [path, versions] of texts) {
    if (path.startsWith('yaml.') && !path.startsWith('yaml.tr')) continue;
    for (const sentence of versions[0].split(/(?<=[.:])\s+/)) assert.ok(sentence.split(/\s+/).length <= 18, `${path}: ${sentence}`);
  }
});

test('each situation compares three options and names the weak side of open source', () => {
  assert.deepEqual(CASES.map((item) => item.id), ['price', 'closure', 'audit', 'move', 'ai', 'upkeep']);
  assert.equal(OPTIONS.length, 3);
  for (const item of CASES) {
    assert.equal(item.results.length, OPTIONS.length, item.id);
    assert.equal(item.weak.length, 3, item.id);
  }
});

test('four readers, and the investor text gives no advice and no promise of return', () => {
  assert.deepEqual(READERS.map((item) => item.id), ['customer', 'founder', 'developer', 'investor']);
  const investor = JSON.stringify(READERS[3]);
  for (const phrase of ['yatırım önerisi değildir', 'not investment advice', 'keine Anlageempfehlung']) assert.ok(investor.includes(phrase), phrase);
});

test('each event of the timeline has a date and a link to its source', () => {
  for (const event of WORLD.events) {
    assert.match(event.date, /^\d{4}-\d{2}(-\d{2})?$/);
    assert.ok(event.sources.length);
    for (const { href } of event.sources) assert.match(href, /^https:\/\//);
  }
  const hosts = WORLD.events.flatMap((event) => event.sources.map(({ href }) => new URL(href).host));
  for (const host of ['learn.microsoft.com', 'devblogs.microsoft.com', 'github.com', 'papers.ssrn.com', 'arxiv.org']) assert.ok(hosts.includes(host), host);
  assert.match(JSON.stringify(WORLD.events.find((event) => event.date === '2024-01')), /tahmin.*estimate.*Schätzung/s);
  assert.match(WORLD.note[0], /Microsoft.*ortaklık/);
});

test('the first section says that the products are not available yet', () => {
  for (const [i, phrase] of ['henüz kullanıma hazır değil', 'not yet available', 'noch nicht verfügbar'].entries()) assert.ok(VIEW.status[i].includes(phrase), phrase);
});

test('a built text copy for AI keeps words apart (when a build exists)', { skip: !existsSync('dist/tr/acik-kaynak.md') }, () => {
  for (const path of ['tr/acik-kaynak', 'de/open-source', 'en-gb/open-source', 'en-us/open-source']) {
    const copy = readFileSync(`dist/${path}.md`, 'utf8');
    assert.doesNotMatch(copy, /\p{L}\.NET/u, path);
    for (const [i, locale] of ['tr', 'en', 'de'].entries()) if (path.startsWith(locale)) assert.ok(!copy.includes(CASES[0].label[i] + CASES[1].label[i]), path);
    assert.doesNotMatch(copy, /\)\[/, path);
  }
});

test('the page names what the MIT licence does not cover, as the terms of use do', () => {
  for (const [i, phrase] of [/metinleri, grafikleri ve tasarımı MIT/, /texts, graphics and design of this website/, /Texte, Grafiken und Gestaltung dieser Website/].entries()) {
    assert.match(MIT.brand[i], phrase);
    assert.match(SCOPE.note[i], /MIT/);
  }
});

test('the repository list names the ten checked projects', () => {
  const names = REPOSITORIES.flatMap((group) => group.items.map((item) => item.repo));
  assert.deepEqual([...names].sort(), ['atonota.com', 'bulunabilirlik', 'corecore', 'corecore-web', 'corecore.app', 'corecore.dev', 'genux', 'idpass', 'idpass.dev', 'safeboard']);
});

test('the record keeps the contribution and private reporting routes and drops the outdated licence note', () => {
  assert.ok(page.sections.length >= 2);
  for (const tr of Object.values(page.translations)) {
    const body = JSON.stringify(tr);
    for (const target of ['/~page/trust', '/~page/contact']) assert.ok(body.includes(target), target);
    assert.doesNotMatch(body, /ilgili sürümün lisans dosyasına bakın|check the licence file for the version|Lizenzdatei der jeweiligen Version/);
  }
});
