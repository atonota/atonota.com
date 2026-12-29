// Builds public/plan/atonota.pdf from the data of public/plan/index.html, one page for each plan.
// Run it after every change to the plans: node scripts/plan-pdf.mjs
import { createHash } from 'node:crypto';
import { appendFileSync, readFileSync, statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const PAGE = 'public/plan/index.html';
const PDF = process.argv[2] ?? 'public/plan/atonota.pdf';
// A system font on purpose: the variable web font tears words apart in the copied and read-out text of the PDF.
const css = `
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0}
body{font:400 10pt/1.4 Arial,'Liberation Sans',sans-serif;color:#1e3a3c;-webkit-print-color-adjust:exact}
section{height:297mm;padding:15mm 15mm 13mm;display:flex;flex-direction:column;break-after:page;overflow:hidden}
section:last-child{break-after:auto}
header,footer{display:flex;justify-content:space-between;font-weight:600;color:#2f6657}
header{border-bottom:.5mm solid #2f6657;padding-bottom:3mm;margin-bottom:4mm}
footer{border-top:.25mm solid #a9c2b8;padding-top:3mm;margin-top:auto}
h1{font-size:24pt;line-height:1.15}
code{font:9pt/1.5 Menlo,monospace}
.goal{font-size:12pt;margin:2mm 0 5mm}
h2{font-size:12.5pt;margin-bottom:3mm}
.scheme{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-bottom:5mm}
.wire{display:grid;gap:1mm;grid-auto-rows:minmax(6mm,1fr);padding:2mm;background:#eef1ec;border:.25mm solid #c9d6ce}
.wire span{display:grid;place-items:center;font-weight:600;background:#dfe9e2;border:.25mm solid #c2d0c7}
.wire .output{background:#c5ddd2}
.wire .primary{background:#1e3a3c;color:#fff}
.key div{display:grid;grid-template-columns:7mm 1fr;padding:.7mm 0}
.row{display:grid;grid-template-columns:7mm 38mm 1fr;gap:2mm;border-top:.25mm solid #cbd5cf;padding:1.8mm 0}
.row b:first-child{color:#2f6657}`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(PAGE).href);
  const result = await page.evaluate((css) => {
    // The plan page keeps its data and its layouts in top-level constants of a classic script.
    const make = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text ?? '', className: cls ?? '' });
    const day = new Date(document.querySelector('meta[name="DCTERMS.modified"]').content);
    const date = `${day.toLocaleDateString('tr', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} ${day.toLocaleDateString('tr', { weekday: 'long', timeZone: 'UTC' })}`;
    const sheets = pages.map((plan, index) => {
      const sheet = make('section');
      const head = make('header');
      head.append(make('span', 'AtonotA bileşen planı'), make('span', plan.kind));
      const type = plan.format.split(': ')[0];
      const [pattern, labels, primary] = layouts[type];
      const names = labels.split('|');
      const scheme = make('div', null, 'scheme');
      const wire = make('div', null, 'wire');
      const key = make('div', null, 'key');
      wire.setAttribute('aria-hidden', 'true');
      wire.style.gridTemplateAreas = pattern.split(' ').map((row) => `"${[...row].join(' ')}"`).join(' ');
      names.forEach((name, i) => {
        const letter = String.fromCharCode(97 + i);
        const block = make('span', letter.toUpperCase(), primary.includes(letter) ? 'primary' : i === names.length - 1 ? 'output' : '');
        block.style.gridArea = letter;
        wire.append(block);
        const row = make('div');
        row.append(make('b', letter.toUpperCase()), make('span', name));
        key.append(row);
      });
      scheme.append(wire, key);
      const steps = plan.steps.filter((step) => step.detail !== plan.goal && step.name !== 'Dayanak ve sınır');
      const rows = [...steps.map((step) => [step.name, step.detail]), ['Dar ekran', plan.mobile], ['Durumlar', plan.states]].map(([name, text], i) => {
        const row = make('div', null, 'row');
        row.append(make('b', String(i + 1).padStart(2, '0')), make('b', name), make('span', text.replace(/(\d) \/ (\d)/g, '$1\u00a0/\u00a0$2')));
        return row;
      });
      const foot = make('footer');
      foot.append(make('span', `Tasarım önerisi, ${date}`), make('span', `${index + 1} / ${pages.length}`));
      sheet.append(head, make('h1', plan.title), make('code', plan.path), make('p', plan.goal, 'goal'), make('h2', `${type}: örnek yerleşim`), scheme, ...rows, foot);
      return sheet;
    });
    document.head.replaceChildren(make('title', 'AtonotA sayfa bileşenleri planı'), make('style', css));
    document.body.replaceChildren(...sheets);
    return { count: sheets.length, tooLong: sheets.flatMap((sheet, i) => (sheet.scrollHeight > sheet.clientHeight + 1 ? [pages[i].id] : [])), text: document.body.innerText };
  }, css);
  if (result.tooLong.length) throw new Error(`These plans do not fit on one page: ${result.tooLong.join(', ')}`);
  if (/[·→—;]/.test(result.text)) throw new Error('A joining mark is left in the plans.');
  await page.pdf({ path: PDF, preferCSSPageSize: true, printBackground: true, tagged: true });
  // The mark of the page this PDF was built from: tests/labs.spec.ts fails when the page has changed since.
  appendFileSync(PDF, `% plan ${createHash('sha256').update(readFileSync(PAGE)).digest('hex')}\n`);
  console.log(`${result.count} plans, ${Math.round(statSync(PDF).size / 1024)} KB`);
} finally {
  await browser.close();
}
