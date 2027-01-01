// Turns the visitor's four choices into a suggestion. Pure and free of texts, so the browser can load it alone.

/** With how many links of the goal's product chain a company of this size starts. */
const LINKS = { team: 2, teams: 4, group: Infinity };
/** The goal decides first, then the industry, the role and the size. */
const WEIGHT = { goal: 10, sector: 6, role: 2, size: 1 };
const SHOWN = 3;

/**
 * @param {{goal: string, role: string, sector: string, size: string}} pick
 * @param {{id: string, sector: string, goals: string[], roles: string[], sizes: string[]}[]} examples
 * @param {{chain: string[]}} goal
 */
export function recommend(pick, examples, goal) {
  const ranked = examples
    .map((example) => {
      const reasons = [
        example.goals.includes(pick.goal) && 'goal',
        example.sector === pick.sector && 'sector',
        example.roles.includes(pick.role) && 'role',
        example.sizes.includes(pick.size) && 'size',
      ].filter((reason) => reason !== false);
      return { id: example.id, reasons, score: reasons.reduce((sum, reason) => sum + WEIGHT[reason], 0) };
    })
    .sort((a, b) => b.score - a.score);
  const matches = ranked.slice(0, SHOWN);
  // The visitor always meets their own goal and their own industry.
  for (const key of ['goal', 'sector']) {
    if (matches.some((match) => match.reasons.includes(key))) continue;
    const own = ranked.find((match) => match.reasons.includes(key));
    if (own) matches[SHOWN - 1] = own;
  }
  return { matches, chain: goal.chain.slice(0, LINKS[pick.size]), later: goal.chain.slice(LINKS[pick.size]) };
}
