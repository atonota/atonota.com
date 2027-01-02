import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { PLACES, actions, placeOf } from '../src/lib/privacy-rules.mjs';

test('the time zone gives the place; an unknown zone is somewhere else', () => {
  const zones = { 'Europe/Istanbul': 'tr', 'Europe/London': 'uk', 'Europe/Berlin': 'eu', 'America/Los_Angeles': 'california', 'Asia/Calcutta': 'india', 'America/New_York': 'other', 'Europe/Zurich': 'other' };
  for (const [zone, place] of Object.entries(zones)) assert.equal(placeOf(zone), place, zone);
  assert.equal(placeOf(undefined), 'other');
});

test('rules look at place, choice and browser signal together', () => {
  for (const place of PLACES) assert.deepEqual(actions({ place, signal: false, consent: false }), [`place-${place}`, 'measure-off']);
  assert.deepEqual(actions({ place: 'california', signal: true, consent: false }), ['place-california', 'measure-off', 'signal-kept', 'signal-california']);
  assert.deepEqual(actions({ place: 'tr', signal: true, consent: false }), ['place-tr', 'measure-off', 'signal-kept']);
  assert.deepEqual(actions({ place: 'tr', signal: false, consent: false, marketing: true }), ['place-tr', 'marketing-only']);
  assert.deepEqual(actions({ place: 'tr', signal: false, consent: false, withdrawn: true }), ['place-tr', 'withdrawn']);
  assert.deepEqual(actions({ place: 'california', signal: true, consent: true }), ['place-california', 'measure-on', 'signal-overruled']);
});

test('no page says that something is still being made (owner, 2 January 2027)', () => {
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.(html|md|txt)$/.test(e.name) ? [`${dir}/${e.name}`] : []));
  const banned = /geliştiriliyor|geliştirmesi süren|geliştirme çalışmaları süren|geliştirmeye devam|derzeit entwickelt|entwickeln derzeit|currently (being developed|developing)|geliştirme sürüyor|development continues|Entwicklung läuft|idpass (is being prepared|wird [^.]*vorbereitet)|sistem henüz çalışmıyor|signal(ini|ini site)? [^.]*henüz okumaz|geliştirilmekte|geliştirme aşama|yapım aşama|(?<!not )\b(is|are|still|currently|products|software|platforms) (still |currently )?in development|being developed|under development|(ist|sind|Software|Produkte|Plattform(en)?|noch|sich) (noch )?in (der )?Entwicklung\b|wird derzeit entwickelt|wird noch gebaut|werden (noch|gerade) gebaut/iu;
  const found = [];
  for (const file of walk('dist')) {
    const text = readFileSync(file, 'utf8').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const hit = text.match(banned);
    if (hit) found.push(`${file}: …${text.slice(Math.max(0, hit.index - 60), hit.index + 60)}…`);
  }
  assert.deepEqual(found, []);
});
