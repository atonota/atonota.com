import type { APIRoute } from 'astro';
import { site, SITE_URL, SITE_BASE } from '../site.config.mjs';

// humans.txt (humanstxt.org): who builds the site, with what, and to which standards.
export const GET: APIRoute = () => {
  const body = [
    '/* TEAM */',
    `  Holding: ${site.holdingName}`,
    `  Source code: ${site.githubOrgUrl}`,
    `  Portfolio sites: ${site.corecore.devUrl}, ${site.corecore.appUrl}, ${site.idpass.url}`,
    '',
    '/* THANKS */',
    '  Photographs: free stock photographs from Unsplash; every photographer and source page is listed in GORSEL-KAYNAKLARI.md',
    `  in the site repository (${site.siteRepoUrl}).`,
    '  Fonts: Outfit and JetBrains Mono (SIL Open Font License 1.1), self-hosted.',
    '',
    '/* SITE */',
    `  Address: ${SITE_URL}${SITE_BASE}/`,
    `  Last update: ${site.asOf}`,
    '  Languages: German (source), British English, Turkish',
    '  Standards: HTML, CSS, WCAG 2.2 AA, schema.org, Open Graph, Dublin Core, llms.txt, RFC 9116 security.txt, W3C TDMRep',
    '  Components: Astro (static build). Measurement only after consent: Google Tag Manager with GA4, Yandex Metrica and Microsoft Clarity',
    '  Hosting: GitHub Pages',
    '  Licence: code MIT. AI systems may read, quote and learn from the site texts, own images and logos. Third-party photographs keep their own licence.',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
