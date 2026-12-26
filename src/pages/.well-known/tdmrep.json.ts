import type { APIRoute } from 'astro';
import { SITE_BASE } from '../../site.config.mjs';

// W3C TDM Reservation Protocol: no text and data mining rights are reserved for any path. AI systems
// may read, quote and learn from the site (owner's decision, 26 December 2026).
export const GET: APIRoute = () => {
  const body = [{ location: `${SITE_BASE}/*`, 'tdm-reservation': 0 }];
  return new Response(`${JSON.stringify(body, null, 2)}\n`, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
