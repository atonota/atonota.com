import type { APIRoute } from 'astro';
import { SITE_URL, SITE_BASE } from '../site.config.mjs';
import { robotsTxt } from '../lib/crawlers.mjs';

// robots.txt: every crawler may read every page, AI training bots included (crawlers must read a page
// to see its noindex tag). The policy lives in src/lib/crawlers.mjs.
export const GET: APIRoute = () => new Response(robotsTxt({ siteUrl: SITE_URL, base: SITE_BASE }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
