import test from 'node:test'
import assert from 'node:assert/strict'
import { readRawRecords } from '../src/lib/raw-records.mjs'
import { productFocus } from '../src/data/product-focus.mjs'
import { LOCALE_CODES } from '../src/lib/registry.mjs'
import { productExample } from '../src/components/ProductLabExamples.ts'
import { signalFor } from '../src/components/productSignals.ts'

test('Each product has a published investment focus', () => {
  const { products, pages } = readRawRecords()
  for (const locale of LOCALE_CODES) {
    for (const product of products) {
      const { key: slug } = product.translations[locale]
      const focus = pages.find(page => page.id === productFocus[slug])
      assert.equal(focus?.translations[locale]?.status, 'published', slug)
      assert.ok(focus.translations[locale].texts.evidence.lead)
    }
  }
})

test('Comparison fields change independently of the action and all chart scales fit', () => {
  for (const locale of LOCALE_CODES) {
    const lang = locale.slice(0,2)
    for (const slug of Object.keys(productFocus)) {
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
