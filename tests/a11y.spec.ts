import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { PAGES, SAMPLE_PAGES, label, open, FORM_SHOWN } from './helpers';

// Automated rules cover part of WCAG 2.2 AA; they do not prove full conformance.
// Colours are judged in their final state: with reduced motion, items appear at once instead of
// fading in while axe measures them (the motion itself is tested in motion, scroll and logo specs).
test.use({ contextOptions: { reducedMotion: 'reduce' } });
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

async function violations(page: import('@playwright/test').Page) {
  // Colours change with a short transition after a theme switch (both directions, by design).
  // Contrast is measured on the settled colours, never in the middle of a transition. Scroll-driven
  // animations (parallax, reading bar) never finish, so only time-based ones are awaited.
  await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => !('ScrollTimeline' in window && a.timeline instanceof (window as any).ScrollTimeline)).map((a) => a.finished.catch(() => undefined))));
  const result = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).slice(0, 4).join(' | ')}`);
}

// Every page in light at 320 and in dark at 1366; sample pages in all four combinations.
for (const path of PAGES) {
  test(`axe ${label(path)}: light 320 and dark 1366`, async ({ page }) => {
    for (const [scheme, width] of [['light', 320], ['dark', 1366]] as const) {
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width, height: 900 });
      await open(page, path);
      expect(await violations(page), `axe at ${width} in ${scheme}`).toEqual([]);
    }
  });
}

for (const path of SAMPLE_PAGES) {
  test(`axe ${label(path)}: dark 320 and light 1366`, async ({ page }) => {
    for (const [scheme, width] of [['dark', 320], ['light', 1366]] as const) {
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width, height: 900 });
      await open(page, path);
      expect(await violations(page), `axe at ${width} in ${scheme}`).toEqual([]);
    }
  });
}

test('open menus and dropdowns pass axe in both themes', async ({ page }) => {
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'de');
    await page.locator('.nav-toggle').click();
    await page.locator('#site-nav .nav-group-btn').first().click();
    expect(await violations(page), `menu at 320 in ${scheme}`).toEqual([]);
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, 'en-gb');
    await page.locator('.lang-btn').click();
    expect(await violations(page), `language dropdown in ${scheme}`).toEqual([]);
  }
});

test('the open intent combobox passes axe in both themes', async ({ page }) => {
  test.skip(!FORM_SHOWN, 'no page shows a form: the form endpoint is not set yet');
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await open(page, 'de/kontakt');
    await page.locator('#form-contact [role="combobox"]').first().click();
    await expect(page.locator('#form-contact [role="listbox"]').first()).toBeVisible();
    expect(await violations(page), `combobox open in ${scheme}`).toEqual([]);
  }
});

test('form errors pass axe', async ({ page }) => {
  test.skip(!FORM_SHOWN, 'no page shows a form: the form endpoint is not set yet');
  await open(page, 'de/kontakt');
  await page.getByRole('button', { name: 'Nachricht senden' }).click();
  await expect(page.locator('.form-errors')).toBeVisible();
  expect(await violations(page)).toEqual([]);
});

test('landmarks, skip link and named SVGs on every page', async ({ page }) => {
  test.setTimeout(90_000 + PAGES.length * 1_000); // Each route requires a browser navigation.
  for (const path of PAGES) {
    await open(page, path);
    await expect(page.locator('header.site-header')).toHaveCount(1);
    await expect(page.locator('main#main')).toHaveCount(1);
    await expect(page.locator('footer.site-footer')).toHaveCount(1);
    const first = await page.evaluate(() => document.querySelector('a[href], button, input, [tabindex="0"], summary')?.className ?? '');
    expect(first, `first focusable element on ${label(path)}`).toBe('skip-link');
    const unnamed = await page.evaluate(() =>
      Array.from(document.querySelectorAll('svg'))
        .filter((s) => s.getAttribute('aria-hidden') !== 'true')
        .filter((s) => !(s.getAttribute('role') === 'img' && (s.getAttribute('aria-labelledby') || s.getAttribute('aria-label'))))
        .map((s) => s.outerHTML.slice(0, 60)),
    );
    expect(unnamed, `SVG without a name on ${label(path)}`).toEqual([]);
  }
});
