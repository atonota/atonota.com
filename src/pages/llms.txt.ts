import type { APIRoute } from 'astro';
import { loadSite } from '../lib/content';
import { site, company, SITE_URL, SITE_BASE } from '../site.config.mjs';
import { LOCALES, absolute } from '../lib/registry.mjs';

// llms.txt (https://llmstxt.org): a short guide for language models with every published,
// indexable page per language. The full text of those pages is in llms-full.txt.
export const GET: APIRoute = async () => {
  const { records, routes } = await loadSite();
  const home = records.pages.find((p) => p.id === 'home');
  const en = home.translations['en-GB'];
  const lines = [
    `# ${site.productName}`,
    '',
    `> ${en.summary}`,
    '',
    `This site is published in German (the source language), British English and Turkish. ${company.legal_company_name} is a technology company based in Istanbul, Türkiye. It builds two products: corecore (${site.corecore.devUrl}, ${site.corecore.appUrl}), a foundation for multi-tenant SaaS applications, and idp pass (${site.idpass.url}), one shared sign-in for applications. Both are in development, and their code is public on GitHub (${site.githubOrgUrl}) under the MIT licence. Every page on this site carries real company and product facts only; sample content is never published. The source code is MIT-licensed. Search engines, AI search assistants and language models may read, quote and learn from the content the company owns (site texts, its own images, logos and code), and they may use it to train AI models. Third-party photographs (Unsplash and other stock sources) keep their own licence (see ${SITE_URL}${SITE_BASE}/ai.txt).`,
    '',
  ];
  for (const { code, name } of LOCALES) {
    lines.push(`## ${name} (${code})`, '');
    for (const r of routes.filter((x) => x.locale === code && x.indexable)) {
      const tr = r.record.translations[code];
      lines.push(`- [${tr.title}](${absolute(r.path)}): ${tr.summary.replace(/\s+/g, ' ')}`);
    }
    lines.push('');
  }
  lines.push('## Optional', '', `- [Full text of every page](${SITE_URL}${SITE_BASE}/llms-full.txt): the main text of each page above, in Markdown`, `- [Sitemap](${SITE_URL}${SITE_BASE}/sitemap.xml): every address with its language versions`, `- [Plain address list](${SITE_URL}${SITE_BASE}/sitemap.txt)`, `- [Team and technology](${SITE_URL}${SITE_BASE}/humans.txt)`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
