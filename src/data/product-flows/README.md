# Product workflows

Each product page explains the product in plain words and lets the visitor walk through one real-life job.
One file per product area, one entry per product slug, written in `tr-TR`, `en-GB` and `de-DE`.
American English is derived from the British text, so nobody writes `en-US`.
`technology.mjs`, entry `identity-management`, is the model to follow.

## Fields

- `what`: one or two sentences. What job does the product do?
- `who`: two or three people. `role` is the person, `gain` is what gets easier for that person.
- `before` and `after`: three lines each, in the same order. The same moment of work without and with the product.
- `flow.title`: names the job, for example "Selin moves from sales to training".
- `flow.story`: who, where, what happened. One to three sentences.
- `flow.steps`: two or three steps before the decision.
- `flow.choice`: the decision. `title` names it, `options` holds two ways to go on. Each option has a `label`
  (what the person does), and one or two `steps` that show what follows. One option goes well. The other shows
  a common mistake and what it causes.
- A step has `who` (the person or "corecore"), `does` (a whole sentence) and `screen`.
- `screen`: what the product shows at that moment. `title` and two to four `rows` of `[label, value, state]`.
  `state` is `ok`, `wait`, `stop` or `plain`. Keep the same labels from step to step, so that the visitor sees what changed.
- `features`: three or four. `title` and one or two sentences in `text`.
- `limits`: two sentences. What the product does not do or decide.

## Rules for the text

- Everyday words, whole sentences, at most 15 words in a sentence. Explain a technical word where it first appears.
- No questions, semicolons, dashes, arrows, middle dots or slashes that join thoughts.
- Turkish addresses the reader as "siz", German as "Sie".
- The products are not available yet. Write about them as a goal: "hedefleniyor", "is meant to", "soll".
  Inside the made-up workflow the present tense is fine, because the page calls it an example.
- People, companies and figures are made up. Claim no customers, results, prices or dates.
- Every language tells the same story with the same figures. Amounts are in euros.
- The workflow shows this product's own job. If the text would also fit another product, rewrite it.
