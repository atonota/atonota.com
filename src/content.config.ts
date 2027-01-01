import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { yamlRecords } from './loaders/yaml-records.mjs';

const status = z.enum(['draft', 'published']);

const translation = z.looseObject({
  status,
  title: z.string(),
  summary: z.string(),
  slug: z.string().optional(),
  body: z.string().optional(),
  body_html: z.string(),
});

const record = {
  id: z.string(),
  type: z.string(),
  owner: z.string(),
  order: z.number().optional(),
  demo: z.boolean().optional(),
  image: z.string().optional(),
  // A renamed detail record keeps its old address per language as a small redirect page.
  old_slugs: z.object({ 'de-DE': z.string(), 'en-GB': z.string(), 'en-US': z.string(), 'tr-TR': z.string() }).partial().optional(),
  translations: z.object({ 'de-DE': translation, 'en-GB': translation, 'en-US': translation, 'tr-TR': translation }),
};

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const make = (folder: string, extra = {}) =>
  defineCollection({ loader: yamlRecords(folder), schema: z.looseObject({ ...record, ...extra }) });

export const collections = {
  pages: make('pages'),
  // Products of the company. Founding year, investment date and stake are shown only when they are given.
  portfolio: make('portfolio', { website: z.string().url(), founded: z.number().optional(), invested: isoDate.optional(), stake: z.number().optional(), licence: z.string().optional() }),
  news: make('news', { kind: z.enum(['press', 'news', 'ir']), date: isoDate, company_ids: z.array(z.string()).optional() }),
  reports: make('reports', { kind: z.enum(['annual', 'interim', 'esg', 'presentation']), date: isoDate }),
  // Job titles name level + discipline + role (IS-ILANI-ADLARI.md); a renamed job keeps its old address in old_slugs.
  jobs: make('jobs', {
    team: z.string(),
    location: z.string(),
    level: z.enum(['junior', 'mid', 'senior', 'lead']),
  }),
};
