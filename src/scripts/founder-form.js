// The steps of the founder form (src/components/FounderDraft.astro). Plain JavaScript: the page loads this file as it
// is when the founder first touches the form, so a visitor who only reads does not download it.
// The rules come in from src/lib/founder-flow.mjs. Nothing is sent and nothing is stored.

export function setupFounderForm(form, { flow, problemOf }) {
  const one = (query, root = form) => root.querySelector(query);
  const all = (query, root = form) => [...root.querySelectorAll(query)];
  const rules = JSON.parse(one('[data-rules]').textContent);
  const boxes = {};
  // The questions and their conditions stand in the page, one copy for reading and for the rules.
  const fields = all('.field[data-name]').map((box) => {
    const id = box.id.slice(4);
    const options = all('.choice', box);
    boxes[id] = box;
    return {
      id, step: box.closest('.step').dataset.step, required: 'must' in box.dataset, when: rules[id].when,
      options: options.length ? options.map((label) => one('input', label).value).map((value) => ({ value, when: rules[id].options[value] })) : undefined,
    };
  });
  const steps = all('.step');
  const note = one('[data-note]');
  const errors = one('.form-errors');
  const next = one('[data-next]');
  const mail = one('[data-mail]');
  const mails = [mail, ...all('#founder-preview a[href^="mailto:"]')];
  const copy = one('[data-copy]');
  const status = one('[data-status]');
  const body = one('#draft-body');
  const seen = new Set();
  // The questions found wrong at the last try. A question that opens afterwards is new, not wrong.
  let wrong = new Set();
  // Choices of a branch that was left. They return with it.
  const kept = Object.fromEntries(fields.map((field) => [field.id, new Set()]));
  // History entries of an earlier load of this page carry another mark: their answers are gone.
  const visit = Date.now();
  let now = 'field';
  let done = false;
  let state;

  const control = (id) => boxes[id].querySelector('textarea, input[type="text"]');
  const problem = (field) => problemOf(field, state.answers[field.id], Number(form.dataset.limit));
  const at = () => state.steps.findIndex((step) => step.id === now);
  // The next step. After the summary was reached, only steps with something new or wrong are shown again.
  const following = () => state.steps.slice(at() + 1).find((step) => !done || step.fields.some((f) => !seen.has(f.id) || problem(f)))?.id ?? 'summary';

  function update() {
    const left = Object.entries(kept).map(([id, values]) => [id, [...values].at(-1)]);
    state = flow(fields, { ...Object.fromEntries(left), ...Object.fromEntries(new FormData(form)) });
    const open = new Map(state.steps.flatMap((step) => step.fields).map((f) => [f.id, f]));
    for (const id in boxes) {
      const field = open.get(id);
      boxes[id].hidden = !field;
      if (!field) unmark(id);
      for (const label of all('.choice', boxes[id])) {
        const input = one('input', label);
        label.hidden = !field?.options.includes(input.value);
        // A hidden choice must not stay checked: in Safari the Tab key would then pass over the whole group.
        if (field && label.hidden && input.checked) {
          kept[id].delete(input.value);
          kept[id].add(input.value);
          input.checked = false;
        }
      }
      const old = [...kept[id]].find((value) => field?.options.includes(value));
      if (old && !one('input:checked', boxes[id])) {
        one(`input[value="${old}"]`, boxes[id]).checked = true;
        return update();
      }
    }
    const text = state.aside.some((id) => id !== 'area') && /field|stage|summary/.test(now) ? note.dataset.note : '';
    if (note.textContent !== text) note.textContent = text;
    next.textContent = following() === 'summary' ? next.dataset.end : next.dataset.next;
    one('.track span').style.scale = `${now === 'summary' ? 1 : at() / state.total} 1`;
  }

  function unmark(id) {
    wrong.delete(id);
    const error = one('.field-error', boxes[id]);
    error.hidden = true;
    error.textContent = '';
    (control(id) ?? boxes[id]).removeAttribute('aria-invalid');
  }
  function mark(field) {
    const wrong = problem(field);
    const box = boxes[field.id];
    const error = one('.field-error', box);
    const target = control(field.id);
    error.hidden = !wrong;
    error.textContent = !wrong ? '' : wrong === 'long' ? form.dataset.long.replace('{n}', String(state.answers[field.id].length)) : target ? form.dataset.missing : form.dataset.choose;
    if (wrong) (target ?? box).setAttribute('aria-invalid', 'true');
    else (target ?? box).removeAttribute('aria-invalid');
    return wrong;
  }
  // Checks questions of this step and lists what is wrong.
  function check(asked) {
    const list = asked.filter(mark);
    errors.hidden = !list.length;
    one('ul', errors).replaceChildren(...list.map((field) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#' + (control(field.id)?.id ?? '');
      link.textContent = boxes[field.id].dataset.name;
      link.onclick = (event) => {
        event.preventDefault();
        (control(field.id) ?? one('.choice:not([hidden]) input', boxes[field.id])).focus();
      };
      item.append(link);
      return item;
    }));
    return list;
  }
  // Checks the whole step. Returns true if nothing is wrong; otherwise the focus goes to the list.
  function passes() {
    wrong = new Set(check(state.steps[at()].fields).map((field) => field.id));
    if (wrong.size) errors.focus();
    return !wrong.size;
  }

  function summarise() {
    const text = [];
    for (const part of all('[data-part]')) {
      const step = state.steps.find((s) => s.id === part.dataset.part);
      part.hidden = !step;
      const asked = step?.fields ?? [];
      const answered = asked.filter((field) => state.answers[field.id]);
      one('dl', part).replaceChildren(...answered.flatMap((field) => {
        const value = state.answers[field.id];
        const answer = control(field.id) ? value : one(`input[value="${value}"]`, boxes[field.id]).closest('label').querySelector('[data-text]').textContent;
        const row = [document.createElement('dt'), document.createElement('dd')];
        row[0].textContent = boxes[field.id].dataset.name;
        row[1].textContent = answer;
        text.push(row[0].textContent + '\n' + answer);
        return row;
      }));
      const left = one('[data-left]', part);
      left.textContent = left.dataset.left.replace('{n}', String(asked.length - answered.length));
      left.hidden = asked.length === answered.length;
    }
    body.value = text.join('\n\n');
    const name = state.answers.name;
    const href = mail.dataset.mail + encodeURIComponent(mail.dataset.subject + (name ? ': ' + name : '')) + '&body=' + encodeURIComponent(body.value.replaceAll('\n', '\r\n'));
    for (const link of mails) link.href = href;
    status.textContent = '';
    one('[data-manual]').hidden = true;
    done = true;
  }

  // Shows a step. The state and the focus change at once; only the picture moves, forwards or backwards.
  function show(id, push = true) {
    const from = steps.find((step) => step.dataset.step === now);
    const to = steps.find((step) => step.dataset.step === id);
    const back = steps.indexOf(to) < steps.indexOf(from);
    const last = now;
    now = id;
    fields.forEach((field) => unmark(field.id));
    update();
    if (id === 'summary') summarise();
    else state.steps[at()].fields.forEach((f) => seen.add(f.id));
    errors.hidden = true;
    one('[data-nav]').hidden = id === 'summary';
    one('[data-back]').hidden = !at();
    const count = to.querySelector('[data-count]');
    if (count) count.textContent = count.dataset.count.replace('{n}', String(at() + 1)).replace('{all}', String(state.total));
    for (const step of steps) {
      step.hidden = step !== to;
      step.inert = false;
      delete step.dataset.move;
    }
    if (from === to) return;
    from.hidden = false;
    from.inert = true;
    from.dataset.move = back ? 'out-back' : 'out';
    to.dataset.move = back ? 'in-back' : 'in';
    Promise.allSettled(from.getAnimations().map((run) => run.finished)).then(() => {
      if (from.inert) from.hidden = true;
    });
    // `from` is set only if the entry before this one shows the step the founder comes from.
    // The entry carries no #: Chromium would take the focus to that place on the way back.
    if (push) history.pushState({ founder: id, from: history.state?.founder === last ? last : null, visit }, '', location.pathname + location.search);
    one('h3', to).focus({ preventScroll: true });
    form.scrollIntoView();
  }

  form.addEventListener('input', () => {
    update();
    if (!errors.hidden) check(state.steps[at()].fields.filter((field) => wrong.has(field.id)));
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    update();
    if (now === 'summary') return;
    if (!passes()) return;
    // A question can also open while its step is on screen.
    state.steps[at()].fields.forEach((field) => seen.add(field.id));
    show(following());
  });
  one('[data-back]').addEventListener('click', () => {
    const id = state.steps[at() - 1].id;
    const entry = history.state;
    if (entry?.visit === visit && entry.founder === now && entry.from === id) history.back();
    else show(id);
  });
  for (const button of all('[data-edit]')) button.addEventListener('click', () => show(button.parentElement.dataset.part));
  // The Back button of the browser goes one step back, not away from the page.
  addEventListener('popstate', (event) => {
    // A link inside the page makes an entry of its own. It is not a step of the form.
    const id = event.state?.founder;
    if (id && event.state.visit !== visit) return history.back();
    if (!id || id === now) return;
    // A step that is no longer asked gives way to the open one before it.
    const place = (name) => steps.findIndex((step) => step.dataset.step === name);
    const upTo = state.steps.filter((step) => place(step.id) <= place(id));
    const wanted = id === 'summary' ? id : upTo.pop().id;
    // No way past a question that still needs an answer. The step itself may be open.
    const open = upTo.find((step) => step.fields.some(problem));
    const target = open?.id ?? wanted;
    if (target !== now) show(target, false);
    if (open) passes();
  });
  copy.addEventListener('click', async () => {
    const manual = one('[data-manual]');
    let copied = true;
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(body.value);
    } catch {
      // No access to the clipboard: the text is shown and selected, so it can always be copied by hand.
      manual.hidden = false;
      body.focus();
      body.select();
      copied = document.execCommand('copy');
    }
    status.textContent = copied ? copy.dataset.copied : copy.dataset.failed;
  });

  // An investment area page links here with its key. Only this public key travels in the address.
  const area = [...boxes.area.querySelectorAll('input')].find((input) => input.value === new URLSearchParams(location.search).get('focus'));
  const sector = area && rules.area.options[area.value]?.[0].sector[0];
  if (sector) {
    one(`input[value="${sector}"]`).checked = true;
    area.checked = true;
  }
  history.replaceState({ ...history.state, founder: 'field', from: null, visit }, '');
  show('field', false);
}
