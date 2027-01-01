import test from 'node:test'
import assert from 'node:assert/strict'
import { readRawRecords } from '../src/lib/raw-records.mjs'
import { withAmerican } from '../src/i18n/american.mjs'
import { interpretations as interpretationSource } from '../src/data/product-interpretations.mjs'
import { exceptions as exceptionSource } from '../src/data/product-exceptions.mjs'
import { LOCALE_CODES } from '../src/lib/registry.mjs'
import { productExample } from '../src/components/ProductLabExamples.ts'
import { signalFor } from '../src/components/productSignals.ts'

const interpretations = withAmerican(interpretationSource)
const exceptions = withAmerican(exceptionSource)

test('Each product has a distinct interpretation and a published investment focus', () => {
  const { products, pages } = readRawRecords()
  for (const locale of LOCALE_CODES) {
    const seen = new Set()
    for (const product of products) {
      const { slug } = product.translations[locale]
      const entry = interpretations[slug]
      assert.ok(entry?.[locale]?.length > 32, slug + ' ' + locale)
      assert.ok(!seen.has(entry[locale]), slug)
      seen.add(entry[locale])
      assert.ok(exceptions[slug]?.[locale]?.length > 32, slug + ' ' + locale)
      assert.ok(!seen.has(exceptions[slug][locale]), slug)
      seen.add(exceptions[slug][locale])
      const focus = pages.find(page => page.id === entry.focus)
      assert.equal(focus?.translations[locale]?.status, 'published', slug)
      assert.ok(focus.translations[locale].texts.evidence.lead)
    }
  }
})

test('Comparison fields change independently of the action and all chart scales fit', () => {
  for (const locale of LOCALE_CODES) {
    const lang = locale.slice(0,2)
    for (const slug of Object.keys(interpretations)) {
      const sample = productExample(slug, lang)
      const {frames, labels} = sample
      assert.ok(labels.some((_,i) => new Set(frames.map(f => f.cells[i])).size > 1 &&
        frames.some(f => f.cells[i] !== f.action)), slug + ' ' + lang)
      const signal = signalFor(slug,sample,lang)
      if (!signal) continue
      assert.equal(signal.series.length, frames.length)
      assert.ok(signal.series.every(n => n >= 0 && n <= 1), slug + ' ' + lang)
    }
  }
})
