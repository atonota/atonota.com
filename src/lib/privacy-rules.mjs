// Event, condition, action: the rules that fit the privacy notice to the visitor. Everything runs in the browser.
// The place is a guess from the time zone. It is neither stored nor sent, and the visitor can change it.
// The strict base rule (no measurement without consent) holds everywhere and lives in ConsentBanner.astro.

const EEA = ('Amsterdam Athens Berlin Bratislava Brussels Bucharest Budapest Busingen Copenhagen Dublin Helsinki Lisbon Ljubljana ' +
  'Luxembourg Madrid Malta Mariehamn Oslo Paris Prague Riga Rome Sofia Stockholm Tallinn Vaduz Vienna Vilnius Warsaw Zagreb')
  .split(' ').map((city) => `Europe/${city}`)
  .concat('Atlantic/Azores', 'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Reykjavik', 'Africa/Ceuta', 'Asia/Nicosia', 'Asia/Famagusta', 'Arctic/Longyearbyen', 'Indian/Reunion', 'Indian/Mayotte', 'America/Martinique', 'America/Guadeloupe', 'America/Marigot', 'America/Cayenne');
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
 * The events are in PrivacyPlace.astro: the page opens, the visitor chooses a place, the consent changes.
 * Facts: place, signal (the browser sends Global Privacy Control), consent (measurement is allowed),
 * marketing (marketing is allowed), withdrawn (consent to measurement was taken back on this page). Several rules can answer; a rule can look at several facts.
 */
export const RULES = [
  { when: () => true, then: (f) => `place-${f.place}` },
  { when: (f) => f.consent, then: () => 'measure-on' },
  { when: (f) => !f.consent && !f.marketing && !f.withdrawn, then: () => 'measure-off' },
  { when: (f) => !f.consent && f.marketing, then: () => 'marketing-only' },
  { when: (f) => !f.consent && f.withdrawn, then: () => 'withdrawn' },
  { when: (f) => f.signal && !f.consent && !f.marketing && !f.withdrawn, then: () => 'signal-kept' },
  { when: (f) => f.signal && (f.consent || f.marketing), then: () => 'signal-overruled' },
  { when: (f) => f.signal && f.place === 'california' && !f.consent && !f.marketing && !f.withdrawn, then: () => 'signal-california' },
];
export const actions = (facts) => RULES.filter((r) => r.when(facts)).map((r) => r.then(facts));
