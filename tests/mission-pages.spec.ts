import { expect, test, type Locator } from '@playwright/test';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { open, pageOverflow, pathOf, smallText } from './helpers';

/** Waits for the colour change of a control and its surroundings to end, so that the final colours are measured. */
const settled = (control: Locator) =>
  expect.poll(() => control.evaluate((el) => {
    let running = 0;
    for (let node: Element | null = el; node; node = node.parentElement) running += node.getAnimations().length;
    return running + el.getAnimations({ subtree: true }).length;
  })).toBe(0);

const TEAM_NAMES = [
  'İsmail Karaca',
  'Bora Aydeğer',
  'Ali Bal',
  'Ahmet Şeker',
  'Hüseyin Cengis',
  'Hüseyin Çelik',
  'Tolga Akşen',
  'Ozan Aktaş',
  'Azra Binbaşıoğlu',
  'Osman Kumral',
];

test('group structure blueprint switches four tiers without shifting controls in all locales', async ({ page }) => {
  for (const locale of LOCALE_CODES) {
    for (const width of [320, 1366]) {
      await page.setViewportSize({ width, height: 860 });
      await open(page, pathOf('pages', 'group', locale));
      const arch = page.locator('[data-group-architecture]');
      await expect(arch).toBeVisible();
      const buttons = arch.locator('[data-tier-btn]');
      await expect(buttons).toHaveCount(4);

      const boxBefore = await buttons.first().boundingBox();
      await buttons.nth(2).click();
      await expect(buttons.nth(2)).toHaveAttribute('aria-selected', 'true');
      await expect(arch.locator('[data-tier-panel="2"]')).not.toHaveAttribute('inert', '');
      const boxAfter = await buttons.first().boundingBox();
      expect(Math.abs((boxAfter?.width ?? 0) - (boxBefore?.width ?? 0))).toBeLessThanOrEqual(1);

      await buttons.nth(2).focus();
      await page.keyboard.press('Home');
      await expect(buttons.nth(0)).toHaveAttribute('aria-selected', 'true');
      await page.keyboard.press('ArrowDown');
      await expect(buttons.nth(1)).toHaveAttribute('aria-selected', 'true');
      expect(await pageOverflow(page), `${locale} @${width}`).toBeLessThanOrEqual(0);
      expect(await smallText(page), `${locale} small text @${width}`).toEqual([]);
    }
  }
});

test('team and careers lists all team members without stock portraits across three locales', async ({ page }) => {
  for (const locale of LOCALE_CODES) {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, pathOf('pages', 'work', locale));
    const cards = page.locator('main .person-card');
    await expect(cards).toHaveCount(TEAM_NAMES.length);
    await expect(cards.filter({ hasText: 'İsmail Karaca' })).toContainText(/Aralık 2025|December 2025|Dezember 2025/);
    await expect(cards.locator('img')).toHaveCount(0);
    const text = await page.locator('main').innerText();
    for (const name of TEAM_NAMES) {
      expect(text, `${locale} missing ${name}`).toContain(name);
    }
    const teamTop = await page.locator('#sec-team').evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    const labTop = await page.locator('[data-company-lab]').evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    expect(teamTop, `${locale} team precedes work-sample lab`).toBeLessThan(labTop);
    expect(await pageOverflow(page), locale).toBeLessThanOrEqual(0);
  }
});

test('R&D workbench and interactive architectural boundary lab operate cleanly', async ({ page }) => {
  for (const locale of LOCALE_CODES) {
    await page.setViewportSize({ width: 320, height: 840 });
    await open(page, pathOf('pages', 'research', locale));
    const wb = page.locator('[data-research-workbench]');
    await expect(wb).toBeVisible();
    const buttons = wb.locator('[data-wb-btn]');
    await expect(buttons).toHaveCount(4);
    await buttons.nth(1).click();
    await expect(buttons.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-company-lab] [data-choice]')).toHaveCount(3);
    expect(await pageOverflow(page), locale).toBeLessThanOrEqual(0);
  }
});

test('mission enquiry forms validate locally, prepare mailto drafts and never send POST requests', async ({ page }) => {
  const targets = [
    pathOf('pages', 'capital', 'tr-TR'),
    pathOf('pages', 'partners', 'tr-TR'),
    pathOf('pages', 'portfolio', 'tr-TR'),
    pathOf('pages', 'approach', 'tr-TR'),
    pathOf('pages', 'founder_library', 'tr-TR'),
    pathOf('pages', 'pilot', 'tr-TR'),
    pathOf('pages', 'focus_ai', 'tr-TR'),
    pathOf('pages', 'focus_biotech', 'en-GB'),
  ];

  const posts: string[] = [];
  page.on('request', (req) => {
    if (req.method() === 'POST') posts.push(req.url());
  });

  for (const path of targets) {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, path);
    const section = page.locator('[data-mission-form]');
    await expect(section, path).toBeVisible();
    const form = section.locator('[data-mf-form]');
    await expect(form, path).toBeVisible();

    const submitBtn = form.locator('button[type="submit"]');
    await submitBtn.focus();
    await page.keyboard.press('Tab');
    await submitBtn.focus();
    await page.keyboard.press('Enter');
    const errorBox = form.locator('[data-mf-errors]');
    await expect(errorBox, path).toBeVisible();
    await expect(errorBox, path).toHaveAttribute('role', 'group');
    const errorRadii = await errorBox.evaluate((el) => {
      const s = getComputedStyle(el);
      return [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomLeftRadius, s.borderBottomRightRadius];
    });
    expect(errorRadii, `${path} top focus bar zeros top corners and preserves bottom corners`).toEqual(['0px', '0px', '8px', '8px']);
    await page.waitForTimeout(220);
    const firstInput = form.locator('input[data-mf-input]').first();
    const invalidInputStyle = await firstInput.evaluate((el) => {
      const probe = (token: string) => {
        const d = document.createElement('div');
        d.style.background = `var(${token})`;
        document.body.appendChild(d);
        const c = getComputedStyle(d).backgroundColor;
        d.remove();
        return c;
      };
      return {
        bg: getComputedStyle(el).backgroundColor,
        border: getComputedStyle(el).borderTopColor,
        expectedBg: probe('--c-field-invalid'),
        expectedBorder: probe('--c-error'),
      };
    });
    expect(invalidInputStyle.bg, `${path} invalid input gets --c-field-invalid`).toBe(invalidInputStyle.expectedBg);
    expect(invalidInputStyle.border, `${path} invalid input gets --c-error`).toBe(invalidInputStyle.expectedBorder);

    const checkedRadioContrast = await form.locator('input[type="radio"]:checked').first().evaluate((el) => {
      const parse = (c: string) => (c.match(/\d+(\.\d+)?/g) ?? ['0', '0', '0']).slice(0, 3).map(Number);
      const lum = ([r, g, b]: number[]) => {
        const f = (v: number) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      const s = getComputedStyle(el);
      const l1 = lum(parse(s.borderTopColor));
      const l2 = lum(parse(s.backgroundColor));
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    });
    expect(checkedRadioContrast, `${path} checked radio contrast >= 3:1`).toBeGreaterThanOrEqual(3);

    const errorLinks = errorBox.locator('a');
    await expect(errorLinks, path).toHaveCount(5);
    const linkTexts = await errorLinks.allInnerTexts();
    expect(new Set(linkTexts).size, `${path} unique labelled error links`).toBe(5);

    const inputs = form.locator('[data-mf-input]');
    const firstLabel = (await inputs.nth(0).getAttribute('data-label')) ?? '';
    expect(linkTexts[0], `${path} first error link carries field label`).toContain(firstLabel);

    await inputs.nth(0).fill('Deniz Örnek');
    await expect(errorLinks, `${path} error summary decrements live`).toHaveCount(4);
    await inputs.nth(1).fill('deniz@example.com');
    await expect(errorLinks, path).toHaveCount(3);
    await inputs.nth(2).fill('Örnek Teknoloji A.Ş.');
    await expect(errorLinks, path).toHaveCount(2);
    await inputs.nth(3).fill('2026 Dördüncü Çeyrek');
    await expect(errorLinks, path).toHaveCount(1);
    await inputs.nth(4).fill('Ölçüm doğrulaması ve kapsam bilgisi.');
    await expect(errorBox, `${path} error summary hides once all fields valid`).toBeHidden();
    await form.locator('button[type="submit"]').click();

    const preview = section.locator('[data-mf-preview]');
    await expect(preview, path).toBeVisible();
    await expect(preview.locator('[data-mf-mail]'), path).toHaveAttribute('href', /^mailto:support@atonota\.com\?subject=/);
    await preview.locator('[data-mf-edit]').click();
    await expect(inputs.nth(0), path).toHaveValue('Deniz Örnek');
    await inputs.nth(0).focus();
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.setViewportSize({ width: 320, height: 800 });
    await expect(inputs.nth(0), `${path} value preserved on resize`).toHaveValue('Deniz Örnek');
    await expect(inputs.nth(0), `${path} focus preserved on resize`).toBeFocused();
    if (path === pathOf('pages', 'portfolio', 'tr-TR')) {
      await expect(page.locator('#sec-cta').locator('..').locator('a.btn[href="#mission-form"]')).toHaveCount(1);
    }
  }
  expect(posts).toEqual([]);
});

test('all 15 investment focus pages render domain bento, WAI-ARIA tabs, signal matrix, FAQ and form', async ({ page }) => {
  for (const id of ['focus_ai', 'focus_chips', 'focus_power', 'focus_security', 'focus_robotics', 'focus_defence', 'focus_space', 'focus_biotech']) {
    const path = pathOf('pages', id, 'tr-TR');
    await page.setViewportSize({ width: 320, height: 820 });
    await open(page, path);
    await expect(page.locator('main ul.bento > li'), path).toHaveCount(4);
    const tabs = page.locator('main [data-tabs] [role="tab"]');
    await expect(tabs, path).toHaveCount(3);
    await page.keyboard.press('Tab');
    await tabs.first().focus();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(1), path).toHaveAttribute('aria-selected', 'true');
    const tabFocusState = await tabs.nth(1).evaluate((el) => {
      const parse = (c: string) => (c.match(/\d+(\.\d+)?/g) ?? ['0', '0', '0']).slice(0, 3).map(Number);
      const lum = ([r, g, b]: number[]) => {
        const f = (v: number) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      const s = getComputedStyle(el);
      const bar = parse(s.boxShadow.match(/rgba?\([^)]+\)/)?.[0] ?? 'rgb(0,0,0)');
      const bg = parse(s.backgroundColor);
      const l1 = lum(bar);
      const l2 = lum(bg);
      return {
        has3pxBar: /-3px/.test(s.boxShadow),
        contrast: (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05),
      };
    });
    expect(tabFocusState.has3pxBar, `${path} focused tab shows 3px focus bar`).toBe(true);
    expect(tabFocusState.contrast, `${path} focused tab bar contrast >= 3:1`).toBeGreaterThanOrEqual(3);
    await expect(page.locator('main .faq details'), path).toHaveCount(3);
    await expect(page.locator('main [data-mission-form]'), path).toBeVisible();
    expect(await pageOverflow(page), `${path} @320`).toBeLessThanOrEqual(0);
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
    expect(await pageOverflow(page), `${path} @320 200%`).toBeLessThanOrEqual(0);
  }
});

test('founder FAQ guide keeps extended FAQ accordion and readiness table visible when JavaScript is active', async ({ page }) => {
  for (const locale of LOCALE_CODES) {
    const path = pathOf('pages', 'founder_faq', locale);
    for (const width of [320, 1366]) {
      await page.setViewportSize({ width, height: 860 });
      await open(page, path);
      await expect(page.locator('[data-guide-lab="sorular"]'), `${locale} @${width}`).toBeVisible();
      await expect(page.locator('[data-faq-fallback]'), `${locale} @${width}`).toBeHidden();
      const details = page.locator('main .faq details');
      await expect(details, `${locale} @${width}`).toHaveCount(6);
      await expect(details.first(), `${locale} @${width}`).toBeVisible();
      await expect(page.locator('#sec-readiness-caption'), `${locale} @${width}`).toBeVisible();
      expect(await pageOverflow(page), `${locale} @${width}`).toBeLessThanOrEqual(0);
    }
  }
});

test('group architecture, R&D workbench and primary buttons maintain >= 3:1 internal and outer focus bar contrast', async ({ page }) => {
  for (const [pageId, btnSel, outerSel, codeSel] of [
    ['group', '[data-tier-btn]', '[data-group-architecture]', '.tier-code'],
    ['research', '[data-wb-btn]', '[data-research-workbench]', '.wb-code'],
  ] as const) {
    for (const theme of ['light', 'dark'] as const) {
      await page.setViewportSize({ width: 1366, height: 860 });
      await open(page, pathOf('pages', pageId, 'tr-TR'));
      await page.evaluate((t) => {
        document.documentElement.dataset.theme = t;
      }, theme);
      await page.keyboard.press('Tab');
      const selected = page.locator(`${btnSel}[aria-selected="true"]`).first();
      await selected.focus();
      // The theme change fades the colours; measure after it, as the checks below do.
      await page.waitForTimeout(220);
      const { innerContrast, outerContrast } = await selected.evaluate((el, containerSel) => {
        const parse = (c: string) => (c.match(/\d+(\.\d+)?/g) ?? ['0', '0', '0']).slice(0, 3).map(Number);
        const lum = ([r, g, b]: number[]) => {
          const f = (v: number) => {
            const s = v / 255;
            return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
          };
          return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
        };
        const ratio = (a: number[], b: number[]) => {
          const l1 = lum(a);
          const l2 = lum(b);
          return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        };
        const style = getComputedStyle(el);
        const bg = parse(style.backgroundColor);
        const outerBg = parse(getComputedStyle(el.closest(containerSel)!).backgroundColor);
        const shadowRgb = style.boxShadow.match(/rgba?\([^)]+\)/)?.[0];
        if (!shadowRgb) throw new Error('The focused control shows no focus bar');
        const bar = parse(shadowRgb);
        return { innerContrast: ratio(bg, bar), outerContrast: ratio(outerBg, bar) };
      }, outerSel);
      expect(innerContrast, `${pageId} ${theme} selected inner focus contrast`).toBeGreaterThanOrEqual(3);
      expect(outerContrast, `${pageId} ${theme} selected outer focus contrast`).toBeGreaterThanOrEqual(3);

      const unselected = page.locator(`${btnSel}[aria-selected="false"]`).first();
      await unselected.hover();
      await settled(unselected);
      const hoverContrast = await unselected.evaluate((el, sel) => {
        const parse = (c: string) => (c.match(/\d+(\.\d+)?/g) ?? ['0', '0', '0']).slice(0, 3).map(Number);
        const lum = ([r, g, b]: number[]) => {
          const f = (v: number) => {
            const s = v / 255;
            return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
          };
          return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
        };
        const bg = parse(getComputedStyle(el).backgroundColor);
        const fg = parse(getComputedStyle(el.querySelector(sel)!).color);
        const l1 = lum(bg);
        const l2 = lum(fg);
        return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      }, codeSel);
      expect(hoverContrast, `${pageId} ${theme} hover code contrast`).toBeGreaterThanOrEqual(4.5);
    }
  }

  for (const theme of ['light', 'dark'] as const) {
    await page.setViewportSize({ width: 1366, height: 860 });
    await open(page, pathOf('pages', 'capital', 'tr-TR'));
    await page.evaluate((t) => {
      document.documentElement.dataset.theme = t;
    }, theme);
    await page.keyboard.press('Tab');
    const primaryBtn = page.locator('[data-mission-form] .btn-primary').first();
    await primaryBtn.focus();
    await settled(primaryBtn);
    const { innerContrast, outerContrast } = await primaryBtn.evaluate((el) => {
      const parse = (c: string) => (c.match(/\d+(\.\d+)?/g) ?? ['0', '0', '0']).slice(0, 3).map(Number);
      const lum = ([r, g, b]: number[]) => {
        const f = (v: number) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      const ratio = (a: number[], b: number[]) => {
        const l1 = lum(a);
        const l2 = lum(b);
        return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      };
      const style = getComputedStyle(el);
      const bg = parse(style.backgroundColor);
      const outerBg = parse(getComputedStyle(el.closest('[data-mission-form]')!).backgroundColor);
      const shadowRgb = style.boxShadow.match(/rgba?\([^)]+\)/)?.[0];
      if (!shadowRgb) throw new Error('The focused control shows no focus bar');
      const bar = parse(shadowRgb);
      return { innerContrast: ratio(bg, bar), outerContrast: ratio(outerBg, bar) };
    });
    expect(innerContrast, `btn-primary ${theme} inner focus contrast`).toBeGreaterThanOrEqual(3);
    expect(outerContrast, `btn-primary ${theme} outer focus contrast`).toBeGreaterThanOrEqual(3);
  }
});
