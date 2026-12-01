import type { APIRoute } from 'astro';
import { site, SITE_URL, SITE_BASE } from '../site.config.mjs';

// ai.txt (Spawning convention): no text, image or other file of this site may be used to train AI
// models. Search and answer engines may still read and quote the pages (see robots.txt).
export const GET: APIRoute = () => {
  const body = [
    `# ai.txt for ${SITE_URL}${SITE_BASE}/`,
    `# The ${site.productName} source code is open source under the MIT licence: ${site.githubOrgUrl}`,
    '# The texts, photographs and other files of this website are not licensed for AI model training.',
    '# Search engines and AI search assistants may read and quote the pages (see /robots.txt).',
    '# Machine-readable reservation: /.well-known/tdmrep.json',
    'User-Agent: *',
    'Disallow: /',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
