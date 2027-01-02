// The owner's decision of 2 January 2027: corecore and idpass are AtonotA investments, not products or developments of the group.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

// Wrong in any sentence of the site.
const OWN = /grup geliştirme|grup içi(?:nde)? geliştir|group is developing|group developments|Gruppe entwickelt|Entwicklungen der Gruppe|Softwarearchitekturen der Gruppe/i;
// Wrong in a paragraph about one of the two: "we build it", "our product".
const WE = /ürünlerimiz|ürünümüz|kodumuz|geliştiriyoruz|tasarladık|planlıyoruz|\bour (?:own )?(?:products?|platforms?|code)\b|\bwe (?:are|’re) (?:still )?(?:developing|building|planning)\b|\bwe (?:designed|built)\b|\bunser(?:e[nrms]?)? (?:Produkte?n?|Plattform(?:en)?|Code)\b|\bwir (?:entwickeln|bauen|planen|entwarfen)\b/i;
const problems = (text) => text.split('\n').filter((line) => OWN.test(line) || (/corecore|idpass/i.test(line) && WE.test(line)));
const pages = existsSync('dist') ? readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.md')) : [];

test('the guard recognises the old wording in three languages and accepts the new one', () => {
  for (const line of ['corecore ve idpass ürünlerimizin temelidir.', 'We are developing corecore.', 'Wir entwickeln corecore und idpass.', 'Die Gruppe entwickelt beide.']) assert.equal(problems(line).length, 1, line);
  for (const line of ['corecore ve idpass, AtonotA yatırımıdır.', 'corecore and idpass are AtonotA investments.', 'corecore und idpass sind Beteiligungen von AtonotA.']) assert.equal(problems(line).length, 0, line);
});

test('no page presents corecore or idpass as the group’s own product (when a build exists)', { skip: !pages.length }, () => {
  const found = pages.flatMap((file) => problems(readFileSync(`dist/${file}`, 'utf8')).map((line) => `${file}: ${line.slice(0, 220)}`));
  assert.deepEqual(found, []);
});
