import test from 'node:test'
import assert from 'node:assert/strict'
import { groups } from '../src/lib/products.mjs'
import { withAmerican } from '../src/i18n/american.mjs'
import { LOCALE_CODES } from '../src/lib/registry.mjs'
import { productExample } from '../src/components/ProductLabExamples.ts'
import { cases as source } from '../src/data/product-cases/index.mjs'

const cases = withAmerican(source)
// One test for each product area, so a gap names the area it belongs to.
const areas = groups.map(({ id, items }) => [id, items.map(item => item.slug)])
const texts = ({ story, options, results, why }) => [story, ...options, ...results, why]
// "12.06" and "€1,200" lose their marks, so the same figure compares equal in every language.
const figures = text => (text.match(/\d+(?:[.,:]\d+)*/g) ?? []).map(n => n.replace(/[.,:]/g, ''))
const clock = /\b\d{1,2} (?:am|pm)\b/

test('Every story belongs to a product', () => {
  const known = new Set(areas.flatMap(([, slugs]) => slugs))
  assert.deepEqual(Object.keys(cases).filter(slug => !known.has(slug)), [])
})

for (const [area, slugs] of areas) {
  test(`${area}: every product tells its situation, options, results and reason in every language`, () => {
    for (const slug of slugs) for (const locale of LOCALE_CODES) {
      const where = `${slug} ${locale}`
      const text = cases[slug]?.[locale]
      assert.ok(text, where)
      const { frames } = productExample(slug, locale.slice(0, 2), locale)
      assert.equal(text.options.length, frames.length, where)
      assert.equal(text.results.length, frames.length, where)
      assert.equal(new Set(text.options).size, frames.length, `${where}: the options differ`)
      assert.equal(new Set(text.results).size, frames.length, `${where}: the results differ`)
      // The box asks no question (owner's decision, 1 January 2027), so an option must make sense without one.
      assert.ok(!('question' in text), `${where}: no question`)
      for (const option of text.options) assert.doesNotMatch(option, /^(Evet|Hayır|Yes|No|Ja|Nein)(,|$)/, `${where}: ${option}`)
      for (const part of [text.story, text.why, ...text.results]) assert.match(part, /[.!?]$/, `${where}: ${part}`)
    }
  })

  test(`${area}: short whole sentences without joining marks`, () => {
    for (const slug of slugs) for (const locale of LOCALE_CODES) {
      for (const text of texts(cases[slug]?.[locale] ?? assert.fail(`${slug} ${locale}`))) {
        assert.doesNotMatch(text, /[;–—·→]|\s\/\s/, `${slug} ${locale}: ${text}`)
        for (const sentence of text.split(/(?<=[.!?])\s+(?=\p{Lu}|\d)/u)) {
          assert.ok(sentence.split(/\s+/).length <= 15, `${slug} ${locale}: ${sentence}`)
        }
      }
    }
  })

  test(`${area}: a result names only figures of its own example, and the same ones in every language`, () => {
    for (const slug of slugs) {
      for (const locale of LOCALE_CODES) {
        const text = cases[slug]?.[locale] ?? assert.fail(`${slug} ${locale}`)
        const { frames } = productExample(slug, locale.slice(0, 2), locale)
        text.results.forEach((result, i) => {
          const known = figures([text.story, ...frames[i].cells].join(' '))
          assert.deepEqual(figures(result).filter(n => !known.includes(n)), [], `${slug} ${locale}: ${result}`)
        })
      }
      const [tr, de] = ['tr-TR', 'de-DE'].map(locale => cases[slug][locale])
      const en = cases[slug]['en-GB']
      texts(tr).forEach((text, i) => {
        const others = [texts(de)[i], texts(en)[i]].filter(other => !clock.test(other))
        // A clock time reads "9.00" in Turkish and "9 Uhr" in German.
        const plain = value => figures(value).map(n => n.replace(/^0|(?<=^\d{1,2})00$/g, '')).sort()
        for (const other of others) assert.deepEqual(plain(other), plain(text), `${slug}: ${text} | ${other}`)
      })
    }
  })
}
