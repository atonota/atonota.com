import { expect, type BrowserContext, type Page } from '@playwright/test';

export { ALL_PAGES as PAGES, SAMPLE_PAGES, ROUTES, RECORDS, rel, localeOfPath, pathOf, HIDDEN, published, pagesWithSection, FORM_SHOWN, live } from './site';

/** The stored consent choice that ordinary tests start with, so the banner does not cover pages. */
export const CONSENT_KEY = 'atonota-consent';
export const CONSENT_PRESET = { v: 2, analytics: false, marketing: false, date: '2026-12-01' };

/** The stored answer of a visitor who closed the language window; tests/language.spec.ts tests the window. */
export const LANGUAGE_KEY = 'site-language';
export const LANGUAGE_PRESET = 'closed';

/** Measurement hosts. Tests never reach them: gtm.js gets an empty stub, everything else is aborted. */
export const TRACKER_HOSTS = [/(^|\.)googletagmanager\.com$/, /(^|\.)google-analytics\.com$/, /^mc\.yandex\.(ru|com)$/, /(^|\.)clarity\.ms$/, /^c\.bing\.com$/];
const isTracker = (url: URL) => TRACKER_HOSTS.some((re) => re.test(url.hostname));

/** Keeps a context hermetic: answers gtm.js with an empty script and aborts other measurement calls. */
export async function blockTrackers(context: BrowserContext) {
  await context.route(isTracker, (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === 'www.googletagmanager.com' && url.pathname === '/gtm.js') {
      return route.fulfill({ status: 200, contentType: 'application/javascript', body: '/* stub */' });
    }
    return route.abort();
  });
}

/** Acceptance widths in the order the owner's rules require. */
export const VIEWPORTS = [
  { name: '320', width: 320, height: 568 },
  { name: '360', width: 360, height: 640 },
  { name: '375', width: 375, height: 667 },
  { name: '390', width: 390, height: 844 },
  { name: 'landscape', width: 812, height: 375 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1366, height: 900 },
] as const;

export const label = (path: string) => `/${path}`;

/** Pages that answer with a status other than 200 on purpose. */
const EXPECTED_STATUS: Record<string, number> = {};

/** Waits for load and fonts so measurements use the final text metrics. */
export async function ready(page: Page) {
  await page.waitForLoadState('load');
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}

// Pages that already carry the stored answers (the init script runs on every later navigation).
const consentPreset = new WeakSet<Page>();
const languagePreset = new WeakSet<Page>();

/** The visitor has already closed the language window. A later choice on the page is kept. */
export async function answerLanguage(page: Page) {
  if (languagePreset.has(page)) return;
  languagePreset.add(page);
  await page.addInitScript(
    ([key, value]) => {
      try {
        if (localStorage.getItem(key) === null) localStorage.setItem(key, value);
      } catch {
        // Storage may be blocked on purpose in a test; the page must work anyway.
      }
    },
    [LANGUAGE_KEY, LANGUAGE_PRESET] as const,
  );
}

/** Opens a page as a returning visitor who has already rejected optional cookies. */
export async function open(page: Page, path: string) {
  if (!consentPreset.has(page)) {
    consentPreset.add(page);
    await page.addInitScript(
      ([key, value]) => {
        try {
          localStorage.setItem(key, value);
        } catch {
          // Storage may be blocked on purpose in a test; the page must work anyway.
        }
      },
      [CONSENT_KEY, JSON.stringify(CONSENT_PRESET)] as const,
    );
  }
  await answerLanguage(page);
  await visit(page, path);
}

/** Opens a page as a visitor who has not answered the cookie question yet, so the consent banner shows. */
export async function openFresh(page: Page, path: string) {
  await answerLanguage(page);
  await visit(page, path);
}

async function visit(page: Page, path: string) {
  const response = await page.goto(path);
  // WebKit may answer a repeated visit from its cache with 304 Not Modified.
  const status = response?.status() === 304 ? 200 : response?.status();
  expect(status, `HTTP status for ${label(path)}`).toBe(EXPECTED_STATUS[path] ?? 200);
  await ready(page);
}

/** Horizontal overflow of the whole page, in CSS px (0 means none). */
export async function pageOverflow(page: Page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return Math.max(doc.scrollWidth, document.body.scrollWidth) - doc.clientWidth;
  });
}

/** Visible text rendered below the minimum size, including SVG text scaled down with its drawing. */
export async function smallText(page: Page, min = 14) {
  return page.evaluate((minimum) => {
    const out: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set<Element>();
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent || !node.textContent.trim()) continue;
      const el = node.parentElement;
      if (!el || seen.has(el)) continue;
      seen.add(el);
      if (el.closest('script, style, noscript, template, title, desc, .sr-only')) continue;
      const style = getComputedStyle(el);
      if (style.visibility === 'hidden' || style.display === 'none') continue;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 1 || rect.height <= 1) continue;
      let size = parseFloat(style.fontSize);
      const svg = el.closest('svg');
      if (svg && svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width) {
        size *= svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
      }
      if (size < minimum - 0.01) {
        out.push(`${el.tagName.toLowerCase()} ${size.toFixed(1)}px "${node.textContent.trim().slice(0, 30)}"`);
      }
    }
    return out;
  }, min);
}

/**
 * Standalone controls: every link, button and summary except inline links inside running text.
 * An inline link is a link without a class whose parent is a paragraph, list item or table cell
 * that also holds other text. Those are exempt from the target size rule.
 */
export async function standaloneControls(page: Page) {
  return page.evaluate(() => {
    const isInline = (el: Element) => {
      if (el.tagName !== 'A' || el.getAttribute('class')) return false;
      const parent = el.parentElement;
      if (!parent || !parent.matches('p, li, td, th, dd, figcaption')) return false;
      const own = (parent.textContent || '').trim().length;
      const link = (el.textContent || '').trim().length;
      return own > link;
    };
    return Array.from(document.querySelectorAll<HTMLElement>('a[href], button, summary, [role="button"], [role="combobox"], label.chip-option, .segments > label'))
      .filter((el) => !isInline(el))
      .filter((el) => !el.classList.contains('skip-link'))
      .filter((el) => {
        const style = getComputedStyle(el);
        if (style.visibility === 'hidden' || style.display === 'none') return false;
        if (el.closest('[hidden]')) return false;
        // Chromium still gives boxes to the contents of a closed details element.
        if (!el.checkVisibility()) return false;
        return el.getClientRects().length > 0;
      })
      .map((el) => {
        const r = el.getBoundingClientRect();
        const name = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
        return { name: `${el.tagName.toLowerCase()} "${name}"`, x: r.x, y: r.y, w: r.width, h: r.height };
      });
  });
}

/** Pairs of standalone controls whose boxes overlap (tolerance 1 CSS px). */
export async function overlappingControls(page: Page) {
  const rows = await standaloneControls(page);
  const hits: string[] = [];
  for (let i = 0; i < rows.length; i += 1) {
    for (let j = i + 1; j < rows.length; j += 1) {
      const a = rows[i];
      const b = rows[j];
      const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ix > 1 && iy > 1) hits.push(`${a.name} / ${b.name}`);
    }
  }
  return hits;
}

/**
 * Checks the focused element's indicator. Allowed: one straight inset bar on the bottom edge
 * (box-shadow with x 0, negative y, no blur, no spread) or a thick underline on a link.
 * Not allowed: any outline or any other visible shadow while focused. Returns '' when fine.
 */
export async function focusIndicatorProblem(page: Page) {
  return page.evaluate(() => {
    let el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body) return 'nothing focused';
    // Radio buttons, check boxes, filter chips and switches show the bar under their whole label.
    // A combobox ([role="combobox"]) is an ordinary control and is checked as it is.
    const LABELS = '.choice, .chip-option, .switch, .segments > label';
    if (el.matches('input[type="radio"], input[type="checkbox"]') && el.closest(LABELS)) {
      const own = getComputedStyle(el);
      if (own.outlineStyle !== 'none' && parseFloat(own.outlineWidth) > 0) return `input: outline ${own.outline}`;
      el = el.closest(LABELS) as HTMLElement;
    }
    // The main content is taller than the screen: its bar is drawn above it, at the top of the visible part.
    if (el.localName === 'main') {
      const own = getComputedStyle(el);
      if (own.outlineStyle !== 'none' && parseFloat(own.outlineWidth) > 0) return `main: outline ${own.outline}`;
      if (own.boxShadow !== 'none') return `main: second mark ${own.boxShadow}`;
      const bar = getComputedStyle(el, '::before');
      return bar.content !== 'none' && bar.position === 'sticky' && parseFloat(bar.height) >= 3 && !/, 0\)|transparent/.test(bar.backgroundColor) ? '' : 'main: no visible focus indicator';
    }
    const style = getComputedStyle(el);
    const name = `${el.tagName.toLowerCase()}${el.className ? `.${String(el.className).split(' ')[0]}` : ''} "${(el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 24)}"`;
    if (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0) return `${name}: outline ${style.outline}`;
    const parts: string[] = [];
    let depth = 0;
    let current = '';
    for (const ch of style.boxShadow === 'none' ? '' : style.boxShadow) {
      if (ch === '(') depth += 1;
      if (ch === ')') depth -= 1;
      if (ch === ',' && depth === 0) {
        parts.push(current.trim());
        current = '';
      } else current += ch;
    }
    if (current.trim()) parts.push(current.trim());
    let bar = false;
    for (const part of parts) {
      const colour = part.match(/rgba?\([^)]*\)|transparent/)?.[0] ?? '';
      const alpha = colour.startsWith('rgba') ? parseFloat(colour.split(',')[3]) : colour === 'transparent' ? 0 : 1;
      if (alpha === 0) continue;
      const nums = part.replace(/rgba?\([^)]*\)/, '').match(/-?\d+(\.\d+)?px/g)?.map(parseFloat) ?? [];
      const [x = 0, y = 0, blur = 0, spread = 0] = nums;
      const inset = /\binset\b/.test(part);
      if (inset && x === 0 && y !== 0 && blur === 0 && spread === 0) {
        bar = true;
        continue;
      }
      // The resting elevation shadow (no spread, not inset) is allowed; anything else reads as a frame.
      if (spread !== 0 || inset) return `${name}: enclosing shadow ${part}`;
    }
    const underline = style.textDecorationLine.includes('underline') && parseFloat(style.textDecorationThickness) >= 3;
    if (!bar && !underline) return `${name}: no visible focus indicator`;
    return '';
  });
}

/** True when the focused element shows a focus bar or a thick focus underline. */
export async function focusShown(page: Page) {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body) return false;
    const style = getComputedStyle(el);
    const bar = /inset/.test(style.boxShadow) && style.boxShadow !== 'none';
    const underline = style.textDecorationLine.includes('underline') && parseFloat(style.textDecorationThickness) >= 3;
    return bar || underline;
  });
}

/**
 * Keys that move focus through every focusable element. WebKit (like Safari by default)
 * skips links on a plain Tab; Option+Tab reaches them, and it still reports key "Tab".
 */
export function tabKeys(browserName: string) {
  return browserName === 'webkit' ? { next: 'Alt+Tab', prev: 'Alt+Shift+Tab' } : { next: 'Tab', prev: 'Shift+Tab' };
}
