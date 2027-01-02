// Behaviour of the visitor's site map. Choices live in the address (task, type, role); the search text
// does not, because people may type personal details. Nothing is stored and nothing is sent.
import { makeEntry, search, suggest } from './search.mjs';

const $ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector)!;
const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => [...root.querySelectorAll<T>(selector)];

const root = $('[data-site-map="pages"]');
const query = $<HTMLInputElement>('#site-query');
const [area, tree, results, empty, status] = ['area', 'tree', 'results', 'empty', 'status'].map((n) => $(`[data-${n}]`, root));
const details = $$<HTMLDetailsElement>('details', tree);
const text = root.dataset as Record<string, string>;
const pages = (n: number) => (n === 1 ? text.one : text.other).replace('{count}', String(n));

const element = (tag: string, className: string, content = '') => Object.assign(document.createElement(tag), { className, textContent: content });
const link = (page: { title: string; href: string; label?: string | null }, className = 'map-link') => {
  const a = Object.assign(element('a', className, page.title), { href: page.href }) as HTMLAnchorElement;
  if (page.label) a.setAttribute('aria-label', page.label);
  return a;
};

const entries = $$('[data-page]', tree).map((node) => {
  const a = $<HTMLAnchorElement>('.row a', node);
  const place = [$('.part-head h3', node.closest('.part')!), node.closest('.group')?.querySelector('h4')].map((h) => h?.textContent ?? '').filter(Boolean);
  return makeEntry({
    node, places: place, place: place.join(' '), key: node.dataset.page!, title: a.textContent!, label: a.getAttribute('aria-label'), href: a.getAttribute('href')!, terms: node.dataset.terms!,
    summary: $('.info-text', node).textContent!, kind: node.dataset.kind!, roles: node.dataset.roles!.split(' '),
  });
}) as any[];
const byKey = new Map(entries.map((e) => [e.key, e]));

/* ---------- Choices and the address ---------- */

const NAMES = ['task', 'type', 'role'] as const;
const radios = (name: string) => $$<HTMLInputElement>(`input[name="${name}"]`);
const chosen = (name: string) => radios(name).find((r) => r.checked)?.value ?? '';

function readAddress(first = false) {
  const params = new URLSearchParams(location.search);
  for (const name of NAMES) {
    // A visitor may choose before this script has loaded: that choice stays.
    if (first && !params.has(name)) continue;
    const options = radios(name);
    (options.find((r) => r.value === params.get(name)) ?? options[0]).checked = true;
  }
}

let last = { name: '', at: 0 };
let arrow = false;
addEventListener('keydown', (event) => { arrow = event.key.startsWith('Arrow'); }, true);
addEventListener('pointerdown', () => { arrow = false; }, true);

/** Each choice is one step for the back button. Arrow keys pass through options, so their quick changes in one group share a step. */
function writeAddress(name = '') {
  // Tidying the address while the page opens is not a step either.
  const quick = name === 'open' || (arrow && !!name && name === last.name && performance.now() - last.at < 1000);
  last = { name, at: performance.now() };
  const url = new URL(location.href);
  for (const key of NAMES) {
    const value = chosen(key);
    // The first path is the starting state, so it is named only once the visitor has chosen a path.
    if (value && (key !== 'task' || url.searchParams.has('task') || value !== radios('task')[0].value)) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  try {
    if (url.href !== location.href) history[quick ? 'replaceState' : 'pushState'](null, '', url);
  } catch {
    // Safari limits how often the address may change; the choice itself still works.
  }
}

function slide(frame: HTMLElement) {
  const label = $('label:has(input:checked)', frame);
  const thumb = $('.thumb', frame);
  thumb.style.transform = `translate(${label.offsetLeft}px, ${label.offsetTop}px)`;
  thumb.style.width = `${label.offsetWidth}px`;
  thumb.style.height = `${label.offsetHeight}px`;
  // The first placing happens at once (the size is read so the browser applies it); later ones slide.
  if (thumb.offsetWidth) frame.dataset.placed = '';
}
const frames = $$('[data-seg]');

function showPath() {
  const task = chosen('task');
  for (const panel of $$('[data-path]')) panel.hidden = panel.dataset.path !== task;
  $('.path-panels').dataset.ready = '';
}

/* ---------- Summary of the chosen page ---------- */

let current: any = null;
let dismissed = false;
// On a wide page the summary stands beside the list, on a narrow one under its row (site-map.css decides).
const wide = () => getComputedStyle($('.info', tree)).position === 'absolute';

function place() {
  const info = current && $('.info', current.node);
  // A short list still leaves room for the whole summary beside it.
  area.style.minHeight = info && wide() ? `${info.offsetHeight}px` : '';
  if (!info) return;
  const box = area.getBoundingClientRect();
  const top = $('.row', current.node).getBoundingClientRect().top - box.top;
  info.style.setProperty('--info-top', `${Math.max(0, Math.min(top, box.height - info.offsetHeight))}px`);
}

function choose(entry: any) {
  if (current) {
    current.node.removeAttribute('data-current');
    $('.row-more', current.node).setAttribute('aria-expanded', 'false');
  }
  current = entry;
  if (!entry) return place();
  dismissed = false;
  const info = $('.info', entry.node);
  if (!info.querySelector('.info-related')) {
    const list = element('ul', 'info-related');
    list.setAttribute('role', 'list');
    for (const key of entry.node.dataset.related.split(' ')) {
      const item = document.createElement('li');
      item.append(link(byKey.get(key)));
      list.append(item);
    }
    info.prepend(element('p', 'info-title', entry.title));
    info.append(link({ title: text.openPage, href: entry.href, label: `${text.openPage}: ${entry.title}` }, 'btn btn-secondary'), element('p', 'info-label', text.relatedTitle), list);
    $('.btn', info).setAttribute('aria-label', `${text.openPage}: ${entry.title}`);
  }
  entry.node.dataset.current = '';
  $('.row-more', entry.node).setAttribute('aria-expanded', 'true');
  place();
}

/** A wide page shows one summary: the first visible page unless the visitor chose another or closed it. */
function keepOne() {
  const visible = (e: any) => e.node.getClientRects().length > 0;
  if (current && !visible(current)) choose(null);
  if (!current && !dismissed && !tree.hidden && wide()) choose(entries.find(visible) ?? null);
  place();
}

/* ---------- Search and filters ---------- */

let shape: boolean[] | null = null;
let applied = '';
let setByScript = false;

function setOpen(open: (d: HTMLDetailsElement, i: number) => boolean) {
  setByScript = true;
  details.forEach((d, i) => { d.open = open(d, i); });
  requestAnimationFrame(() => { setByScript = false; });
}

function placeOf(entry: any) {
  const where = element('p', 'result-place');
  where.append(...entry.places.map((p: string) => element('span', '', p)));
  return where;
}

function showResults(list: any[]) {
  results.replaceChildren(...list.map((e) => {
    const item = document.createElement('li');
    const head = element('div', 'result-head');
    head.append(link(e), placeOf(e));
    item.append(head, element('p', 'result-summary', e.summary));
    return item;
  }));
}

function update() {
  const [type, role] = [chosen('type'), chosen('role')];
  const filtered = !!(type || role);
  dismissed = false;
  const allowed = entries.filter((e) => (!type || e.kind === type) && (!role || e.roles.includes(role)));
  const words = query.value.trim();
  const found = words ? search(allowed, words) : allowed;
  // Pages that match but lie outside the chosen filters come before mere look-alikes.
  const outside = words && !found.length && filtered ? search(entries, words) : [];
  const close = words && !found.length && !outside.length ? suggest(entries, words) : [];

  tree.hidden = !!words || !found.length;
  results.hidden = !words || !found.length;
  empty.hidden = found.length > 0;
  for (const button of $$('[data-clear]', root)) button.hidden = !filtered;
  for (const button of $$('[data-open-all], [data-close-all]', root)) button.hidden = tree.hidden;
  // The chosen filters are named, because a narrow page folds them away.
  const names = ['type', 'role'].filter(chosen).map((n) => $(`label:has(input[name="${n}"]:checked)`).textContent!.trim());
  status.textContent = words || filtered ? pages(found.length) + (names.length ? ` (${names.join(', ')})` : '') : text.total.replace('{count}', String(found.length));
  $('[data-filter-toggle]').toggleAttribute('data-active', filtered);

  if (words) showResults(found);
  const reason = outside.length ? 'filtered' : words ? 'search' : 'filter';
  for (const message of $$('[data-none]', empty)) message.hidden = message.dataset.none !== reason;
  const suggestions = $('[data-suggestions]', empty);
  const offered = outside.length ? outside : close;
  suggestions.hidden = !offered.length;
  for (const title of $$('[data-suggestions-title]', suggestions)) title.hidden = (title.dataset.suggestionsTitle === 'outside') !== (outside.length > 0);
  const heading = $(`#${outside.length ? 'outside' : 'close'}-title`);
  $('ul', suggestions).setAttribute('aria-labelledby', heading.id);
  // The reason and the list are on the page already; the status line says them to screen readers.
  if (!found.length) status.append(element('span', 'sr-only', `. ${$(`[data-none="${reason}"]`, empty).textContent}${offered.length ? ` ${heading.textContent}: ${offered.length}.` : ''}`));
  $('ul', suggestions).replaceChildren(...offered.map((e) => {
    const item = document.createElement('li');
    item.append(link(e), placeOf(e));
    return item;
  }));

  const shown = new Set(allowed);
  for (const e of entries) e.node.hidden = !shown.has(e);
  for (const d of details) {
    const inside = $$('[data-page]:not([hidden])', d).length;
    d.hidden = !inside;
    const count = $('.count', d);
    count.textContent = pages(inside);
  }
  // A filter opens the groups that hold its pages; without a filter the earlier state returns.
  // Typing leaves the groups as the visitor set them.
  const filter = `${type} ${role}`;
  if (filtered) {
    shape ??= details.map((d) => d.open);
    if (filter !== applied) setOpen(() => true);
  } else if (shape) {
    const before = shape;
    shape = null;
    setOpen((_, i) => before[i]);
  }
  applied = filter;
  keepOne();
}

function refresh() {
  showPath();
  frames.forEach(slide);
  update();
}

/* ---------- Events ---------- */

for (const name of NAMES) {
  for (const radio of radios(name)) {
    radio.addEventListener('change', () => {
      writeAddress(name);
      slide(radio.closest<HTMLElement>('[data-seg]')!);
      if (name !== 'task') return update();
      showPath();
      const panel = $('[data-path]:not([hidden])');
      $('[data-path-status]').textContent = `${$('h3', panel).textContent}, ${$('.count', panel).textContent}`;
    });
  }
}

for (const button of $$('[data-clear]', root)) {
  button.addEventListener('click', () => {
    for (const name of ['type', 'role']) radios(name)[0].checked = true;
    writeAddress();
    refresh();
    // The pressed button disappears, so the focus moves to the search box without opening a phone keyboard.
    if (matchMedia('(pointer: coarse)').matches) $('#all-pages').focus();
    else query.focus();
  });
}

$('[data-filter-toggle]').addEventListener('click', (event) => {
  const button = event.currentTarget as HTMLElement;
  button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'));
  frames.forEach(slide);
});

$('[data-open-all]').addEventListener('click', () => { setOpen(() => true); keepOne(); });
$('[data-close-all]').addEventListener('click', () => { setOpen(() => false); keepOne(); });
tree.addEventListener('toggle', () => { if (!setByScript) keepOne(); }, true);
tree.addEventListener('click', (event) => {
  const button = (event.target as Element).closest('.row-more');
  if (!button) return;
  const entry = byKey.get(button.closest<HTMLElement>('[data-page]')!.dataset.page!);
  const before = button.getBoundingClientRect().top;
  const close = entry === current;
  choose(close ? null : entry);
  dismissed = close;
  // The summary that closes above must not move the pressed row away (Safari does not hold it by itself).
  scrollBy({ top: button.getBoundingClientRect().top - before, behavior: 'instant' });
});

const links = () => $$<HTMLAnchorElement>('a', results.hidden ? empty.querySelector('ul')! : results);
query.addEventListener('input', update);
query.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && query.value) {
    event.preventDefault();
    query.value = '';
    update();
  } else if (event.key === 'ArrowDown' && query.value.trim() && links().length) {
    event.preventDefault();
    links()[0].focus();
  }
});
$('[data-search]').addEventListener('submit', (event) => {
  event.preventDefault();
  if (query.value.trim()) links()[0]?.focus();
});
area.addEventListener('keydown', (event) => {
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
  const list = links();
  const at = list.indexOf(event.target as HTMLAnchorElement);
  if (tree.hidden === false || at < 0) return;
  event.preventDefault();
  if (event.key === 'ArrowUp' && at === 0) return query.focus();
  const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: list.length - 1 }[event.key]!;
  list[Math.min(to, list.length - 1)].focus();
});

const follow = () => { readAddress(); refresh(); };
addEventListener('popstate', follow);
addEventListener('pageshow', (event) => { if (event.persisted) follow(); });
const sizes = new ResizeObserver(() => { frames.forEach(slide); keepOne(); });
frames.forEach((frame) => sizes.observe(frame));
sizes.observe(area);
readAddress(true);
writeAddress('open');
refresh();
