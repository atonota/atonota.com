import type { APIRoute } from 'astro';
import { SITE_URL, SITE_BASE } from '../site.config.mjs';
import { robotsTxt } from '../lib/crawlers.mjs';

// robots.txt: crawling is allowed (crawlers must read a page to see its noindex tag) except for
// model training and dataset crawlers. The policy lives in src/lib/crawlers.mjs.
export const GET: APIRoute = () => new Response(robotsTxt({ siteUrl: SITE_URL, base: SITE_BASE }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
