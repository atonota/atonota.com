import type { APIRoute } from 'astro';
import { LOCALE_CODES } from '../../lib/registry.mjs';
import { MESSAGES, t } from '../../i18n/index.mjs';

// The words of the accessibility panel, one file per language. The panel asks for its file with the first press,
// so they weigh nothing on the page itself.
export const getStaticPaths = () => LOCALE_CODES.map((locale: string) => ({ params: { locale } }));

const words = (locale: string, node: Record<string, any>, prefix: string): Record<string, any> =>
  Object.fromEntries(Object.entries(node).map(([key, value]) => [key, typeof value === 'string' ? t(locale, `${prefix}.${key}`) : words(locale, value, `${prefix}.${key}`)]));

export const GET: APIRoute = ({ params }) =>
  new Response(JSON.stringify(words(params.locale!, (MESSAGES as any)[params.locale!].access, 'access')), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
