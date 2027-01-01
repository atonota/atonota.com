// The owner's rule of 1 January 2027: an example box shows its result and asks no question.
// A heading names the topic. Articles, page sections, FAQs and questions the reader picks are not boxes.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import examples from '../src/data/worked-examples.json' with { type: 'json' }
import { withAmerican } from '../src/i18n/american.mjs'
import { LOCALE_CODES } from '../src/lib/registry.mjs'
import { cases } from '../src/components/GuideLabCases.ts'

const source = name => readFileSync(new URL('../src/components/' + name, import.meta.url), 'utf8')
// A written question ends with a word, its question mark and the end of the text. Code such as `a ? b : c` does not.
const QUESTION = /\s\p{L}+\?\s*(?:['"`<]|$)/u
const HEADING = /<(h[2-4]|legend|dt)\b[^]*?<\/\1>/g

test('The check knows a question from code', () => {
  assert.match("<h3>{t('Durum nedir?','x','y')}</h3>", QUESTION)
  assert.doesNotMatch("{sectors ? t('Ortam','x','y'):faq?'map':'a'}", QUESTION)
})

for (const name of ['ProductLab', 'ProductSignal', 'ProductComparison', 'ProductWorkshop', 'WorkedExample', 'MarketCost', 'GuideLab', 'GuideLabIndex', 'CompanyLab', 'CompanyLabSearch']) {
  test(`${name} asks nothing in its headings`, () => {
    for (const [heading] of source(name + '.astro').matchAll(HEADING)) assert.doesNotMatch(heading, QUESTION)
  })
}

test('Box titles and labels kept in code or data name a topic', () => {
  // These components hold nothing but box texts, so no text in them may be a question.
  for (const name of ['ProductWorkshop', 'WorkedExample', 'MarketCost', 'GuideLab', 'GuideLabIndex', 'CompanyLab']) {
    const line = source(name + '.astro').split('\n').find(text => QUESTION.test(text))
    assert.equal(line, undefined, name)
  }
  for (const [title] of source('CompanyLabData.ts').matchAll(/title:\s*t\([^)]*\)/g)) assert.doesNotMatch(title, QUESTION)
  for (const language of [0, 1, 2]) {
    for (const [slug, { title, controls }] of Object.entries(cases((...texts) => texts[language], String))) {
      for (const text of [title, ...controls.map(([label]) => label)]) assert.doesNotMatch(text, QUESTION, slug)
    }
  }
})

test('The sector and founder examples ask nothing, in headings or in texts', () => {
  // Unlike QUESTION, this also finds a question followed by another sentence.
  const lines = source('IndustryReview.astro').split('\n').filter(line => /\p{L}\?[\s"]/u.test(line))
  assert.deepEqual(lines, [])
})

test('Every worked example has a title, a slider name and short whole sentences in every language', () => {
  for (const [id, { copy }] of Object.entries(withAmerican(examples))) for (const locale of LOCALE_CODES) {
    const { title, label, count, ...prose } = copy[locale]
    assert.deepEqual(Object.keys(prose), ['story', 'result', 'why', 'caution'], `${id} ${locale}`)
    for (const text of [title, label]) assert.match(text, /^\p{Lu}[^?.:]+$/u, `${id} ${locale}: ${text}`)
    assert.match(count, /^\{n\} \p{L}+$/u)
    for (const text of Object.values(prose)) {
      assert.doesNotMatch(text, /[?;:–—·→]/, `${id} ${locale}: ${text}`)
      for (const sentence of text.split(/(?<=\.)\s+(?=\p{Lu}|\d|kWh)/u)) {
        assert.ok(sentence.split(/\s+/).length <= 15, `${id} ${locale}: ${sentence}`)
      }
    }
  }
})
