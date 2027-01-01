import {test, expect} from '@playwright/test'
import {open, pathOf} from './helpers'
import {LOCALE_CODES} from '../src/lib/registry.mjs'
import {pick} from '../src/i18n/pick.mjs'
import {cases} from '../src/data/product-cases/index.mjs'

for (const locale of LOCALE_CODES) {
  test('Product comparison follows selection and reset in ' + locale, async ({page}) => {
    await page.setViewportSize({width:320,height:800})
    await open(page,pathOf('products','product-billing',locale))
    const lab = page.locator('[data-product-lab]')
    const comparison = lab.locator('[data-comparison]')
    const first = comparison.locator('details').first()
    // The rows repeat the words on the buttons. The balance is measured, so each row carries a bar.
    await expect(first.locator('li > span')).toHaveText(pick(cases.billing,locale).options)
    await expect(first.locator('li > strong')).toHaveText(locale.startsWith('en') ? ['€900','€550','€0'] : ['900 €','550 €','0 €'])
    expect(await first.locator('b').evaluateAll(bars => bars.map(bar => Number(getComputedStyle(bar).getPropertyValue('--ratio')).toFixed(2)))).toEqual(['1.00','0.61','0.00'])
    const expanded = await first.evaluate(el => (el as HTMLDetailsElement).open)
    await first.locator('summary').focus()
    await page.keyboard.press('Enter')
    await expect(first).toHaveJSProperty('open',!expanded)
    if (expanded) await page.keyboard.press('Enter')
    await expect(first).toHaveJSProperty('open',true)
    await lab.locator('[data-choice="1"]').click()
    await expect(comparison.locator('details').first().locator('[aria-current=true]')).toHaveAttribute('data-option','1')
    await lab.locator('[data-reset-example]').click()
    await expect(comparison.locator('details').first().locator('[aria-current=true]')).toHaveAttribute('data-option','0')
    await expect(page.locator('[data-investment-focus] a').first()).toHaveAttribute('href','/'+pathOf('pages','focus_finance',locale))
    await page.evaluate(() => {document.documentElement.style.fontSize = '200%'})
    expect(await comparison.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
  })
}
