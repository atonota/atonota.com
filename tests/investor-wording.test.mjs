import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// The holding is an investor in corecore and idpass. The company decided this on 2 January 2027.
// These files describe the two products, so none of them may present the products as its own work.
const FILES = [
  'src/components/trust/Principles.astro',
  'src/components/trust/Journey.astro',
  'src/components/trust/Gaps.astro',
  'src/data/trust.mjs',
  'src/data/open-source.mjs',
  'src/data/ecosystem.mjs',
  'src/data/idpass.mjs',
  'src/data/brand.mjs',
  'src/content/portfolio/idp-pass.yaml',
  'src/content/pages/media.yaml',
  'src/content/pages/about.yaml',
];
const OWN_WORK = [
  /ürün(?:ü de|ler)? geliştiriyoruz|sistemi[^.']*geliştiriyoruz|ürünlerimiz|ürünümüz|veritabanı tasarladık|kodumuzu|ana lisansımız|üzerinde çalışıyoruz|sunucuda henüz denemedik|yedeği boş siteye yükledik|kendi bilgisayarımızda|kullandığımız kod paket|ne yaptık|henüz doğrulamadık|tanıdığımızı/giu,
  /we are (?:developing (?:two|both|the)|building the system|still developing|working on it)|we have not tested it on|we restored a backup|our own computer|code packages we use|what we did|we have not yet verified|we do not claim to recognise|\bour (?:two |own )?products\b|\bour (?:code|main licence)\b/giu,
  /wir entwickeln (?:zwei|beide|das system)|softwarearchitekturen der gruppe|wir arbeiten daran|haben wir eine sicherung|unserem eigenen rechner|suchen wir automatisch|was wir getan haben|wir behaupten nicht|unserer dienste|\bunsere[nr]? (?:produkte?n?|code|hauptlizenz)\b/giu,
];

test('product texts never present corecore and idpass as the work of the holding', () => {
  const found = FILES.flatMap((file) => {
    const text = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    return OWN_WORK.flatMap((rule) => [...text.matchAll(rule)].map((hit) => `${file}: ${hit[0]}`));
  });
  assert.deepEqual(found, []);
});
