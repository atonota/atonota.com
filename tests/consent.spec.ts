// Cookie consent banner (TUR4.md section 5): shown to a first-time visitor at the bottom, 30 to 45 %
// of the viewport, inverse theme, equal "accept all" and "reject all", settings with categories,
// the choice kept on the device, reopened from the footer. Measurement (Google Tag Manager) loads
// only after consent; tests/measurement.spec.ts covers it. It is a labelled region, not a modal:
// focus is never trapped. Measurement hosts are stubbed or aborted, so no test reaches them.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { BASE_URL } from '../playwright.config';
import { CONSENT_KEY, blockTrackers, focusIndicatorProblem, open, openFresh, pageOverflow, tabKeys } from './helpers';

const origin = new URL(BASE_URL).origin;
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const LABELS = {
  de: { path: 'de', title: 'Ihre Privatsphäre, Ihre Entscheidung', accept: 'Alle akzeptieren', reject: 'Alle ablehnen', settings: 'Einstellungen', save: 'Auswahl speichern', footer: 'Cookie-Einstellungen', policy: '/de/rechtliches/cookies' },
  'en-gb': { path: 'en-gb', title: 'Your privacy, your decision', accept: 'Accept all', reject: 'Reject all', settings: 'Settings', save: 'Save selection', footer: 'Cookie settings', policy: '/en-gb/legal/cookies' },
  tr: { path: 'tr', title: 'Gizliliğiniz, sizin kararınız', accept: 'Tümünü kabul edin', reject: 'Tümünü reddedin', settings: 'Ayarlar', save: 'Seçimi kaydedin', footer: 'Çerez ayarları', policy: '/tr/yasal/cerezler' },
} as const;

const banner = (page: Page) => page.locator('#consent');
const settled = (page: Page) => page.evaluate(() => Promise.all(document.getAnimations().filter((a) => !('ScrollTimeline' in window && a.timeline instanceof (window as any).ScrollTimeline)).map((a) => a.finished.catch(() => undefined))));
const stored = (page: Page) => page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), CONSENT_KEY);

// On a small screen 45 % would leave the text only a line or two, so there the banner may grow until the
// text part shows 8rem (or all of its text). The 45 % limit is checked wherever it leaves that much.
// tests/consent-small.spec.ts covers the small screens in detail.
const limitProblem = (page: Page) =>
  page.locator('#consent').evaluate((box) => {
    const body = box.querySelector<HTMLElement>('.consent-body')!;
    const height = box.getBoundingClientRect().height;
    const chrome = box.querySelector<HTMLElement>('.consent-inner')!.offsetHeight - body.offsetHeight;
    const text = Math.min(body.scrollHeight, 8 * parseFloat(getComputedStyle(document.documentElement).fontSize));
    if (height > innerHeight + 0.5) return `taller than the screen: ${height}`;
    if (0.45 * innerHeight - chrome >= text) return height / innerHeight <= 0.455 ? '' : `above 45 %: ${height}`;
    return body.clientHeight >= text - 1 ? '' : `text part too low: ${body.clientHeight}`;
  });

test.beforeEach(async ({ context }) => blockTrackers(context));

test('a first visit shows the banner as a labelled region in every language; a returning visitor does not see it', async ({ page }) => {
  for (const l of Object.values(LABELS)) {
    await openFresh(page, l.path);
    const region = page.getByRole('region', { name: l.title });
    await expect(region).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
    await expect(region.getByRole('link', { name: /./ })).toHaveAttribute('href', l.policy);
    // Not a modal: no dialog role, no inert page.
    expect(await page.locator('[aria-modal="true"], dialog[open]').count()).toBe(0);
    // The example on the home page keeps its own hidden panels inert; the page around it stays usable.
    expect(await page.locator('[inert]:not([data-company-lab] *, [data-vision-map] *, [data-focus-orbit] [id^="focus-theme-"])').count()).toBe(0);
    expect(await page.locator('[inert]:is(html, body, header, main, footer, nav, section), [inert] :is(main, header, footer)').count()).toBe(0);
  }
  const returning = await page.context().newPage();
  await open(returning, 'de');
  await expect(returning.locator('#consent')).toBeHidden();
  await returning.close();
});

for (const [width, height] of [[390, 844], [1366, 900], [320, 568], [768, 1024]] as const) {
  test(`at ${width} x ${height} the banner sits at the bottom and covers 30 to 45 % of the viewport, more only for the text`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await openFresh(page, 'de');
    await expect(banner(page)).toBeVisible();
    // The slide-in starts two frames after the banner is shown; measure it once it has arrived.
    await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
    await settled(page);
    const box = (await banner(page).boundingBox())!;
    expect(box.height / height, `share of ${height}px`).toBeGreaterThanOrEqual(0.3 - 0.005);
    expect(await limitProblem(page), `share of ${height}px`).toBe('');
    expect(Math.round(box.y + box.height)).toBe(height);
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  });
}

test('accept and reject have equal size and style in every language; settings is there', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const l of Object.values(LABELS)) {
    await openFresh(page, l.path);
    const accept = banner(page).getByRole('button', { name: l.accept });
    const reject = banner(page).getByRole('button', { name: l.reject });
    await expect(accept).toBeVisible();
    await expect(reject).toBeVisible();
    const look = (el: Element) => {
      const s = getComputedStyle(el);
      return [s.backgroundColor, s.color, s.fontSize, s.fontWeight, s.paddingTop, s.paddingInlineStart, s.borderRadius, s.borderTopWidth, s.borderTopColor].join('|');
    };
    expect(await accept.evaluate(look)).toBe(await reject.evaluate(look));
    const a = (await accept.boundingBox())!;
    const r = (await reject.boundingBox())!;
    expect(Math.abs(a.height - r.height)).toBeLessThanOrEqual(1);
    expect(Math.abs(a.width - r.width)).toBeLessThanOrEqual(1);
    await expect(banner(page).getByRole('button', { name: l.settings, exact: true })).toBeVisible();
  }
});

test('inverse theme: a darker banner in the light theme and a lighter banner in the dark theme; axe passes', async ({ page }) => {
  const lum = (rgb: string) => {
    const [r, g, b] = rgb.match(/[\d.]+/g)!.map(Number);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await openFresh(page, 'en-gb');
    await settled(page);
    const bg = await banner(page).evaluate((el) => getComputedStyle(el).backgroundColor);
    const body = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    if (scheme === 'light') expect(lum(bg), `${bg} darker than ${body}`).toBeLessThan(lum(body));
    else expect(lum(bg), `${bg} lighter than ${body}`).toBeGreaterThan(lum(body));
    await banner(page).getByRole('button', { name: 'Settings', exact: true }).click();
    const result = await new AxeBuilder({ page }).include('#consent').withTags(TAGS).analyze();
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`), scheme).toEqual([]);
  }
});

test('settings show three categories; necessary is on and fixed; save stores the choice and fires consentchange', async ({ page }) => {
  await openFresh(page, 'de');
  await page.evaluate(() => {
    (window as any).events = [];
    document.addEventListener('consentchange', (e: any) => (window as any).events.push(e.detail));
  });
  expect(await page.evaluate(() => (window as any).consent)).toMatchObject({ necessary: true, analytics: false, marketing: false, decided: false });
  const settings = banner(page).getByRole('button', { name: 'Einstellungen', exact: true });
  await expect(settings).toHaveAttribute('aria-expanded', 'false');
  await settings.click();
  await expect(settings).toHaveAttribute('aria-expanded', 'true');
  const boxes = banner(page).locator('input[type="checkbox"][data-category]');
  await expect(boxes).toHaveCount(3);
  expect(await boxes.evaluateAll((els) => els.map((e) => e.getAttribute('data-category')))).toEqual(['necessary', 'analytics', 'marketing']);
  const necessary = banner(page).locator('input[data-category="necessary"]');
  await expect(necessary).toBeChecked();
  await expect(necessary).toBeDisabled();
  await expect(banner(page).locator('input[data-category="analytics"]')).not.toBeChecked();
  await banner(page).locator('label.switch', { has: page.locator('input[data-category="analytics"]') }).click();
  await banner(page).getByRole('button', { name: 'Auswahl speichern' }).click();
  await expect(banner(page)).toBeHidden();
  expect(await stored(page)).toMatchObject({ v: 2, analytics: true, marketing: false, date: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/) });
  expect(await page.evaluate(() => (window as any).consent)).toMatchObject({ analytics: true, marketing: false, decided: true });
  expect(await page.evaluate(() => (window as any).events)).toEqual([expect.objectContaining({ analytics: true, marketing: false })]);
  // A reload keeps the choice: no banner.
  await page.reload();
  await expect(page.locator('html')).not.toHaveAttribute('data-consent-shown', /.*/);
  await expect(banner(page)).toBeHidden();
  expect(await page.evaluate(() => (window as any).consent)).toMatchObject({ analytics: true, decided: true });
});

test('reject all is stored; the footer button reopens the banner by keyboard and focus comes back', async ({ page, context, browserName }) => {
  const keys = tabKeys(browserName);
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url()));
  await openFresh(page, 'en-gb');
  await banner(page).getByRole('button', { name: 'Reject all' }).click();
  await expect(banner(page)).toBeHidden();
  expect(await stored(page)).toMatchObject({ v: 2, analytics: false, marketing: false });

  await page.goto('en-gb/portfolio');
  await expect(banner(page)).toBeHidden();
  const reopen = page.locator('footer').getByRole('button', { name: 'Cookie settings' });
  await expect(reopen).toBeVisible();
  await reopen.focus();
  await page.keyboard.press(keys.prev);
  await page.keyboard.press(keys.next);
  await expect(reopen).toBeFocused();
  expect(await focusIndicatorProblem(page)).toBe('');
  await page.keyboard.press('Enter');
  await expect(banner(page)).toBeVisible();
  // Focus moves into the banner, and the earlier choice is shown.
  expect(await page.evaluate(() => !!document.activeElement?.closest('#consent'))).toBe(true);
  // A second Enter within half a second would be part of the press that opened the banner (consent-repeat.spec.ts).
  await page.waitForTimeout(600);
  await banner(page).getByRole('button', { name: 'Accept all' }).focus();
  await page.keyboard.press('Enter');
  await expect(banner(page)).toBeHidden();
  await expect(reopen).toBeFocused();
  expect(await stored(page)).toMatchObject({ analytics: true, marketing: true });

  // Rejecting sent nothing anywhere. Accepting loads Google Tag Manager once (stubbed here) and
  // nothing else leaves the site; the stub sets no cookie.
  await expect.poll(() => requests.filter((u) => !u.startsWith(origin) && !u.startsWith('data:'))).toEqual(['https://www.googletagmanager.com/gtm.js?id=GTM-KL4KT339']);
  expect(await context.cookies()).toEqual([]);
});

test('focus is never trapped: Tab leaves the banner and reaches the page', async ({ page, browserName }) => {
  const keys = tabKeys(browserName);
  await openFresh(page, 'de');
  await banner(page).getByRole('button', { name: 'Alle akzeptieren' }).focus();
  let left = false;
  for (let i = 0; i < 8 && !left; i += 1) {
    await page.keyboard.press(keys.next);
    left = await page.evaluate(() => !!document.activeElement && document.activeElement !== document.body && !document.activeElement.closest('#consent'));
  }
  expect(left, 'Tab moves on past the banner').toBe(true);
  await expect(banner(page)).toBeVisible();
  // Escape closes the settings panel only; the decision stays with the visitor.
  await banner(page).getByRole('button', { name: 'Einstellungen', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(page.locator('#consent-settings')).toBeHidden();
  await expect(banner(page)).toBeVisible();
});

test('reduced motion: the slide-in takes no longer than 1 ms; otherwise it uses the shared curve', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openFresh(page, 'de');
  const durations = await banner(page).evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(durations.split(',').every((d) => parseFloat(d) * (d.trim().endsWith('ms') ? 1 : 1000) <= 1), durations).toBe(true);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const easing = await banner(page).evaluate((el) => getComputedStyle(el).transitionTimingFunction);
  for (const e of easing.split(/,(?![^(]*\))/)) expect(e.trim()).toBe('cubic-bezier(0.65, 0, 0.35, 1)');
});

test('readable at 200 % text: no horizontal overflow, every button can be reached and used', async ({ page }) => {
  for (const [width, height] of [[320, 568], [390, 844]] as const) {
    await page.setViewportSize({ width, height });
    // Each width starts as a first visit: the choice made at the previous width is forgotten.
    await page.evaluate((key) => { try { localStorage.removeItem(key); } catch {} }, CONSENT_KEY).catch(() => undefined);
    await openFresh(page, 'de');
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
    await page.waitForTimeout(50);
    expect(await pageOverflow(page), `${width}px`).toBeLessThanOrEqual(0);
    const wide = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>('#consent *'))
        .filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
        .map((el) => `${el.tagName.toLowerCase()} "${(el.textContent || '').trim().slice(0, 20)}"`),
    );
    expect(wide, `${width}px`).toEqual([]);
    const reject = banner(page).getByRole('button', { name: 'Alle ablehnen' });
    await reject.scrollIntoViewIfNeeded();
    await expect(reject).toBeInViewport();
    await reject.click();
    await expect(banner(page)).toBeHidden();
  }
});

test('the page works when storage throws, and without JavaScript the banner stays hidden', async ({ page, browser }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); }, configurable: true });
    // Nothing can be stored, so the language window stays away only for a visitor who reads German.
    Object.defineProperty(navigator, 'languages', { get: () => ['de-DE'], configurable: true });
  });
  await openFresh(page, 'de');
  await banner(page).getByRole('button', { name: 'Alle ablehnen' }).click();
  await expect(banner(page)).toBeHidden();
  expect(errors).toEqual([]);

  const context = await browser.newContext({ javaScriptEnabled: false });
  const nojs = await context.newPage();
  await nojs.goto('de');
  await expect(nojs.locator('#consent')).toBeHidden();
  // The footer button needs JavaScript and stays hidden; the cookie policy is still one link away.
  await expect(nojs.locator('footer button[data-consent-open]')).toBeHidden();
  await expect(nojs.locator('footer').getByRole('link', { name: 'Cookie-Richtlinie' })).toHaveAttribute('href', LABELS.de.policy);
  await context.close();
});

// Phones: Safari's bars take part of the screen (CEREZ-BANDI-MOBIL.md). At the visible heights the
// banner keeps its height limit and every button is fully inside it and usable, also with the settings
// open. With 200 % text these screens cannot hold the buttons and a readable text height together, so
// the whole banner scrolls and every button is reached by scrolling.
for (const [width, height] of [[390, 664], [320, 568]] as const) {
  test(`phone ${width} x ${height}: every banner button is fully visible; at 200 % text the whole banner scrolls`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await openFresh(page, 'tr');
    await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
    await settled(page);
    const inView = async () =>
      page.locator('#consent button:not([hidden])').evaluateAll((els) =>
        els.map((b) => {
          const r = b.getBoundingClientRect();
          const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return { name: (b.textContent || '').trim(), inside: r.top >= 0 && r.bottom <= innerHeight + 0.5 && r.left >= 0 && r.right <= innerWidth + 0.5, hit: !!top && b.contains(top) };
        }),
      );
    const box = (await banner(page).boundingBox())!;
    expect(box.height / height).toBeGreaterThanOrEqual(0.3 - 0.005);
    expect(await limitProblem(page)).toBe('');
    for (const b of await inView()) expect(b, b.name).toMatchObject({ inside: true, hit: true });

    await banner(page).locator('[data-consent-action="settings"]').click();
    await settled(page);
    for (const b of await inView()) expect(b, `settings open: ${b.name}`).toMatchObject({ inside: true, hit: true });

    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    // The banner measures itself again in one of the next frames.
    await expect(banner(page)).toHaveAttribute('data-consent-whole', '');
    const buttons = page.locator('#consent button:not([hidden])');
    for (let i = 0; i < await buttons.count(); i++) {
      await buttons.nth(i).evaluate((b) => b.scrollIntoView({ block: 'nearest' }));
      const b = (await inView())[i];
      expect(b, `200 %: ${b.name}`).toMatchObject({ inside: true, hit: true });
    }
    const scrolls = await banner(page).evaluate((el) => el.scrollHeight > el.clientHeight && getComputedStyle(el).overflowY === 'auto');
    expect(scrolls, 'the banner scrolls at 200 %').toBe(true);
  });
}

test('iPhone profile: the banner buttons are fully visible and can be tapped @touch', async ({ page }) => {
  await openFresh(page, 'tr');
  await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
  await settled(page);
  for (const action of ['accept', 'reject', 'settings']) {
    const b = banner(page).locator(`[data-consent-action="${action}"]`);
    const r = (await b.boundingBox())!;
    const vh = await page.evaluate(() => innerHeight);
    expect(r.y, action).toBeGreaterThanOrEqual(0);
    expect(r.y + r.height, action).toBeLessThanOrEqual(vh + 0.5);
  }
  await banner(page).locator('[data-consent-action="reject"]').tap();
  await expect(banner(page)).toBeHidden();
});

test('on a small phone the banner heading is visible first; the text part scrolls from the top', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await openFresh(page, 'tr');
  await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
  await settled(page);
  const pos = await page.locator('#consent .consent-body').evaluate((body) => {
    const h = body.querySelector('h2')!.getBoundingClientRect();
    const b = body.getBoundingClientRect();
    return { headingTop: h.top, bodyTop: b.top, scrollTop: body.scrollTop };
  });
  expect(pos.scrollTop).toBe(0);
  expect(pos.headingTop).toBeGreaterThanOrEqual(pos.bodyTop - 1);
});

// CEREZ-BANDI-MOBIL.md item 4: at 390 px wide, with or without Safari's bars, the heading, the text,
// the policy link and the buttons all fit; the text part needs no scrolling in any language.
for (const [width, height] of [[390, 664], [390, 844]] as const) {
  test(`phone ${width} x ${height}: heading, text and policy link fit without scrolling in every language`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const [key, l] of Object.entries(LABELS)) {
      await openFresh(page, key);
      await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
      await settled(page);
      const fit = await page.locator('#consent .consent-body').evaluate((body) => {
        const link = body.querySelector('.consent-text a')!.getBoundingClientRect();
        const b = body.getBoundingClientRect();
        return { overflow: body.scrollHeight - body.clientHeight, linkInside: link.top >= b.top - 0.5 && link.bottom <= b.bottom + 0.5 };
      });
      expect(fit.overflow, `${key}: the text part needs no scrolling`).toBeLessThanOrEqual(1);
      expect(fit.linkInside, `${key}: the policy link is fully visible`).toBe(true);
      await expect(banner(page).getByRole('link')).toHaveAttribute('href', l.policy);
    }
  });
}

// Findability (bulunabilirlik package): the banner comes after the main content in the HTML, so
// crawlers and screen readers meet the page first. A second skip link leads keyboard users to it.
// window.consent and the "consentchange" event stay as they are.
test('the banner comes after the main content; while it is shown a skip link leads to it', async ({ page, browserName }) => {
  const keys = tabKeys(browserName);
  await page.setViewportSize({ width: 390, height: 844 });
  await openFresh(page, 'de');
  const order = await page.evaluate(() => {
    const main = document.querySelector('main')!;
    const banner = document.querySelector('[data-consent]')!;
    return main.compareDocumentPosition(banner) & Node.DOCUMENT_POSITION_FOLLOWING;
  });
  expect(order).toBeTruthy();
  await expect(page.getByRole('region', { name: 'Ihre Privatsphäre, Ihre Entscheidung' })).toBeVisible();
  const skip = page.locator('[data-consent-skip]');
  await expect(skip).toHaveText('Zu den Cookie-Einstellungen');
  // The second skip link follows the skip-to-content link in the tab order.
  await page.keyboard.press(keys.next);
  await page.keyboard.press(keys.next);
  await expect(skip).toBeFocused();
  expect(await focusIndicatorProblem(page)).toBe('');
  await page.keyboard.press('Enter');
  await expect(page.locator('#consent-title')).toBeFocused();
  await page.getByRole('button', { name: 'Alle ablehnen' }).click();
  await expect(skip).toBeHidden();
  expect(await page.evaluate(() => (window as any).consent?.decided)).toBe(true);
});

test('without a stored choice the HTML puts the banner after </main> and hides the skip link until a script shows it', async ({ request }) => {
  const html = await (await request.get(`${origin}/de`)).text();
  expect(html.indexOf('data-consent ')).toBeGreaterThan(html.indexOf('</main>'));
  expect(html).toMatch(/<a class="skip-link-consent" href="#consent-title" data-consent-skip hidden>/);
});

test('reopening the settings while the banner is still closing keeps it open', async ({ page }) => {
  // Slow frames, as on a busy device: the closing timer of the first decision runs out after the
  // reopening click but before the first frame of the reopened banner.
  await page.addInitScript(() => {
    window.requestAnimationFrame = (cb) => window.setTimeout(() => cb(performance.now()), 500);
  });
  await openFresh(page, 'en-gb');
  await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
  const closing = await page.evaluate(() => {
    const box = document.querySelector<HTMLElement>('#consent')!;
    box.querySelector<HTMLElement>('[data-consent-action="accept"]')!.click();
    document.querySelector<HTMLElement>('footer button[data-consent-open]')!.click();
    return parseFloat(getComputedStyle(box).transitionDuration) * 1000;
  });
  expect(closing).toBeGreaterThan(0);
  expect(closing).toBeLessThan(1000);
  await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
  await expect(banner(page)).toBeVisible();
  await banner(page).getByRole('button', { name: 'Reject all' }).click();
  await expect(banner(page)).toBeHidden();
  expect(await stored(page)).toMatchObject({ v: 2, analytics: false, marketing: false });
});
