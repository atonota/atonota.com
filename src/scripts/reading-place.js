// Plain JavaScript: one of the sites with this file loads it as it is, after the first key or press.
// After a cookie decision and after the skip link the focus rests on the main content. The browser counts
// from there: a visitor who has scrolled on would be thrown back to the start of the page by the next Tab.
// While the start of the main content is out of view, the key press first moves the focus, unseen, to the
// element right before the first stop on the screen. The browser then takes the step itself, so the order
// and Safari's difference between Tab and Option+Tab stay its own.
// A press on plain text gives the focus to the main content too. While the pressed point is on the screen, the
// reading goes on from it: Tab to the first stop after it, Shift+Tab to the last one before it.
const STOPS = 'a[href], button, input, select, textarea, summary, iframe, audio, video, [contenteditable], [tabindex]';

// A line of text is a little higher than its letters.
const SLACK = 4;

// Also false for the content of a closed <details>. Safari before 17.4 does not have checkVisibility and has no
// boxes there. A stop that is disabled or invisible in another way does no harm: the browser steps over it.
/** @param {HTMLElement} el */
const reachable = (el) =>
  el.tabIndex >= 0 && !el.closest('[inert]') && (el.checkVisibility?.({ visibilityProperty: true }) ?? el.getClientRects().length > 0);

// A list that sticks beside the text and comes before it in the source is always on the screen. The reading goes on
// in the text; Shift+Tab leads back to the list. A column that comes after the text keeps its turn.
/** @param {Element | null} el @param {Element} main @returns {boolean} */
const sticks = (el, main) =>
  !!el && el !== main && ((!!el.nextElementSibling && getComputedStyle(el).position === 'sticky') || sticks(el.parentElement, main));

/** @param {MouseEvent | null} [first] the press that came before this file was there */
export function setupReadingPlace(first) {
  keepFocusInView();
  const main = document.getElementById('main');
  if (!main) return;
  /** @type {Element | null} */
  let pressed = null;
  let pressedAt = 0;
  // Text only: the nearest thing around it that takes the focus is the main content itself.
  /** @param {MouseEvent | null} [event] */
  const press = (event) => {
    const target = event?.target;
    pressedAt = event?.pageY ?? 0;
    pressed = target instanceof Element && target.closest(STOPS) === main ? target : null;
  };
  if (document.activeElement === main) press(first);
  document.addEventListener('mousedown', press, true);
  // The focus went elsewhere: when it comes back, it does not come from that press.
  document.addEventListener('focusin', (event) => {
    if (event.target !== main) pressed = null;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || event.ctrlKey || event.metaKey || document.activeElement !== main) return;
    // Below the header while it sticks, otherwise the top edge of the screen.
    const line = Math.max(0, document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0);
    const from = document.createRange();
    from.setStart(main, 0);
    from.collapse(true);
    let exact = false;
    if (pressed) {
      // The press leaves its point as the start of the selection. A picture or an empty spot has none: there the
      // element counts.
      const { anchorNode, anchorOffset } = getSelection() ?? {};
      exact = pressed.contains(anchorNode ?? null);
      if (exact) from.setStart(anchorNode, anchorOffset);
      else from.setStart(pressed, 0);
      from.collapse(true);
      // A press left of a line that begins with a link leaves its point in that link, before the first letter. The link
      // is still to be read: the reading goes on from the place before it. A press below that line is past the link.
      /** @type {Range | Element} */
      let spot = from;
      const around = exact && anchorNode.parentElement?.closest(STOPS);
      if (around && around !== main) {
        const read = document.createRange();
        read.setStart(around, 0);
        read.setEnd(anchorNode, anchorOffset);
        const end = around.getBoundingClientRect().bottom + scrollY + SLACK;
        if (!read.toString().trim() && pressedAt <= end) spot = around;
      }
      const { top, bottom } = spot === from ? from.getClientRects()[0] ?? pressed.getBoundingClientRect() : spot.getBoundingClientRect();
      if (spot !== from) from.setStartBefore(spot);
      from.collapse(true);
      if (bottom <= line || top >= innerHeight) {
        pressed = null;
        exact = false;
        from.setStart(main, 0);
        from.collapse(true);
      }
    }
    if (!pressed && main.getBoundingClientRect().top >= line - 1) return;
    // The first stop that shows half of itself or fills half of the screen. At the end of the page it can be in the footer.
    // Shift+Tab from a pressed point needs the very next stop, seen or not: the step back from it passes that point.
    const stop = Array.from(document.querySelectorAll(STOPS)).find((el) => {
      const { height, bottom } = el.getBoundingClientRect();
      return from.comparePoint(el, 0) > 0 && reachable(el)
        && ((exact && event.shiftKey) || bottom - line >= Math.min(height, innerHeight - line) / 2) && (sticks(pressed, main) || !sticks(el, main));
    });
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
    if (stop) walk.currentNode = stop;
    else while (walk.lastChild());
    while (walk.previousNode() && walk.currentNode !== main) {
      const el = walk.currentNode;
      // From a focused <details> Safari steps over its <summary>, so the search goes on before it.
      if (!(el instanceof HTMLElement) || el.matches('details')) continue;
      // An element with a tabindex of its own, or a control, keeps it. The others get one until they lose the focus.
      const own = el.hasAttribute('tabindex') || el.tabIndex >= 0;
      if (!own) el.tabIndex = -1;
      el.focus({ preventScroll: true });
      if (document.activeElement === el) {
        if (!own) el.addEventListener('blur', () => el.removeAttribute('tabindex'), { once: true });
        // The element before is a stop itself: Shift+Tab has to end there, so it starts one stop later.
        else if (event.shiftKey && el.tabIndex >= 0) stop?.focus({ preventScroll: true });
        return;
      }
      if (!own) el.removeAttribute('tabindex');
    }
  });
}

// A control reached by keyboard stands on the screen as a whole (WCAG 2.2, 2.4.12). Browsers scroll a large text field only
// as far as its caret, and a banner can lie over the last line; the page moves on by what is still covered.
const FIXED = '.consent, .site-header, .access-tab, .access-panel, dialog';

/** How far to scroll so that a box from top to bottom lies between two lines. A box that does not fit begins at the first. */
export const distance = (top, bottom, from, to) => {
  if (top >= from && bottom <= to) return 0;
  if (top < from || bottom - top > to - from) return top - from;
  return bottom - to;
};

function keepFocusInView() {
  document.addEventListener('focusin', (event) => {
    const el = event.target;
    if (!(el instanceof Element) || el.id === 'main' || el.closest(FIXED) || !document.documentElement.hasAttribute('data-kbd')) return;
    requestAnimationFrame(() => {
      if (document.activeElement !== el) return;
      const header = document.querySelector('.site-header');
      const sticks = header && getComputedStyle(header).position === 'sticky';
      const from = Math.max(0, sticks ? header.getBoundingClientRect().bottom : 0);
      const banner = document.documentElement.hasAttribute('data-consent-shown') ? document.querySelector('.consent') : null;
      const to = banner && getComputedStyle(banner).position === 'fixed' ? banner.getBoundingClientRect().top : innerHeight;
      const { top, bottom } = el.getBoundingClientRect();
      // A region taller than the room for it is read by scrolling; moving it would lose the reader's place.
      if (bottom - top > to - from && !el.matches('textarea, input, a, button, summary')) return;
      const by = distance(top, bottom, from, to);
      if (by) scrollBy({ top: by, behavior: 'instant' });
    });
  });
}
