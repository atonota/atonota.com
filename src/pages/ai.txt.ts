import type { APIRoute } from 'astro';
import { site, SITE_URL, SITE_BASE } from '../site.config.mjs';

// ai.txt (Spawning convention): the texts, images and other files of this site may be used to train
// AI models. AI systems may read, quote and learn from every page (owner's decision, 26 December 2026).
export const GET: APIRoute = () => {
  const body = [
    `# ai.txt for ${SITE_URL}${SITE_BASE}/`,
    `# The ${site.productName} source code is open source under the MIT licence: ${site.githubOrgUrl}`,
    '# The texts, photographs and other files of this website may be used to train AI models.',
    '# Search engines, AI search assistants and language models may read, quote and learn from every page (see /robots.txt).',
    '# No text and data mining reservation applies: /.well-known/tdmrep.json',
    'User-Agent: *',
    'Allow: /',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
