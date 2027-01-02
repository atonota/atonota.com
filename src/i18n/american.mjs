// American English is derived from the British text, so the two editions cannot drift apart.
// This file is the whole difference: a closed word list and the order of a written date.
// A text that must differ in substance can be written as `translations['en-US']` in a record;
// its fields replace the derived ones. This module runs in Node and in the build and imports nothing.

/** British word -> American word, in lower case. Inflected forms are listed one by one on purpose. */
export const WORDS = {
  acknowledgement: 'acknowledgment', advert: 'ad', adverts: 'ads', afterwards: 'afterward', ageing: 'aging', aluminium: 'aluminum', amongst: 'among',
  analyse: 'analyze', analysed: 'analyzed', analysing: 'analyzing',
  artefact: 'artifact', artefacts: 'artifacts', authorisation: 'authorization', authorisations: 'authorizations', authorise: 'authorize', authorised: 'authorized',
  authorises: 'authorizes', authorising: 'authorizing', behaviour: 'behavior', behavioural: 'behavioral',
  cancelled: 'canceled', cancelling: 'canceling', catalogue: 'catalog', catalogues: 'catalogs', centimetre: 'centimeter',
  centimetres: 'centimeters', centralise: 'centralize', centralised: 'centralized', centre: 'center', centred: 'centered',
  centres: 'centers', cheque: 'check', cheques: 'checks', colour: 'color', coloured: 'colored', colours: 'colors', customisation: 'customization',
  customise: 'customize', customised: 'customized', defence: 'defense', 'e-mail': 'email', 'e-mails': 'emails',
  emphasise: 'emphasize', energised: 'energized', enquiries: 'inquiries', enquiry: 'inquiry', enrol: 'enroll', enrolment: 'enrollment', enrolments: 'enrollments',
  flats: 'apartments', favour: 'favor', favourable: 'favorable', fibre: 'fiber', fibres: 'fibers', finalise: 'finalize', finalised: 'finalized',
  fulfil: 'fulfill', fulfilment: 'fulfillment', fulfils: 'fulfills', grey: 'gray', harbour: 'harbor', honour: 'honor',
  honours: 'honors', internationalisation: 'internationalization', judgement: 'judgment', judgements: 'judgments',
  kilometre: 'kilometer', kilometres: 'kilometers', labelled: 'labeled', labelling: 'labeling', labour: 'labor', learnt: 'learned', licence: 'license',
  licences: 'licenses', litre: 'liter', litres: 'liters', localisation: 'localization', lorries: 'trucks', lorry: 'truck',
  materialise: 'materialize', metre: 'meter', metres: 'meters', millimetre: 'millimeter', millimetres: 'millimeters',
  minimise: 'minimize', modelled: 'modeled', modelling: 'modeling', neighbour: 'neighbor', neighbouring: 'neighboring', normalise: 'normalize', optimisation: 'optimization', optimise: 'optimize', optimised: 'optimized',
  optimising: 'optimizing', organisation: 'organization', organisational: 'organizational', organisations: 'organizations',
  organise: 'organize', organised: 'organized', organises: 'organizes', organising: 'organizing', personalise: 'personalize',
  personalised: 'personalized', practise: 'practice', practised: 'practiced', prioritise: 'prioritize', prioritised: 'prioritized',
  prioritises: 'prioritizes', prioritising: 'prioritizing', programme: 'program', programmes: 'programs', realise: 'realize', rota: 'schedule', rotas: 'schedules',
  realised: 'realized', recognise: 'recognize', recognised: 'recognized', recognises: 'recognizes', recognising: 'recognizing',
  sceptical: 'skeptical', specialise: 'specialize', specialised: 'specialized', standardise: 'standardize',
  standardised: 'standardized', summarise: 'summarize', summarised: 'summarized', summarises: 'summarizes',
  summarising: 'summarizing', synchronise: 'synchronize', synchronised: 'synchronized', towards: 'toward',
  travelled: 'traveled', travelling: 'traveling', tyre: 'tire', tyres: 'tires', unauthorised: 'unauthorized', unlabelled: 'unlabeled',
  unrecognised: 'unrecognized', utilisation: 'utilization', utilise: 'utilize', visualise: 'visualize', whilst: 'while',
};
const PHRASES = {
  // "Flat" is also an adjective (a flat route), so the home is named by the words around it.
  'a flat with': 'an apartment with', 'each flat': 'each apartment', 'one flat': 'one apartment', 'third flat': 'third apartment',
  'a lift': 'an elevator', 'straight away': 'right away', 'by post': 'by mail', 'car park': 'parking lot', 'car parks': 'parking lots',
  'cyber security': 'cybersecurity', 'equipment hire': 'equipment rental', 'per cent': 'percent', 'postal vote': 'mail-in vote',
};

const MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December';
const DAYS = 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday';
const DATE = new RegExp(`\\b(?:(${DAYS}),? )?(\\d{1,2}) (${MONTHS})\\b(?: (\\d{4})\\b( (?=[a-z]))?)?`, 'g');
const ALL = { ...WORDS, ...PHRASES };
const WORD = new RegExp(`(?<!\\w)(?:${Object.keys(ALL).sort((a, b) => b.length - a.length).join('|')})(?![\\w])`, 'gi');
// Addresses, internal targets, e-mail addresses and {{tokens}} are code: they stay as they are.
const CODE = /(https?:\/\/[^\s)"'<>]+|\/~[a-z_]+\/[\w-]+(?:[?#][\w=&-]*)?|[\w.+-]+@[\w-]+\.[\w.]+|\{\{[^}]*\}\})/;
/** Fields that name things for the code rather than for the reader. */
const KEYS = new Set(['slug', 'status', 'href', 'id', 'target', 'url', 'page']);

const sameCase = (from, to) => (from === from.toUpperCase() ? to.toUpperCase() : from[0] === from[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to);

/** The American spelling of one British text. */
export function americanText(text) {
  return text
    .split(CODE)
    .map((part, i) =>
      i % 2
        ? part
        : part
            .replace(DATE, (m, day, d, month, year, more) => `${day ? `${day}, ` : ''}${month} ${d}${year ? `, ${year}${more ? ', ' : ''}` : ''}`)
            .replace(WORD, (word) => sameCase(word, ALL[word.toLowerCase()])),
    )
    .join('');
}

/** The same for every text inside a value: lists, objects and message functions. */
export function american(value) {
  if (typeof value === 'string') return americanText(value);
  if (typeof value === 'function') return (...args) => american(value(...args));
  if (Array.isArray(value)) return value.map(american);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, KEYS.has(k) ? v : american(v)]));
  return value;
}

const plain = (v) => v && typeof v === 'object' && !Array.isArray(v);
const merge = (base, over) => (plain(base) && plain(over) ? Object.fromEntries([...new Set([...Object.keys(base), ...Object.keys(over)])].map((k) => [k, k in over ? merge(base[k], over[k]) : base[k]])) : over);

/** Adds 'en-US' next to every 'en-GB' inside a value. Fields already written for 'en-US' win. */
export function withAmerican(value) {
  if (Array.isArray(value)) return value.map(withAmerican);
  if (!plain(value)) return value;
  const out = Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withAmerican(v)]));
  if ('en-GB' in out) out['en-US'] = 'en-US' in out ? merge(american(out['en-GB']), out['en-US']) : american(out['en-GB']);
  return out;
}

