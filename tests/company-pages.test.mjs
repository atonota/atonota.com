import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { LOCALE_CODES } from '../src/lib/registry.mjs';

const page = id => parse(readFileSync(new URL(`../src/content/pages/${id}.yaml`, import.meta.url), 'utf8'));

for (const locale of LOCALE_CODES) {
  test(`Product vision is distinct from current availability in ${locale}`, () => {
    const portfolio = page('portfolio');
    const first = portfolio.sections.find(s => s.id === "roadmap");
    const intro = portfolio.translations[locale].texts[first.id];
    assert.match(intro.md, /\]\(\/~page\/product_vision\)/);
    assert.match(portfolio.translations[locale].summary, /\b73\b/);
    assert.match(portfolio.translations[locale].summary, /sekiz|eight|acht/i);
    for (const id of ['about', 'vision', 'research']) {
      assert.match(JSON.stringify(page(id).translations[locale].texts), /\]\(\/~page\/product_vision\)/);
    }
    const details = parse(readFileSync(new URL('../src/content/portfolio/corecore.yaml', import.meta.url), 'utf8'));
    assert.match(details.translations[locale].body, /\]\(\/~page\/product_vision\)/);
  });

  test(`Portfolio separates development, planned products and external investment in ${locale}`, () => {
    const portfolio = page('portfolio');
    const {texts, summary} = portfolio.translations[locale];
    assert.deepEqual(portfolio.sections.slice(0,3).map(s=>s.id), ['showcase','roadmap','external']);
    assert.match(summary, /{{corecore}}/);
    assert.match(summary, /{{idpass}}/);
    assert.match(summary, /geliştiriliyor|in development|in Entwicklung/i);
    assert.match(summary, /açık değil|not yet available|noch nicht nutzbar/i);
    assert.match(texts.external.md, /\/~page\/approach/);
    const details = parse(readFileSync(new URL('../src/content/portfolio/corecore.yaml', import.meta.url), 'utf8'));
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
