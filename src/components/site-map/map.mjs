// The tree of the visitor's site map, computed from the published routes. A page stands where the registry
// puts it: its own entry in SITEMAP_GROUPS, else the part of its parent page, else the last part.
// Pure functions: the Astro build and the Node tests use the same code.
import { DETAIL_TEMPLATES, PAGE_PARENT, PAGE_REGISTRY, SITEMAP_GROUPS, registryLabel } from '../../lib/registry.mjs';
import { FOCUS_AXES } from '../../lib/focus-registry.mjs';
import { groups as AREAS } from '../../lib/products.mjs';
import { sortByText } from '../../i18n/index.mjs';
import { ALIASES, OTHER, PATHS, ROLES } from '../../data/site-paths.mjs';

const KIND_OF_HUB = {
  product_vision: 'product', product_status: 'product', investment_focus: 'focus',
  sectors: 'industry', cases: 'industry', founder_library: 'guide', journal: 'essay',
};

const keyOf = (route) => `${route.collection}/${route.id}`;
const parentOf = (route) => (route.kind === 'page' ? PAGE_PARENT[route.id] : DETAIL_TEMPLATES[route.template].parent);

function partOf(route) {
  const ids = route.kind === 'page' ? [route.id] : [];
  for (let id = parentOf(route); id && !ids.includes(id); id = PAGE_PARENT[id]) ids.push(id);
  for (const id of ids) {
    const part = SITEMAP_GROUPS.find((g) => g.pages.includes(id));
    if (part) return part.id;
  }
  return 'other';
}

const kindOf = (route, part) => KIND_OF_HUB[route.kind === 'page' ? route.id : ''] ?? KIND_OF_HUB[parentOf(route)] ?? (part === 'legal' ? 'legal' : 'company');

const rolesOf = (route, kind) => ROLES.filter((role) =>
  role.kinds?.includes(kind) || role.collections?.includes(route.collection) || role.areas?.includes(route.record.topic?.group) || (route.kind === 'page' && role.pages.includes(route.id)),
).map((role) => role.id);

/** The group of a page inside its part: { id, title }, or null for a page directly under the part. */
function groupOf(route, locale, mine, hubs) {
  const area = route.collection === 'products' && AREAS.find((g) => g.id === route.record.topic.group);
  if (area) return { id: `area-${area.id}`, title: area.title[locale] };
  const axis = parentOf(route) === 'investment_focus' ? FOCUS_AXES.findIndex((ids) => ids.includes(route.id.replace('focus_', ''))) : -1;
  if (axis >= 0) return { id: `axis-${axis}`, title: mine.find((r) => r.id === 'investment_focus').record.translations[locale].axes[axis] };
  const hub = hubs.has(parentOf(route)) ? parentOf(route) : hubs.has(route.id) ? route.id : null;
  return hub && { id: hub, title: registryLabel(hub, locale) };
}

/** [{ id, title, pages, groups: [{ id, title, pages }], count }]; `title` is set only for the last part. */
export function buildMap(routes, locale) {
  const mine = routes.filter((r) => r.locale === locale && r.indexable);
  const published = new Set(mine.filter((r) => r.kind === 'page').map((r) => r.id));
  // A listing page opens the group of the pages below it. Products and investment areas have several groups.
  const hubs = new Set(mine.map(parentOf).filter((id) => published.has(id) && !['product_vision', 'investment_focus'].includes(id)));
  const axisOrder = FOCUS_AXES.flat();
  const order = [...SITEMAP_GROUPS.flatMap((g) => g.pages)];
  const rank = (r) => (r.kind === 'detail' ? 1e3 + (r.record.topic?.number ?? 0) : order.includes(r.id) ? order.indexOf(r.id) : 500 + Math.max(0, axisOrder.indexOf(r.id.replace('focus_', ''))));
  const parts = [...SITEMAP_GROUPS.map((g) => ({ id: g.id })), { id: 'other', title: OTHER[locale] }].map((part) => ({ ...part, pages: [], groups: [], count: 0 }));

  for (const route of [...mine].sort((a, b) => rank(a) - rank(b))) {
    const part = parts.find((p) => p.id === partOf(route));
    const { title, summary } = route.record.translations[locale];
    const kind = kindOf(route, part.id);
    const node = {
      key: keyOf(route), id: route.id, href: route.path, summary, kind, roles: rolesOf(route, kind),
      title: (route.kind === 'page' && PAGE_REGISTRY[route.id]?.[locale][0]) || title,
      // The heading of the page can differ from its menu name: both find it.
      terms: [title, ALIASES[route.id]?.[locale]].filter(Boolean).join(' '),
      linked: (route.record.topic?.related ?? []).map((id) => `products/${id}`),
    };
    const found = groupOf(route, locale, mine, hubs);
    let list = part.pages;
    if (found) {
      let group = part.groups.find((g) => g.id === found.id);
      if (!group) part.groups.push((group = { ...found, pages: [] }));
      list = group.pages;
    }
    list.push(node);
    part.count += 1;
  }
  // Product groups follow the catalogue; the names inside a product group are in alphabetical order.
  const areaRank = (g) => (g.id.startsWith('area-') ? 1 + AREAS.findIndex((a) => `area-${a.id}` === g.id) : 0);
  for (const part of parts) {
    if (part.groups.some(areaRank)) part.groups.sort((a, b) => areaRank(a) - areaRank(b));
    for (const g of part.groups) if (areaRank(g)) g.pages = sortByText(locale, g.pages, (n) => n.title);
  }
  const map = parts.filter((p) => p.count);
  relate(map);
  return map;
}

/** Every page of the map, in reading order. */
export const pagesOf = (map) => map.flatMap((part) => [...part.pages, ...part.groups.flatMap((g) => g.pages)]);

/** Gives every page two to four related pages: named relations, neighbours on a path, then its group. */
function relate(map) {
  const keys = new Set(pagesOf(map).map((n) => n.key));
  for (const part of map) {
    for (const list of [part.pages, ...part.groups.map((g) => g.pages)]) {
      list.forEach((node, i) => {
        const near = PATHS.flatMap(({ steps }) => {
          const at = steps.findIndex((s) => s.to === node.key);
          return at < 0 ? [] : [steps[at + 1]?.to, steps[at - 1]?.to];
        });
        const siblings = [...list.slice(i + 1), ...list.slice(0, i)].map((n) => n.key);
        const others = [...new Set([...node.linked, ...near, ...siblings, ...part.pages.map((n) => n.key), ...part.groups.map((g) => g.pages[0].key)])].filter((k) => k !== node.key && keys.has(k));
        node.related = others.slice(0, 4);
        delete node.linked;
      });
    }
  }
}
