// A page that says every company has its own database must also state the limit of that separation.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const CLAIM = /kendi veri ?taban|ayrı (?:bir )?(?:(?:çalışma )?site(?:si)? ve (?:ayrı )?(?:bir )?)?veri ?taban|veritabanı sınırın|(?:own|separate|dedicated|isolated) (?:site and )?(?:its own )?database|database-per-company|eigene[nr]? (?:Website und )?(?:eine eigene )?Datenbank|getrennte[nr]? Datenbank|mandantengetrennt/i;
const ABSOLUTE = /strictly isolated|strikt getrennt|never merges c|tek havuzda|hold from day one|birbirine karışmıyor|şirket izolasyonu|company isolation|isolated data/i;
const LIMIT = /tam ayrılmaz|tam ayrılık|not fully separate|full separation|nicht vollständig getrennt|volle Trennung/i;
const pages = existsSync('dist') ? readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.md')) : [];

test('the claim about separate company data always carries its limit (when a build exists)', { skip: !pages.length }, () => {
  const wrong = pages.flatMap((file) => {
    const text = readFileSync(`dist/${file}`, 'utf8');
    const claim = text.match(CLAIM);
    const absolute = text.match(ABSOLUTE);
    return [...(claim && !LIMIT.test(text) ? [`${file}: ${claim[0]}`] : []), ...(absolute && (claim || /izolasyonu|company isolation|isolated data/i.test(absolute[0])) ? [`${file}: ${absolute[0]}`] : [])];
  });
  assert.deepEqual(wrong, []);
});
