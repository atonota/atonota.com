// The logic of the ecosystem page. It runs in the build, in the Node tests and in the browser, so it holds
// no texts and imports nothing.

/** What each role may do in the sample company: 'approve' includes 'start'. Jobs that are not listed are closed. */
const RIGHTS = {
  manager: { '*': 'approve' },
  member: { '*': 'start' },
  adviser: { invoice: 'start', purchase: 'start' },
  viewer: {},
};

/**
 * The plan for one set of choices: the order of the steps, the rules that apply, the steps that are not
 * reached, and how the job ends ('done', 'waiting' or 'stopped').
 */
export function plan({ role, sector, country, job }) {
  const right = RIGHTS[role]?.[job] ?? RIGHTS[role]?.['*'];
  const work = [`job-${job}-1`, `sector-${sector}`, right === 'start' ? 'approval-wait' : 'approval-own', `job-${job}-2`, `job-${job}-3`, 'notice'];
  const law = [`country-${country}`, ...(country === 'ca' ? ['signal'] : []), 'measure'];
  if (!right) return { outcome: 'stopped', steps: ['signin', 'company', `denied-${job}`], skipped: work.filter((key) => key !== 'approval-own'), rules: ['access-no', ...law] };
  return {
    outcome: right === 'start' ? 'waiting' : 'done',
    steps: ['signin', 'company', `allowed-${job}`, ...work],
    skipped: [],
    rules: ['access-yes', right === 'start' ? 'approve-other' : 'approve-own', `rule-${sector}`, ...law],
  };
}

/** Pairs of areas with at least one pair of related products, and the number of those pairs. */
export function areaLinks(products) {
  const area = new Map(products.map((p) => [p.id, p.topic.group]));
  const pairs = new Map();
  for (const product of products) {
    for (const other of product.topic.related) {
      if (area.get(product.id) === area.get(other)) continue;
      const key = [area.get(product.id), area.get(other)].sort().join(' ');
      pairs.set(key, (pairs.get(key) ?? new Set()).add([product.id, other].sort().join(' ')));
    }
  }
  return [...pairs].map(([key, set]) => ({ from: key.split(' ')[0], to: key.split(' ')[1], count: set.size }));
}

/** Every line of the map as a pair of node ids. */
export function nodeLinks(groups, products) {
  return [
    ['idpass', 'corecore'],
    ...groups.map((group) => ['corecore', group.id]),
    ['developers', 'idpass'], ['developers', 'corecore'], ['developers', 'tools'],
    ['partners', 'idpass'], ['partners', 'corecore'],
    ...areaLinks(products).map(({ from, to }) => [from, to]),
  ];
}
