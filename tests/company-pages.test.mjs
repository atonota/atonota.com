import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { withAmerican } from '../src/i18n/american.mjs';
import { parse } from 'yaml';
import { LOCALE_CODES } from '../src/lib/registry.mjs';

const page = id => withAmerican(parse(readFileSync(new URL(`../src/content/pages/${id}.yaml`, import.meta.url), 'utf8')));

for (const locale of LOCALE_CODES) {
  test(`Product vision is distinct from current availability in ${locale}`, () => {
    const vision = page('product_vision').translations[locale];
    assert.match(vision.summary, /\b73\b/);
    assert.ok(vision.texts.index.portfolio);
    assert.ok(page('product_status').translations[locale].texts.content.definition);
    const details = withAmerican(parse(readFileSync(new URL('../src/content/portfolio/corecore.yaml', import.meta.url), 'utf8')));
    assert.match(details.translations[locale].body, /\]\(\/~page\/product_vision\)/);
  });

  test(`Portfolio separates development, planned products and external investment in ${locale}`, () => {
    const portfolio = page('portfolio');
    const {texts, summary} = portfolio.translations[locale];
    assert.equal(portfolio.sections[0].id, 'disclosure');
    assert.doesNotMatch(JSON.stringify({texts,summary}), /73/);
    assert.match(texts.disclosure.md, /December 2025|Dezember 2025|Aralık 2025/);
    for (const slug of ['corecore', 'idp-pass']) assert.ok(texts.disclosure.md.includes('/~portfolio/' + slug));
    assert.match(texts.disclosure.md, /\/~page\/approach/);
    const details = withAmerican(parse(readFileSync(new URL('../src/content/portfolio/corecore.yaml', import.meta.url), 'utf8')));
    const {body} = details.translations[locale];
    for (const target of ['/~portfolio/idp-pass', '/~page/product_status', '/~page/product_vision']) assert.ok(body.includes(target));
  });

  test(`Company pages and private reporting channel in ${locale}`, () => {
    for (const id of ['vision', 'research', 'open_source', 'trust', 'approach', 'partners']) {
      const record = page(id);
      assert.equal(record.translations[locale].status, 'published');
      assert.ok(!record.demo);
      assert.ok(record.sections.length >= 2);
    }
    assert.match(page('trust').translations[locale].texts.intro.lead, /{{email}}/);
    for (const id of ['contact', 'trust']) {
      const { texts, summary } = page(id).translations[locale];
      if (id === "trust") assert.match(texts.intro.md, /{{site_repo}}\/security\/advisories\/new/);
      assert.doesNotMatch(summary, /{{company}}\./);
    }
    assert.match(JSON.stringify(page('contact').translations[locale]), /\/~page\/trust/);
    assert.match(JSON.stringify(page('portfolio').translations[locale]), /\/~page\/approach/);
  });
}

test('Corporate topics remain distinct from technical scenarios and founder applications', () => {
  const about = page('about').translations['tr-TR'];
  assert.match(about.summary, /sermaye/i);
  assert.doesNotMatch(JSON.stringify(about), /sensör|prototip|üretim hattı/i);
  assert.equal(page('ecosystem').translations['tr-TR'].title, 'Teknoloji ekosistemi');
  for (const locale of ['tr-TR','en-GB','de-DE']) {
    assert.equal(page('work').sections.find(s => s.id === 'focus').items.length, 3);
    assert.ok(page('research').translations[locale].texts.method.md);
    assert.ok(page('vision').translations[locale].texts.horizon.md);
  }
});
