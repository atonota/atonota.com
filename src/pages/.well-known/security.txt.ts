import { localPath, registryPath } from '../../lib/registry.mjs';
import type { APIRoute } from 'astro';
import { site, company, SITE_URL, SITE_BASE } from '../../site.config.mjs';

// RFC 9116 security.txt. Expires is one year after the build, so every deploy refreshes it.
const YEAR_MS = 365 * 24 * 60 * 60 * 1000;

export const GET: APIRoute = () => {
  const expires = new Date(Date.now() + YEAR_MS);
  expires.setUTCHours(0, 0, 0, 0);
  const body = [
    `Contact: ${site.siteRepoUrl}/security/advisories/new`,
    // A mail contact only once the owner has given an address (an empty mailto: is invalid).
    ...(company.contact_channels.email ? [`Contact: mailto:${company.contact_channels.email}`] : []),
    `Expires: ${expires.toISOString()}`,
    `Policy: ${SITE_URL}${localPath('en-GB', registryPath('trust', 'en-GB'))}`,
    'Preferred-Languages: de, en, tr',
    `Canonical: ${SITE_URL}${SITE_BASE}/.well-known/security.txt`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
