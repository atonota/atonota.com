import type { APIRoute } from 'astro';
import { SITE_BASE } from '../../site.config.mjs';
import { DEFAULT_LOCALE, absolute, localPath, registryPath } from '../../lib/registry.mjs';

// W3C TDM Reservation Protocol: text and data mining rights are reserved for every path.
// The policy link points to the terms of use.
export const GET: APIRoute = () => {
  const policy = absolute(localPath(DEFAULT_LOCALE, registryPath('terms', DEFAULT_LOCALE)));
  const body = [{ location: `${SITE_BASE}/*`, 'tdm-reservation': 1, 'tdm-policy': policy }];
  return new Response(`${JSON.stringify(body, null, 2)}\n`, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
