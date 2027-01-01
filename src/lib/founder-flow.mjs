// The rules of the founder form as one pure function: no page, no storage, no language.
// The questions and their conditions are in src/data/founder-questions.mjs. Runs in Node and in the browser.

/**
 * What the founder is asked, given the answers so far.
 * A question is read after the ones it depends on, so a condition only ever sees answers that still count.
 * @returns steps: the steps with their questions and the options on offer
 *          total: how many steps to announce. A step counts while an open choice may still lead to it,
 *                 so the number never grows on the way.
 *          answers: the trimmed answers that belong in the summary
 *          aside: questions with an answer that no longer fits the chosen branch
 */
export function flow(fields, given) {
  const steps = [];
  const answers = {};
  const aside = [];
  const closed = new Set();
  const possible = new Set();
  const holds = (when) => !when || when.some((rule) => Object.entries(rule).every(([id, values]) => values.includes(answers[id])));
  const mayHold = (when) => !when || when.some((rule) => Object.entries(rule).every(([id, values]) => (answers[id] ? values.includes(answers[id]) : !closed.has(id))));
  for (const field of fields) {
    const value = (given[field.id] ?? '').trim();
    const open = holds(field.when);
    if (mayHold(field.when)) possible.add(field.step);
    else closed.add(field.id);
    const options = field.options?.filter((option) => holds(option.when)).map((option) => option.value);
    if (open) {
      if (steps.at(-1)?.id !== field.step) steps.push({ id: field.step, fields: [] });
      steps.at(-1).fields.push({ ...field, options });
    }
    if (!value) continue;
    if (open && (!options || options.includes(value))) answers[field.id] = value;
    else aside.push(field.id);
  }
  return { steps, total: possible.size, answers, aside };
}

/** 'missing', 'long' or '' for one answer. */
export const problemOf = (field, value = '', limit = Infinity) => (field.required && !value ? 'missing' : value.length > limit ? 'long' : '');
