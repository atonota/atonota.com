// The two promises behind WCAG 2.2, 3.1.3 to 3.1.5, held against every built page: the glossary explains each
// abbreviation the site uses, and every page with hard text offers an easy summary. Needs a build in dist.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { EASY, EASY_PAGES } from '../src/data/easy.mjs';
import { glossary } from '../src/data/glossary.mjs';
import { LOCALES, PAGE_REGISTRY, localPath } from '../src/lib/registry.mjs';

const html = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? html(join(dir, f.name)) : f.name.endsWith('.html') ? [join(dir, f.name)] : []));
const strip = (markup) => markup.replace(/<(script|style|svg|template|pre|code)\b[\s\S]*?<\/\1>/g, ' ').replace(/<wbr\s*\/?>|&shy;|&#173;|\u00ad/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#?\w+;/g, ' ').replace(/\s+/g, ' ');

// Two or more capitals in a row, with digits or small letters inside (PaaS, GxP, B2B), and units.
const SHORT = /(?<![\p{L}\d_./@-])(?:\p{Lu}[\p{Lu}\d]+|\p{Lu}?\p{Ll}?\p{Lu}\p{Ll}*\p{Lu}\p{L}*|kWh|kg|km|cm|vs)(?![\p{L}\d])/gu;
/** Capitals that stand for nothing longer: names, sample codes of the examples, and the initials beside the team's names. */
const NAMES = new Set(['AtonotA', 'ATONOTA', 'AtonoTa', 'CoreCore', 'IDPass', 'CronBI', 'JetBrains', 'LinkedIn', 'YouTube', 'ProgramBench', 'AaBbCc', 'ÇçĞğİıÖöŞşÜüß',
  'OK', 'A1', 'A2', 'B1', 'AX', 'AX4', 'P8', 'K01', 'K02', 'R1', 'R2', 'TX', 'S4', 'MLCommons']);
const INITIALS = new Set(['AB', 'AŞ', 'BA', 'HC', 'HÇ', 'İK', 'OA', 'OK', 'TA']);

/** Trade words the site uses (read through on 2 January 2027). Each needs its own entry. */
const WORDS = {
  tr: ['odak', 'ekran okuyucu', 'anahtar erişimi', 'tarayıcı motoru', 'kontrast', 'durağan site', 'yeterlilik kararı', 'standart sözleşme hükümleri', 'açık rıza', 'meşru menfaat', 'veri sorumlusu', 'oturum kaydı', 'şifreleme', 'darboğaz', 'gecikme', 'verim', 'devreye alma', 'örneklem', 'kontrol grubu', 'kök neden', 'değerleme', 'denetim izi', 'kimlik doğrulama', 'altyapı', 'simülasyon', 'özkaynak', 'menkul kıymet', 'izahname', 'mutabakat', 'güvenlik açığı', 'kalibrasyon', 'kümülatif', 'doğrulama yanlılığı', 'ağır ihmal', 'sertifikasyon', 'iyi niyet mektubu', 'mevzuat', 'bilanço'],
  en: ['benchmark', 'changeover', 'inference', 'latency', 'valuation', 'workaround', 'yield', 'utilisation', 'unit economics', 'runtime', 'retrofit', 'repository', 'retention', 'milestone', 'bottleneck', 'wafer', 'grid', 'vector database', 'screen reader', 'adequacy decision', 'standard contractual clauses', 'lock-in', 'ledger', 'throughput', 'passkey', 'equity', 'securities', 'prospectus', 'reconciliation', 'procurement', 'deployment', 'percentile', 'switchgear', 'cumulative', 'confirmation bias', 'gross negligence', 'certification', 'letter of intent'],
  de: ['Engpass', 'Latenz', 'Ausbeute', 'Auslastung', 'Bewertung', 'Repository', 'Meilenstein', 'Wafer', 'Stromnetz', 'Screenreader', 'Angemessenheitsbeschluss', 'Standardvertragsklauseln', 'Inferenz', 'Nachrüstung', 'Durchsatz', 'Kontrollgruppe', 'Berechtigtes Interesse', 'Verantwortlicher', 'Eigenkapital', 'Wertpapier', 'Prospekt', 'Kalibrierung', 'Kumulativ', 'Bestätigungsfehler', 'Grobe Fahrlässigkeit', 'Zertifizierung', 'Absichtserklärung'],
};

test('the glossary has every trade word of the list once', () => {
  for (const [lang, code] of [['tr', 'tr-TR'], ['en', 'en-GB'], ['de', 'de-DE']]) {
    const terms = glossary(code).flatMap((part) => part.entries).map((entry) => entry.term.toLocaleLowerCase(code));
    assert.deepEqual(WORDS[lang].filter((word) => !terms.some((term) => term.includes(word.toLocaleLowerCase(code)))), []);
    assert.deepEqual(terms.filter((term, i) => terms.indexOf(term) !== i), [], code);
  }
});

for (const { code, prefix } of LOCALES) {
  const dir = `dist${prefix}`;
  const files = [...html(dir), `${dir}.html`];

  test(`the glossary explains every abbreviation of ${code}`, () => {
    const known = glossary(code).flatMap((part) => part.entries).map((entry) => ` ${entry.term.replace(/[(),./&]/g, ' ')} `).join(' ');
    const missing = new Map();
    for (const file of files) {
      if (file.endsWith(`${PAGE_REGISTRY.glossary[code][1]}.html`)) continue;
      const body = readFileSync(file, 'utf8');
      for (const [word] of strip(body.slice(body.indexOf('<body'))).matchAll(SHORT)) {
        if (NAMES.has(word) || known.includes(` ${word} `) || (INITIALS.has(word) && file.endsWith(`${PAGE_REGISTRY.work[code][1]}.html`))) continue;
        if (!missing.has(word)) missing.set(word, file);
      }
    }
    assert.deepEqual([...missing], []);
  });

  // Turkish: Ateşman, German: Amstad. Under 60 a text asks for more than about nine years of school: 60 to 69 is read as
  // the level of years 9 and 10. English: Flesch-Kincaid
  // grade, which counts those years itself. Syllables are counted by vowels, so the result is an estimate.
  const lang = code.slice(0, 2);
  const vowels = { tr: /[aeıioöuüâîû]/gi, en: /[aeiouy]+/gi, de: /[aeiouäöüy]+/gi }[lang];
  const hard = (sentences) => {
    const words = sentences.join(' ').split(/\s+/).filter((w) => /\p{L}/u.test(w));
    const perSentence = words.length / sentences.length;
    const perWord = words.reduce((sum, w) => sum + Math.max(1, (w.match(vowels) ?? []).length), 0) / words.length;
    const score = lang === 'en' ? 0.39 * perSentence + 11.8 * perWord - 15.59 : lang === 'tr' ? 198.825 - 40.175 * perWord - 2.61 * perSentence : 180 - perSentence - 58.5 * perWord;
    return { score: Math.round(score * 10) / 10, hard: lang === 'en' ? score > 9 : score < 60 };
  };

  test(`every hard page of ${code} has an easy summary, and the summary is easy`, () => {
    const open = [];
    for (const file of files) {
      const body = readFileSync(file, 'utf8');
      const main = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
      const summary = main.match(/<details class="easy"[\s\S]*?<\/details>/)?.[0] ?? '';
      const lines = [...main.replace(summary, '').replace(/<(script|style|svg|template)\b[\s\S]*?<\/\1>/g, ' ').matchAll(/<(p|li|dd|td)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => strip(m[2]).trim()).filter((t) => /[.!?]$/.test(t) && t.split(' ').length > 4);
      const sentences = lines.flatMap((t) => t.split(/(?<=[.!?])\s+/));
      if (sentences.join(' ').split(' ').length < 40) continue;
      const page = hard(sentences);
      if (page.hard && !summary) open.push(`${file} ${page.score}`);
    }
    assert.deepEqual(open, []);
    const heavy = Object.entries(EASY).map(([id, text]) => [id, hard(text[code])]).filter(([, r]) => r.hard).map(([id, r]) => `${id} ${r.score}`);
    assert.deepEqual(heavy, []);
  });

  test(`every easy summary of ${code} stands on its page`, () => {
    for (const [id, text] of Object.entries(EASY_PAGES)) {
      const file = `dist${localPath(code, PAGE_REGISTRY[id][code][1])}.html`;
      assert.ok(existsSync(file), file);
      assert.ok(readFileSync(file, 'utf8').includes('<details class="easy"'), file);
      assert.ok(text[code].length >= 3 && text[code].every((line) => line.split(' ').length <= 15), `${code} ${id}`);
    }
  });
}
