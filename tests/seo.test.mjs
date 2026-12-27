// Node tests for the metadata helpers (run: npm run test:scripts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dublinCore, jsonLdGraph, jsonLdScript, metaDescription, pageType, plainText } from '../src/lib/seo.mjs';
import { parse } from 'yaml';
import { company, site } from '../src/site.config.mjs';

const base = {
  siteUrl: 'https://example.org',
  url: 'https://example.org/de/x',
  locale: 'de-DE',
  name: 'X',
  description: 'Y',
  org: { name: 'Org', logo: 'https://example.org/icons/icon-512.png', github: 'https://github.com/example', sameAs: [] },
  siteName: 'Org',
  pageType: 'WebPage',
  breadcrumbs: [{ name: 'Start', url: 'https://example.org/de' }, { name: 'X', url: 'https://example.org/de/x' }],
};

test('the graph links organisation, website, page and breadcrumbs by id', () => {
  const g = jsonLdGraph(base)['@graph'];
  const page = g.find((n) => n['@type'] === 'WebPage');
  assert.equal(page.isPartOf['@id'], 'https://example.org/#website');
  assert.equal(page.breadcrumb['@id'], 'https://example.org/de/x#breadcrumb');
  assert.equal(g.find((n) => n['@type'] === 'BreadcrumbList').itemListElement[1].position, 2);
  assert.deepEqual(g.find((n) => n['@type'] === 'Organization').sameAs, ['https://github.com/example'], 'sameAs always names the GitHub organisation');
});

test('the organisation carries its legal name, postal address and tax number when they are known', () => {
  const org = (o) => jsonLdGraph({ ...base, org: { ...base.org, ...o } })['@graph'].find((n) => n['@type'] === 'Organization');
  const real = org({ legalName: 'AtonotA Arge Teknolojileri A.Ş.', address: { street: 'Street 1', postal_code: '34490', locality: 'Başakşehir', region: 'İstanbul', country: 'TR' }, taxID: '5050332467' });
  assert.equal(real.legalName, 'AtonotA Arge Teknolojileri A.Ş.');
  assert.deepEqual(real.address, { '@type': 'PostalAddress', streetAddress: 'Street 1', postalCode: '34490', addressLocality: 'Başakşehir', addressRegion: 'İstanbul', addressCountry: 'TR' });
  assert.equal(real.taxID, '5050332467');
  const bare = org({});
  assert.equal(bare.address, undefined);
  assert.equal(bare.taxID, undefined);
});

test('each record type becomes its schema.org type with the required fields', () => {
  const of = (main) => jsonLdGraph({ ...base, main })['@graph'].at(-1);
  // A portfolio company is its own Organization, owned by the holding.
  const company = of({ type: 'Organization', url: 'https://corecore.dev', foundingDate: '2025' });
  assert.deepEqual([company['@type'], company.url, company.foundingDate, company.parentOrganization['@id']], ['Organization', 'https://corecore.dev', '2025', 'https://example.org/#organization']);
  const report = of({ type: 'Report', datePublished: '2026-03-27' });
  assert.deepEqual([report['@type'], report.headline, report.datePublished, report.publisher['@id']], ['Report', 'X', '2026-03-27', 'https://example.org/#organization']);
  assert.equal(of({ type: 'SoftwareApplication' })['@type'], 'SoftwareApplication');
  // A product of the company: its own site, its licence and its public code, published by the company.
  const product = of({ type: 'SoftwareApplication', url: 'https://corecore.dev', license: 'MIT', codeRepository: 'https://github.com/atonota/corecore' });
  assert.deepEqual([product.url, product.license, product.sameAs, product.publisher['@id']], ['https://corecore.dev', 'https://opensource.org/license/mit', ['https://github.com/atonota/corecore'], 'https://example.org/#organization']);
  assert.equal(of({ type: 'NewsArticle', datePublished: '2026-11-12' }).datePublished, '2026-11-12');
  assert.equal(of({ type: 'Event', startDate: '2027-01-21' }).location['@type'], 'VirtualLocation');
  const job = of({ type: 'JobPosting', descriptionHtml: '<p>a</p>', datePosted: '2026-11-30', location: 'Berlin' });
  assert.deepEqual([job.title, job.datePosted, job.hiringOrganization['@id']], ['X', '2026-11-30', 'https://example.org/#organization']);
  const faq = jsonLdGraph({ ...base, faq: [{ q: 'Q?', a: 'A.' }] })['@graph'].at(-1);
  assert.equal(faq.mainEntity[0].acceptedAnswer.text, 'A.');
  assert.ok(!JSON.stringify(jsonLdGraph({ ...base, main: { type: 'Article' } })).match(/Rating|Review/));
});

test('JSON-LD cannot close its script tag; text helpers', () => {
  assert.ok(!jsonLdScript({ a: '</script><b>' }).includes('</script>'));
  assert.equal(plainText('<p>A &amp; <b>B</b></p>'), 'A & B');
  assert.equal(pageType('about'), 'AboutPage');
  assert.equal(pageType('leadership'), 'AboutPage');
  assert.equal(pageType('contact'), 'ContactPage');
  for (const id of ['portfolio', 'news', 'careers', 'reports', 'presentations']) assert.equal(pageType(id), 'CollectionPage', id);
  assert.equal(pageType('impressum'), 'WebPage');
});

test('Dublin Core covers the fifteen-element subset the site uses', () => {
  const names = dublinCore({ title: 'T', description: 'D', creator: 'C', subject: ['a', ''], date: '2026-11-30', url: 'u', locale: 'de-DE', rights: 'MIT', modified: '2026-11-30' }).map(([n]) => n);
  for (const n of ['DC.title', 'DC.description', 'DC.creator', 'DC.publisher', 'DC.subject', 'DC.date', 'DC.type', 'DC.format', 'DC.identifier', 'DC.language', 'DC.rights', 'DCTERMS.modified']) assert.ok(names.includes(n), n);
});

test('theme colours equal the --c-bg tokens of both schemes', () => {
  const tokens = readFileSync('src/styles/tokens.css', 'utf8');
  const bgs = [...tokens.matchAll(/--c-bg: (#[0-9a-f]{6});/g)].map((m) => m[1]);
  assert.equal(site.themeColor.light, bgs[0]);
  assert.equal(site.themeColor.dark, bgs[1]);
});

test('meta descriptions stay within 160 characters, cut after a sentence or a word', () => {
  assert.equal(metaDescription('Kurz.'), 'Kurz.');
  const long = `${'Erster Satz mit genug Wörtern, damit er weit über siebzig Zeichen hinausgeht und trotzdem endet.'} ${'Zweiter Satz '.repeat(10)}`;
  assert.ok(metaDescription(long).length <= 160);
  assert.match(metaDescription(long), /endet\.$/);
  assert.match(metaDescription('Wort '.repeat(60)), /…$/);
  assert.ok(metaDescription('Wort '.repeat(60)).length <= 160);
});

test('the company names its GitHub, LinkedIn and YouTube pages', () => {
  assert.deepEqual(
    company.social_links.map((l) => l.url),
    [site.githubOrgUrl, 'https://www.linkedin.com/company/atonota/', 'https://www.youtube.com/@atonota'],
  );
});

test('every legal page that carries the draft notice states the day its own text last changed', () => {
  const folder = new URL('../src/content/pages/', import.meta.url);
  const legal = readdirSync(folder).filter((f) => f.endsWith('.yaml')).map((f) => parse(readFileSync(new URL(f, folder), 'utf8'))).filter((r) => r.legal);
  assert.ok(legal.length >= 5, 'the legal pages are found');
  for (const record of legal) assert.match(String(record.written ?? ''), /^\d{4}-\d{2}-\d{2}$/, `${record.id}: written`);
});
