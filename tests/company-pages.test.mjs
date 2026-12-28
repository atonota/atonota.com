import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { LOCALE_CODES } from '../src/lib/registry.mjs';

const page = id => parse(readFileSync(new URL(`../src/content/pages/${id}.yaml`, import.meta.url), 'utf8'));

for (const locale of LOCALE_CODES) {
  test(`Product vision is distinct from current availability in ${locale}`, () => {
    const portfolio = page('portfolio');
    const first = portfolio.sections[0];
    const intro = portfolio.translations[locale].texts[first.id];
    assert.match(intro.md, /\]\(\/~page\/product_vision\)/);
    assert.match(JSON.stringify(intro), /\b73\b/);
    assert.match(JSON.stringify(intro), /\b8\b/);
    for (const id of ['about', 'vision', 'research']) {
      assert.match(JSON.stringify(page(id).translations[locale].texts), /\]\(\/~page\/product_vision\)/);
    }
    const details = parse(readFileSync(new URL('../src/content/portfolio/corecore.yaml', import.meta.url), 'utf8'));
    assert.match(details.translations[locale].body, /\]\(\/~page\/product_vision\)/);
  });

  test(`Portfolio separates application stages and planned integrations in ${locale}`, () => {
    const [path, developing, planned] = {
      'tr-TR': ['tr/urunler', 'Geliştiriliyor', 'Planlandı'],
      'en-GB': ['en-gb/products', 'In development', 'Planned'],
      'de-DE': ['de/produkte', 'In Entwicklung', 'Geplant'],
    }[locale];
    const portfolio = page('portfolio');
    const { texts } = portfolio.translations[locale];
    const apps = portfolio.sections.find(section => section.id === 'applications');
    assert.deepEqual(apps.items.map(item => item.id), ['hrms-tr', 'crm', 'webshop']);
    for (const { id } of apps.items) {
      assert.equal(texts[id].target, `{{corecore_app}}/${path}/${id}`);
      assert.ok(texts[id].text.startsWith(id === 'hrms-tr' ? developing : planned));
    }
    for (const key of ['suite', 'modules']) assert.ok(texts[key].text.startsWith(planned));
    const suite = portfolio.sections.find(section => section.id === 'suite');
    assert.deepEqual(suite.items.map(item => texts[item.id].title),
      ['Mail', 'Drive', 'Calendar', 'Meet', 'Writer', 'Sheets', 'Slides', 'Draw']);
    const details = parse(readFileSync(new URL('../src/content/portfolio/corecore.yaml', import.meta.url), 'utf8'));
    const { body } = details.translations[locale];
    for (const phrase of ['SDK', 'Cloud', 'HRMS TR', '/~page/portfolio']) assert.ok(body.includes(phrase));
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
      assert.match(texts.intro.md, /{{site_repo}}\/security\/advisories\/new/);
      assert.doesNotMatch(summary, /{{company}}\./);
    }
    assert.match(JSON.stringify(page('contact').translations[locale]), /\/~page\/trust/);
    assert.match(JSON.stringify(page('portfolio').translations[locale]), /\/~page\/approach/);
  });
}
