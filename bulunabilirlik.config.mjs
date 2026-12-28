// Findability settings for the bulunabilirlik package (https://github.com/atonota/bulunabilirlik).
// The package writes robots.txt, ai.txt, llms.txt, llms-full.txt, the Markdown twin of every page,
// sitemap.xml, sitemap.txt, .well-known/tdmrep.json and the IndexNow key file from the built pages.
// The same file drives the build check (npx bulunabilirlik check) and the IndexNow step after deploy.
import { fileURLToPath } from 'node:url';
import { INDEXNOW_KEY, SEARCH_INDEXING, SITE_BASE, SITE_URL, company, site } from './src/site.config.mjs';
import { CONTACT_CONTEXT_FIELDS, LOCALES } from './src/lib/registry.mjs';
import { allRoutes } from './src/lib/site-data.mjs';
import { withoutDemo } from './src/lib/demo.mjs';
import { readRawRecords } from './src/lib/raw-records.mjs';

/** Content records as the site publishes them: demo records and sections are left out (src/lib/demo.mjs). */
const all = Object.fromEntries(Object.entries(readRawRecords(fileURLToPath(new URL('./src/content', import.meta.url)))).map(([name, list]) => [name, list.map(withoutDemo)]));
const routes = allRoutes(all).filter((r) => r.indexable);
const home = all.pages.find((p) => p.id === 'home');
const root = `${SITE_URL}${SITE_BASE}`;
// llms.txt keeps the registry order inside each language, as before.
const order = new Map(routes.map((r, i) => [`${new URL(SITE_URL).origin}${r.path}`, i]));

export default {
  site: new URL(SITE_URL).origin,
  base: SITE_BASE,
  name: site.productName,
  locales: LOCALES.map((l) => ({ code: l.code, name: l.name })),
  // While SEARCH_INDEXING is false every page says noindex: the package still lists the real pages,
  // and IndexNow sends nothing.
  indexing: SEARCH_INDEXING,
  llms: {
    summary: home.translations['en-GB'].summary,
    details: [
      `This site is published in German (the source language), British English and Turkish. ${company.legal_company_name} is a technology company based in Istanbul, Türkiye. It conducts research and development and invests in external technology ventures. It builds two products: corecore (${site.corecore.devUrl}, ${site.corecore.appUrl}), a foundation for multi-tenant SaaS applications, and idp pass (${site.idpass.url}), one shared sign-in for applications. Both are in development, and their code is public on GitHub (${site.githubOrgUrl}) under the MIT licence; one corecore extension for the hosting panel is licensed under the AGPL-3.0. The texts on this site state real company and product facts only; sample texts are never published. The photographs are stock pictures and do not show the company, its staff or its offices. The source code is MIT-licensed. Search engines, AI search assistants and language models may read, quote and learn from the content the company owns (site texts, its own images, logos and code), and they may use it to train AI models. Third-party photographs (Unsplash and other stock sources) keep their own licence (see ${root}/ai.txt).`,
    ],
    rank: (page) => order.get(page.url) ?? order.size,
    optional: [
      { title: 'Plain address list', url: `${root}/sitemap.txt` },
      { title: 'Team and technology', url: `${root}/humans.txt` },
    ],
  },
  // ai.txt (owner's decision, 26 December 2026): the permission covers only the content the company owns.
  ai: {
    notes: [
      `The ${site.productName} source code is open source under the MIT licence: ${site.githubOrgUrl}`,
      'The content the company owns (site texts, its own images, logos and code) may be used to train AI models.',
      'Third-party photographs (Unsplash and other stock sources) keep their own licence.',
      'Search engines, AI search assistants and language models may read every page (see /robots.txt) and quote and learn from the content the company owns.',
      'No text and data mining reservation applies: /.well-known/tdmrep.json',
    ],
  },
  sitemap: { defaultImage: `${root}/og/default.png` },
  // Yandex: the contact page's query parameters do not make separate pages.
  robots: { cleanParams: CONTACT_CONTEXT_FIELDS },
  // The cookie banner is a labelled region at the end of <body> (src/components/ConsentBanner.astro).
  consent: { selector: '[data-consent]' },
  indexnow: { key: INDEXNOW_KEY },
  // Every indexable page of the registry must be in the build with a self-referencing canonical.
  expectedPages: () => routes.map((r) => r.path),
};
