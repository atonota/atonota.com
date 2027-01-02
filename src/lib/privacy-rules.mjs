// Event, condition, action: the rules that fit the privacy notice to the visitor. Everything runs in the browser.
// The place is a guess from the time zone. It is neither stored nor sent, and the visitor can change it.
// The strict base rule (no measurement without consent) holds everywhere and lives in ConsentBanner.astro.

const EEA = ('Amsterdam Athens Berlin Bratislava Brussels Bucharest Budapest Busingen Copenhagen Dublin Helsinki Lisbon Ljubljana ' +
  'Luxembourg Madrid Malta Mariehamn Oslo Paris Prague Riga Rome Sofia Stockholm Tallinn Vaduz Vienna Vilnius Warsaw Zagreb')
  .split(' ').map((city) => `Europe/${city}`)
  .concat('Atlantic/Azores', 'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Reykjavik', 'Africa/Ceuta', 'Asia/Nicosia', 'Asia/Famagusta', 'Arctic/Longyearbyen');
const ZONES = {
  'Europe/Istanbul': 'tr', 'Asia/Istanbul': 'tr', Turkey: 'tr',
  'Europe/London': 'uk', 'Europe/Belfast': 'uk', GB: 'uk',
  'America/Los_Angeles': 'california', 'US/Pacific': 'california',
  'Asia/Kolkata': 'india', 'Asia/Calcutta': 'india',
};
export const PLACES = ['eu', 'tr', 'uk', 'california', 'india', 'other'];

/** @param {string | undefined} zone an IANA time zone */
export const placeOf = (zone) => ZONES[zone] ?? (EEA.includes(zone) ? 'eu' : 'other');

/**
 * Facts: place, signal (the browser sends Global Privacy Control), consent (a measurement service is allowed).
 * Several rules can answer one event; a rule can look at several facts.
 */
export const RULES = [
  { on: ['open', 'place'], when: () => true, then: (f) => `place-${f.place}` },
  { on: ['open', 'consent'], when: (f) => f.consent, then: () => 'measure-on' },
  { on: ['open', 'consent'], when: (f) => !f.consent, then: () => 'measure-off' },
  { on: ['open', 'consent'], when: (f) => f.signal && !f.consent, then: () => 'signal-kept' },
  { on: ['open', 'consent'], when: (f) => f.signal && f.consent, then: () => 'signal-overruled' },
  { on: ['open', 'place', 'consent'], when: (f) => f.signal && f.place === 'california' && !f.consent, then: () => 'signal-california' },
];
export const actions = (event, facts) => RULES.filter((r) => r.on.includes(event) && r.when(facts)).map((r) => r.then(facts));
