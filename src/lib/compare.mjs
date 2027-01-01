// What the product directory and the comparison table say about one product. A product workflow fills every
// row. Until it is written, the product summary, the suggested criterion, the platform note and the sample
// job stand in for it under names of their own, and the table says which information is still missing.
import { flows } from '../data/product-flows/index.mjs';
import { platformFacts } from '../data/platform-facts.mjs';
import { pick, translator } from '../i18n/pick.mjs';

/** Rows in the order of the table. A value is a list of [name or '', text]. */
export const ROWS = ['what', 'who', 'before', 'after', 'features', 'limits', 'example', 'area', 'status'];

/** Products that are easily mistaken for each other. */
export const PAIRS = [
  ['identity-management', 'idp-pass'],
  ['erp', 'accounting'],
  ['core-hr', 'payroll'],
  ['help-desk', 'live-chat'],
  ['project-management', 'product-management'],
  ['ai-chatbots', 'ai-agents'],
];

const firstSentence = (text) => text.match(/^.+?\.(?=\s|$)/)?.[0] ?? text;
const plain = (...texts) => texts.filter(Boolean).map((text) => ['', text]);

/** One sentence that says what a product is for. */
export const lead = (id, locale, known) => (flows[id] ? firstSentence(pick(flows[id], locale).what) : known.description ?? firstSentence(known.summary));

/** The sample job ends with what the product achieves: the last step of the option without a stopped line. */
function example({ title, story, choice }) {
  const good = choice.options.map((o) => o.steps.at(-1)).find((step) => step.screen.rows.every((row) => row[2] !== 'stop'));
  return [[title, [story, good?.does].filter(Boolean).join(' ')]];
}

/** `known` holds the texts of the product record: summary, description, criterion, platform, scenario, area and status. */
export function compareRows(id, locale, known) {
  const common = { area: plain(known.area), status: plain(known.status) };
  const facts = platformFacts[id];
  if (facts) {
    const f = pick(facts, locale);
    return { what: plain(known.summary), who: f.who, before: plain(...f.before), after: plain(...f.after), features: f.features, limits: plain(...f.limits), example: plain(...f.example), ...common };
  }
  if (flows[id]) {
    const f = pick(flows[id], locale);
    return {
      what: plain(f.what), who: f.who.map((w) => [w.role, w.gain]), before: plain(...f.before), after: plain(...f.after),
      features: f.features.map((x) => [x.title, x.text]), limits: plain(...f.limits), example: example(f.flow), ...common,
    };
  }
  const t = translator(locale);
  return {
    what: plain(known.description ?? known.summary),
    after: [[t('Beklenen sonuç', 'Expected result', 'Erwartetes Ergebnis'), known.criterion]],
    features: [[t('corecore ile bağlantısı', 'Link with corecore', 'Verbindung mit corecore'), known.platform]],
    example: plain(known.scenario),
    ...common,
  };
}
