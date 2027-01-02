// The trust centre makes claims, so its data is held to rules: every claim names its state, every state
// except "none" carries a source that opens, and no text promises what the company cannot show.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { withAmerican } from '../src/i18n/american.mjs';
import { PAGE_REGISTRY } from '../src/lib/registry.mjs';
import { CHECKED, CLAIMS, COMMITS, GAPS, JOURNEYS, PRINCIPLES, ROLES, STATUSES, TOPICS, proofHref } from '../src/data/trust.mjs';

const LANGS = ['tr-TR', 'en-GB', 'de-DE'];
const claim = (id) => CLAIMS.find((c) => c.id === id);
/** Every translated text in a value, as [language, text]. */
const texts = (value) => {
  if (!value || typeof value !== 'object') return [];
  if (LANGS.some((l) => l in value)) {
    assert.deepEqual(Object.keys(value).sort(), [...LANGS].sort(), JSON.stringify(value).slice(0, 90));
    return Object.entries(value);
  }
  return Object.values(value).flatMap(texts);
};
const ALL = [TOPICS, STATUSES, CLAIMS, GAPS, JOURNEYS, PRINCIPLES, ROLES];

test('every claim has a topic, a product, a state and a date of review', () => {
  assert.match(CHECKED, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(STATUSES.map((s) => s.id), ['live', 'building', 'none']);
  assert.equal(new Set(CLAIMS.map((c) => c.id)).size, CLAIMS.length);
  for (const c of CLAIMS) {
    assert.ok(STATUSES.some((s) => s.id === c.status), c.id);
    assert.ok(TOPICS.some((t) => t.id === c.topic), c.id);
    assert.ok(['site', 'corecore', 'idpass', 'all'].includes(c.scope), c.id);
  }
  for (const t of TOPICS) assert.ok(CLAIMS.some((c) => c.topic === t.id), `a claim on ${t.id}`);
});

test('a claim that works or is being built has evidence, and a product is never called live', () => {
  for (const c of CLAIMS) {
    if (c.status !== 'none') assert.ok(c.proof?.length, `${c.id} has evidence`);
    // A protection in development must open its code or a test, not only a document.
    if (c.status === 'building') assert.ok(c.proof.some((p) => ['code', 'test'].includes(p.kind)), `${c.id} shows code or a test`);
    if (['corecore', 'idpass'].includes(c.scope)) assert.notEqual(c.status, 'live', `${c.id}: the products are not open yet`);
  }
});

test('evidence is a file at a fixed version of a public repository, a page or a file of this site', () => {
  for (const sha of Object.values(COMMITS)) assert.match(sha, /^[0-9a-f]{40}$/);
  for (const c of [...CLAIMS, ...GAPS]) {
    for (const p of c.proof ?? []) {
      if (p.page) {
        assert.ok(PAGE_REGISTRY[p.page], `${c.id}: ${p.page}`);
      } else if (p.file) {
        assert.ok(existsSync(new URL(`../src/pages/${p.file}.ts`, import.meta.url)), `${c.id}: ${p.file}`);
      } else {
        assert.match(proofHref(p), /^https:\/\/github\.com\/atonota\/[a-z.-]+\/blob\/[0-9a-f]{40}\/[\w./-]+(\?plain=1#L\d+)?$/, c.id);
        assert.doesNotMatch(p.path, /\.env|advisor|gitleaks|secret|PROJECT-RECORD|runbook/i, c.id);
      }
    }
  }
});

test('the journey, the principles and the role paths point to existing claims', () => {
  assert.deepEqual(JOURNEYS.map((j) => j.id), ['site', 'products']);
  for (const j of JOURNEYS) {
    assert.ok(j.steps.length >= 5);
    for (const s of j.steps) assert.ok(claim(s.claim)?.limit && s.what && s.where && s.who, `${j.id}/${s.id}`);
  }
  assert.ok(PRINCIPLES.length >= 4 && PRINCIPLES.length <= 6);
  for (const p of PRINCIPLES) assert.ok(p.claim ? claim(p.claim) : p.hash, p.id);
  assert.deepEqual(ROLES.map((r) => r.id), ['user', 'customer', 'researcher', 'auditor']);
  for (const r of ROLES) for (const l of r.links) assert.ok(l.page ? PAGE_REGISTRY[l.page] : /^#[a-z-]+$/.test(l.hash), r.id);
});

test('the texts exist in three languages, ask no questions and promise nothing unproven', () => {
  const list = ALL.flatMap(texts);
  assert.ok(list.length > 100);
  for (const [, text] of list) {
    assert.ok(text.trim());
    assert.doesNotMatch(text, /[?!;·–—]/, text);
    assert.doesNotMatch(text, /fully compliant|military|unbreakable|kırılamaz|tam uyumlu|askeri|%100|99[.,]9|vollständig konform|unknackbar|Apple/i, text);
  }
  // Other companies are named only as receivers of data, in the step about measurement.
  const measure = new Set(texts(JOURNEYS[0].steps.find((s) => s.id === 'choose')).map(([, text]) => text));
  for (const [, text] of list) if (!measure.has(text)) assert.doesNotMatch(text, /Google|Microsoft|Yandex/i, text);
  // Names of audits and certificates stand only where the page says that there is none.
  const claimed = [TOPICS, PRINCIPLES, ROLES, JOURNEYS, CLAIMS.filter((c) => c.status !== 'none')].flatMap(texts);
  for (const [, text] of claimed) assert.doesNotMatch(text, /ISO ?\d|SOC ?2/i, text);
});

test('the page names what is missing: audit, certificate, status page, incident report, response time', () => {
  for (const id of ['audit', 'certificate', 'status-page', 'incidents', 'response-time']) assert.ok(GAPS.some((g) => g.id === id), id);
});

test('the report section asks no questions and keeps both private channels in every language', () => {
  const page = withAmerican(parse(readFileSync(new URL('../src/content/pages/trust.yaml', import.meta.url), 'utf8')));
  for (const [locale, { texts: t, summary }] of Object.entries(page.translations)) {
    assert.doesNotMatch(JSON.stringify([t, summary]), /\?/, locale);
    assert.match(t.intro.lead, /{{email}}/);
    assert.match(t.intro.md, /{{site_repo}}\/security\/advisories\/new/);
    for (const id of ['scope', 'impact', 'details', 'omit']) assert.ok(t[id], `${locale} ${id}`);
  }
});
