// Accessibility settings. Plain JavaScript: the page loads this file as it is, with the first press on the tab at
// the edge (src/components/AccessTab.astro). Part one holds the rules and touches no page, so Node can test it
// (tests/access.test.mjs). What the settings look like is CSS (src/styles/access.css), so a stored choice is
// there before the first paint, and the device's wishes work without JavaScript.

/** Every setting with its values. */
export const SETTINGS = {
  text: ['100', '125', '150', '200'],
  spacing: ['normal', 'wide', 'widest'],
  width: ['normal', 'narrow'],
  contrast: ['normal', 'high'],
  colors: ['normal', 'light', 'cream', 'dark', 'yellow'],
  motion: ['normal', 'still'],
  links: ['normal', 'underlined'],
  targets: ['normal', 'large'],
  focus: ['bar', 'filled'],
  surfaces: ['normal', 'solid'],
};

/** What the site does when nobody asks for anything else. */
export const SITE = { text: '100', spacing: 'normal', width: 'normal', contrast: 'normal', colors: 'normal', motion: 'normal', links: 'normal', targets: 'normal', focus: 'bar', surfaces: 'normal' };

/** What each ready-made choice adds. A level only adds: it never names a site default, so it cannot switch off what the device asks for. */
export const LEVELS = {
  auto: {},
  aa: { links: 'underlined' },
  aaa: { spacing: 'wide', width: 'narrow', contrast: 'high', motion: 'still', links: 'underlined', targets: 'large', focus: 'filled', surfaces: 'solid' },
};

export const KEY = 'atonota-access';

const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

/** The settings the device asks for. The same conditions stand as media queries in src/styles/access.css. */
export const fromDevice = (signal) => ({
  ...(signal.forcedColors ? { contrast: 'forced', colors: 'forced', focus: 'forced' } : signal.moreContrast ? { contrast: 'high' } : {}),
  ...(signal.lessMotion ? { motion: 'still' } : {}),
  ...(signal.lessTransparency ? { surfaces: 'solid' } : {}),
  ...(signal.coarse ? { targets: 'large' } : {}),
  ...(signal.noHover ? { links: 'underlined' } : {}),
});

/** A choice from storage or from the form: only known levels, settings and values stay. */
export function clean(raw) {
  const given = raw && typeof raw === 'object' && raw.own && typeof raw.own === 'object' ? raw.own : {};
  return {
    level: typeof raw?.level === 'string' && own(LEVELS, raw.level) ? raw.level : 'auto',
    own: Object.fromEntries(Object.keys(SETTINGS).filter((key) => own(given, key) && SETTINGS[key].includes(given[key])).map((key) => [key, given[key]])),
  };
}

/**
 * Who decides: the visitor's own choice, then the chosen level, then the device, then the site.
 * Two wishes of the device are kept in every case: less motion, and the colours the system forces on the page. Those
 * colours also draw the keyboard mark.
 */
export function resolve(choice, device) {
  const { level, own: mine } = clean(choice);
  return Object.fromEntries(Object.keys(SETTINGS).map((key) => {
    if ((key === 'motion' && device.motion) || device[key] === 'forced') return [key, { value: device[key], from: 'device', locked: true }];
    for (const [from, set] of [['own', mine], ['level', LEVELS[level]], ['device', device], ['site', SITE]]) {
      if (own(set, key)) return [key, { value: set[key], from }];
    }
  }));
}

/** The words the page carries in html[data-access]. The device's part is missing on purpose: media queries hold it. */
export function tokens(choice) {
  const { level, own: mine } = clean(choice);
  const set = { ...LEVELS[level], ...mine };
  return Object.keys(SETTINGS).filter((key) => own(set, key)).map((key) => `${key}-${set[key]}`).join(' ');
}

/** What is stored: null when nothing is chosen. "on" is ready for the head script, which has no room for rules. */
export function record(choice) {
  const { level, own: mine } = clean(choice);
  return level === 'auto' && !Object.keys(mine).length ? null : JSON.stringify({ v: 1, level, own: mine, on: tokens({ level, own: mine }) });
}

// ---------------------------------------------------------------------------------------------------------------
// Part two: the panel at the edge and the window with every single setting. Nothing below runs before press().
// <html> carries the words the styles read, and data-still while motion is off. The pause button of the moving graphics
// (src/components/ParticleField.astro) turns data-still as well, so it counts here as the visitor's own choice of motion.
// The head script in Base.astro puts both on the page at the next visit, and when another tab changes the choice.

/** The pause button's own record. It is taken over into the choice with the next change made here. */
const PAUSED = 'atonota-still';

const QUERIES = {
  moreContrast: '(prefers-contrast: more)',
  forcedColors: '(forced-colors: active)',
  lessMotion: '(prefers-reduced-motion: reduce)',
  lessTransparency: '(prefers-reduced-transparency: reduce)',
  coarse: '(any-pointer: coarse)',
  noHover: '(hover: none)',
};
const signals = () => Object.fromEntries(Object.entries(QUERIES).map(([key, query]) => [key, matchMedia(query).matches]));

/** @type {{ level: string, own: Record<string, string> }} */
let choice = { level: 'auto', own: {} };
/** False when the browser refuses to store: then window.access holds the choice, and the head script (Base.astro) hands it on. */
let storing = true;
let words;
let panel;
let dialog = null;
let opener = null;
let ready = null;

/** What is chosen now: the stored record, with the pause button's state on top. */
function read() {
  let stored = null;
  try {
    stored = localStorage.getItem(KEY);
    storing = !window.access;
  } catch {
    storing = false;
  }
  let raw = null;
  try {
    raw = JSON.parse(stored ?? window.access ?? null);
  } catch {
    // A broken record counts as no choice.
  }
  choice = clean(raw);
  const still = document.documentElement.hasAttribute('data-still');
  if (still !== tokens(choice).includes('motion-still')) choice.own.motion = still ? 'still' : 'normal';
}

/**
 * For browsers that store nothing: a link inside the site puts the choice into the name of the tab, and the head script of
 * the next page takes it out at once. Every other way out leaves the name empty, so no other site can read it.
 */
export function carry() {
  document.addEventListener('click', hand, true);
}

function hand(event) {
  const link = event.target.closest('a');
  if (!window.access || !link) return;
  // Only a page of this site takes the name out again: not a download, a PDF or another file.
  const page = link.origin === location.origin && link.pathname !== location.pathname && !link.hasAttribute('download') && !/\.(?!html$)\w+$/.test(link.pathname);
  if (page && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
    // The pause button of the moving graphics may have been pressed since.
    read();
    window.name = record(choice) ?? '';
  } else {
    window.name = '';
  }
}

/** Puts a choice on the page at once and keeps it in this browser. */
function write(next) {
  const root = document.documentElement;
  choice = clean(next);
  const on = tokens(choice);
  root.setAttribute('data-access', on);
  root.toggleAttribute('data-still', on.includes('motion-still'));
  const value = record(choice);
  try {
    if (value === null) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, value);
    localStorage.removeItem(PAUSED);
    storing = true;
    delete window.access;
  } catch {
    storing = false;
    window.access = value ?? undefined;
    carry();
    try {
      // A full storage still gives room back: an older choice must not win over this one.
      localStorage.removeItem(KEY);
    } catch {
      // Storage is blocked altogether.
    }
  }
  // Larger or wider letters may no longer fit into the one header row (Base.astro).
  window.checkHeader?.();
  render();
  // The text around the pressed option may have grown: it stays in view.
  const at = document.activeElement;
  if (at && (dialog ?? panel).contains(at)) (at.closest('label') ?? at).scrollIntoView({ block: 'nearest' });
}

/** A small element builder: el('p', { class: 'x' }, 'text', child). */
function el(name, attributes = {}, ...children) {
  const node = document.createElement(name);
  for (const [key, value] of Object.entries(attributes)) {
    if (typeof value === 'function') node.addEventListener(key, value);
    else if (value !== false) node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children);
  return node;
}

const say = (text, values) => text.replace(/\{(\w+)\}/g, (all, key) => values[key] ?? all);

/** One radio button with its name and a second line. The second line is read as the description. */
function option(group, value, name, text, onchange) {
  const id = `${group}-${value || 'follow'}`;
  return el('label', { class: 'choice' },
    el('input', { type: 'radio', name: group, value, 'aria-labelledby': `${id}-name`, 'aria-describedby': text === undefined ? false : `${id}-text`, change: onchange }),
    el('span', {}, el('span', { class: 'access-name', id: `${id}-name` }, name), ...(text === undefined ? [] : [el('span', { class: 'hint', id: `${id}-text` }, text)])));
}

function closeButton(onclick) {
  const button = el('button', { class: 'icon-btn', type: 'button', 'aria-label': words.close, click: onclick });
  button.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.3 4.9 12 10.6l5.7-5.7 1.4 1.4-5.7 5.7 5.7 5.7-1.4 1.4-5.7-5.7-5.7 5.7-1.4-1.4 5.7-5.7-5.7-5.7z" fill="currentColor"/></svg>';
  return button;
}

function buildPanel() {
  const level = (key) => option('access-level', key, words[key], words[`${key}Text`], () => write({ level: key, own: choice.own }));
  panel = el('div', { class: 'access-panel', id: 'access-panel', role: 'dialog', 'aria-labelledby': 'access-title', inert: true, keydown: panelKeys, focusout: leave },
    el('div', { class: 'access-head' }, el('h2', { id: 'access-title' }, words.title), closeButton(() => close(true))),
    el('div', { class: 'access-body' },
      el('fieldset', {}, el('legend', {}, words.level), ...Object.keys(LEVELS).map(level)),
      el('div', { class: 'access-now', role: 'status' }),
      el('div', { class: 'access-actions' },
        el('button', { class: 'btn btn-secondary', type: 'button', 'data-access-details': true, 'aria-haspopup': 'dialog', click: openDialog }, words.details),
        el('button', { class: 'btn btn-secondary', type: 'button', 'data-access-reset': true, click: () => write(null) }, words.reset)),
      el('p', { class: 'hint' }, words.wcag),
      el('p', { class: 'hint access-kept' }, words.intro)));
  // Right after the tab, so Tab goes on from the tab into the panel.
  document.querySelector('.access-tab').append(panel);
}

function buildDialog() {
  const group = (key) => {
    const { name, text, values } = words.settings[key];
    const pick = (event) => {
      const own = { ...choice.own };
      if (event.target.value) own[key] = event.target.value;
      else delete own[key];
      write({ level: choice.level, own });
    };
    const id = `access-${key}`;
    return el('fieldset', { 'data-access-setting': key, 'aria-describedby': `${id}-about ${id}-lock` },
      el('legend', {}, name),
      el('p', { class: 'hint', id: `${id}-about` }, text),
      el('p', { class: 'access-lock', id: `${id}-lock`, hidden: true }, (key === 'motion' ? words.lockedMotion : key === 'contrast' || key === 'colors' || key === 'focus' ? words.lockedContrast : '')),
      el('div', { class: 'access-options' }, option(id, '', words.follow, '', pick), ...SETTINGS[key].map((value) => option(id, value, values[value], undefined, pick))));
  };
  return el('dialog', { class: 'access-dialog', 'aria-labelledby': 'access-details-title', 'aria-describedby': 'access-details-text' },
    el('div', { class: 'access-head' }, el('h2', { id: 'access-details-title' }, words.details), closeButton(() => dialog.close())),
    el('div', { class: 'access-body' },
      el('p', { id: 'access-details-text' }, words.detailsText),
      el('div', { class: 'access-sets' }, ...Object.keys(SETTINGS).map(group)),
      el('div', { class: 'access-actions' },
        el('button', { class: 'btn btn-primary', type: 'button', click: () => dialog.close() }, words.done),
        el('button', { class: 'btn btn-secondary', type: 'button', 'data-access-reset': true, click: () => write(null) }, words.reset))));
}

/** Shows the choice and who decided each setting. */
function render() {
  const device = fromDevice(signals());
  const now = resolve(choice, device);
  const label = (key, value) => words.settings[key].values[value];
  panel.querySelector(`input[value="${choice.level}"]`).checked = true;
  const lines = [['device', words.nowDevice], ['level', words.nowLevel], ['own', words.nowOwn]].flatMap(([from, text]) => {
    const list = Object.entries(now).filter(([, state]) => state.from === from).map(([key, { value }]) => say(words.item, { name: words.settings[key].name, value: label(key, value) }));
    return list.length ? [say(text, { list: list.join(', ') })] : [];
  });
  const texts = lines.length ? lines : [words.nowPlain];
  const box = panel.querySelector('.access-now');
  // Unchanged text stays as it is, so a screen reader hears only real news.
  if (box.textContent !== words.now + texts.join('')) box.replaceChildren(el('h3', {}, words.now), ...texts.map((text) => el('p', {}, text)));
  panel.querySelector('.access-kept').textContent = storing ? words.intro : words.introVisit;
  if (!dialog) return;
  for (const set of dialog.querySelectorAll('[data-access-setting]')) {
    const key = set.dataset.accessSetting;
    const { [key]: mine, ...others } = choice.own;
    const follow = resolve({ level: choice.level, own: others }, device)[key];
    const locked = !!now[key].locked;
    set.disabled = locked;
    set.querySelector('.access-lock').hidden = !locked;
    set.querySelector('input[value=""] + span .hint').textContent = say(words.followNow, { value: label(key, follow.value) });
    set.querySelector(`input[value="${locked ? '' : mine ?? ''}"]`).checked = true;
  }
}

function close(back) {
  if (!opener) return;
  const button = opener;
  opener = null;
  panel.removeAttribute('data-open');
  panel.inert = true;
  button.setAttribute('aria-expanded', 'false');
  // By keyboard the button comes back into view; with a pointer the page stays where it is being read.
  if (back) button.focus({ preventScroll: !document.documentElement.hasAttribute('data-kbd') });
}

/** The focus went on to the page, or to the other buttons: the panel does not stay open over them. */
function leave(event) {
  const to = event.relatedTarget;
  if (to && to !== opener && !dialog && !panel.contains(to)) close(false);
}

function panelKeys(event) {
  if (event.key !== 'Tab') return;
  const buttons = panel.querySelectorAll('button');
  if (event.shiftKey && event.target === buttons[0]) {
    event.preventDefault();
    close(true);
  } else if (!event.shiftKey && event.target === buttons[buttons.length - 1]) {
    // The browser takes the step itself, from the button that opened the panel to whatever follows it.
    close(true);
  }
}

function openDialog() {
  if (dialog) return;
  const own = buildDialog();
  dialog = own;
  // A press beside the window lands on the dialog element itself, outside its box.
  own.addEventListener('click', (event) => {
    const box = own.getBoundingClientRect();
    if (event.target === own && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) own.close();
  });
  own.addEventListener('close', async () => {
    dialog = null;
    panel.querySelector('[data-access-details]').focus();
    await Promise.allSettled(own.getAnimations().map((animation) => animation.finished));
    own.remove();
  });
  document.body.append(own);
  render();
  own.showModal();
  own.querySelector('input:checked:enabled').focus();
}

async function load() {
  const { styles, texts } = document.querySelector('.access-tab').dataset;
  const sheet = new Promise((done, fail) => {
    const link = el('link', { rel: 'stylesheet', href: styles, load: done, error: () => { link.remove(); fail(new Error(styles)); } });
    document.head.append(link);
  });
  const answer = fetch(`${texts}${document.documentElement.lang}.json`).then((got) => {
    if (!got.ok) throw new Error(`${got.status} ${got.url}`);
    return got.json();
  });
  [words] = await Promise.all([answer, sheet]);
  read();
  buildPanel();
  render();
  for (const query of Object.values(QUERIES)) matchMedia(query).addEventListener('change', render);
  // The pause button and, through the head script, another tab.
  new MutationObserver(() => { read(); render(); }).observe(document.documentElement, { attributeFilter: ['data-access', 'data-still'] });
  // Escape closes one layer only: the page's own Escape (menus, cookie settings) must not act on the same press. It is
  // caught on the document, because Safari leaves the focus on the page after a press on a radio button.
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !opener) return;
    event.stopPropagation();
    if (!dialog) close(true);
  }, true);
  // A press outside: also on a menu button, so the panel and a menu are never open together.
  document.addEventListener('click', (event) => {
    if (!dialog && !panel.contains(event.target) && !event.target.closest?.('[data-access-open]')) close(false);
  });
}

/** A press on one of the page's [data-access-open] buttons: opens the panel, or closes it. */
export async function press(button) {
  await (ready ??= load());
  if (opener === button) return close(true);
  close(false);
  opener = button;
  button.setAttribute('aria-expanded', 'true');
  button.setAttribute('aria-controls', 'access-panel');
  panel.inert = false;
  panel.setAttribute('data-open', '');
  panel.querySelector('input:checked').focus({ preventScroll: true });
}
