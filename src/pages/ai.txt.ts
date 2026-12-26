import type { APIRoute } from 'astro';
import { site, SITE_URL, SITE_BASE } from '../site.config.mjs';

// ai.txt (Spawning convention): every bot may read every page. The content the company owns (texts,
// own images, logos and code) may be used to train AI models (owner's decision, 26 December 2026).
// Third-party photographs keep their own licence: we grant no rights we do not hold.
export const GET: APIRoute = () => {
  const body = [
    `# ai.txt for ${SITE_URL}${SITE_BASE}/`,
    `# The ${site.productName} source code is open source under the MIT licence: ${site.githubOrgUrl}`,
    '# The content the company owns (site texts, its own images, logos and code) may be used to train AI models.',
    '# Third-party photographs (Unsplash and other stock sources) keep their own licence.',
    '# Search engines, AI search assistants and language models may read every page (see /robots.txt) and quote and learn from the content the company owns.',
    '# No text and data mining reservation applies: /.well-known/tdmrep.json',
    'User-Agent: *',
    'Allow: /',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
