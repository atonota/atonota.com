// Content loader: one YAML file per record, with translations per locale.
// Brand values are written as tokens ({{holding}}, {{corecore}}, {{idpass}}, ...) and filled from site.config.mjs,
// so content files never hard-code the product name or an address.
// Markdown fields are rendered at build time: `body`, `blocks.<key>.md`, `texts.<id>.md` and `faq[].a`.
import { readFile, readdir } from 'node:fs/promises';
import { parse } from 'yaml';
import { site, company, SITE_BASE } from '../site.config.mjs';
import statusSource from '../product-status.json' with { type: 'json' };
import { withoutDemo } from '../lib/demo.mjs';
import { withAmerican } from '../i18n/american.mjs';
import { separation } from '../data/separation.mjs';

const status = withAmerican(statusSource);

export const TOKENS = {
  holding: site.holdingName,
  corecore: site.corecore.name,
  idpass: site.idpass.name,
  corecore_dev: site.corecore.devUrl,
  separation_tr: separation['tr-TR'],
  separation_en: separation['en-GB'],
  separation_de: separation['de-DE'],
  corecore_app: site.corecore.appUrl,
  idpass_url: site.idpass.url,
  corecore_repo: site.corecore.repoUrl,
  idpass_repo: site.idpass.repoUrl,
  github: site.githubOrgUrl,
  site_repo: site.siteRepoUrl,
  issues: site.siteIssuesUrl,
  github_privacy: site.githubPrivacyUrl,
  security_txt: `${SITE_BASE}/.well-known/security.txt`,
  company: company.legal_company_name,
  address: company.registered_address,
  tax_office: company.tax_office,
  tax_number: company.tax_number,
  email: company.contact_channels.email,
  ir_email: company.contact_channels.investor_email,
  press_email: company.contact_channels.press_email,
  phone: company.contact_channels.phone,
};

/** Replaces {{token}} in every string of a parsed record. Unknown tokens stop the build. */
export function fillTokens(value, where) {
  if (typeof value === 'string') {
    return value.replace(/\{\{\s*([a-z_]+)\s*\}\}/g, (m, name) => {
      if (!(name in TOKENS)) throw new Error(`${where}: unknown token {{${name}}}`);
      return TOKENS[name];
    });
  }
  if (Array.isArray(value)) return value.map((v) => fillTokens(v, where));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillTokens(v, where)]));
  }
  return value;
}

// The CLI checks and the Astro build must see the same localised status.
export function parseRecord(text, folder, where) {
  // American English is derived before the tokens are filled: names and addresses stay untouched.
  const source = parse(text);
  if (source?.translations) source.translations = withAmerican(source.translations);
  const record = fillTokens(source, where);
  if (folder === 'portfolio' && !record.demo) {
    for (const [locale, translation] of Object.entries(record.translations)) {
      const label = status.products[record.id]?.labels[locale];
      if (!label) throw new Error(`${where}: missing product status for ${locale}`);
      translation.stage_label = label;
    }
  }
  return record;
}

export function yamlRecords(folder) {
  return {
    name: 'yaml-records',
    async load({ store, parseData, renderMarkdown, generateDigest, config }) {
      const dir = new URL(`src/content/${folder}/`, config.root);
      const files = (await readdir(dir)).filter((f) => f.endsWith('.yaml')).sort();
      store.clear();
      const html = async (md) => (md ? (await renderMarkdown(String(md))).html : '');
      for (const file of files) {
        const url = new URL(file, dir);
        const text = await readFile(url, 'utf8');
        const where = `src/content/${folder}/${file}`;
        // Demo records are published in no language, demo sections are dropped (src/lib/demo.mjs).
        const raw = withoutDemo(parseRecord(text, folder, where));
        if (!raw || !raw.id) throw new Error(`${where}: the record has no id`);
        if (`${raw.id}.yaml` !== file) throw new Error(`${where}: the file name must be "${raw.id}.yaml"`);
        for (const tr of Object.values(raw.translations ?? {})) {
          tr.body_html = await html(tr.body);
          for (const block of Object.values(tr.blocks ?? {})) block.html = await html(block.md);
          for (const text of Object.values(tr.texts ?? {})) if (text && typeof text === 'object' && text.md) text.html = await html(text.md);
          for (const item of tr.faq ?? []) item.a_html = await html(item.a);
        }
        const data = await parseData({ id: raw.id, data: raw, filePath: where });
        store.set({ id: raw.id, data, digest: generateDigest(data), filePath: where });
      }
    },
  };
}
