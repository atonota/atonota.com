// Word and PowerPoint templates, written as plain Office Open XML: real styles, a real slide master and
// real layouts, so "New slide" and "Heading 1" work as people expect.
import { company, site } from '../../src/site.config.mjs';
import { EDITION, LONG, PERMISSION, PRODUCTS, SENTENCE, SHORT } from '../../src/data/brand.mjs';
import { colour } from './art.mjs';
import { W } from './words.mjs';
import { zip } from './zip.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const hex = (id) => colour[id].slice(1);
const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const PKG = 'http://schemas.openxmlformats.org/package/2006';
const rels = (list) => `${XML}<Relationships xmlns="${PKG}/relationships">${list.map(([id, type, target, ext]) => `<Relationship Id="${id}" Type="${type.startsWith('http') ? type : `${REL}/${type}`}" Target="${esc(target)}"${ext ? ' TargetMode="External"' : ''}/>`).join('')}</Relationships>`;
const types = (list) => `${XML}<Types xmlns="${PKG}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/>${list.map(([part, type]) => `<Override PartName="${part}" ContentType="application/vnd.openxmlformats-${type}+xml"/>`).join('')}</Types>`;
const core = (title, locale) => `${XML}<cp:coreProperties xmlns:cp="${PKG}/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${esc(title)}</dc:title><dc:creator>${site.holdingName}</dc:creator><dc:language>${locale}</dc:language><dcterms:created xsi:type="dcterms:W3CDTF">${EDITION}T00:00:00Z</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${EDITION}T00:00:00Z</dcterms:modified></cp:coreProperties>`;
const rootRels = (main) => rels([['rId1', 'officeDocument', main], ['rId2', `${PKG}/relationships/metadata/core-properties`, 'docProps/core.xml']]);

const theme = () => {
  const solid = (v) => `<a:srgbClr val="${v}"/>`;
  const scheme = [['dk1', hex('ink')], ['lt1', 'FFFFFF'], ['dk2', hex('night')], ['lt2', hex('paper')], ['accent1', hex('accent')], ['accent2', hex('link')], ['accent3', hex('night-link')], ['accent4', hex('ink')], ['accent5', hex('reverse')], ['accent6', hex('night')], ['hlink', hex('link')], ['folHlink', hex('link')]];
  const font = '<a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/>';
  const fill = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>';
  return `${XML}<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="AtonotA"><a:themeElements><a:clrScheme name="AtonotA">${scheme.map(([n, v]) => `<a:${n}>${solid(v)}</a:${n}>`).join('')}</a:clrScheme><a:fontScheme name="AtonotA"><a:majorFont>${font}</a:majorFont><a:minorFont>${font}</a:minorFont></a:fontScheme><a:fmtScheme name="AtonotA"><a:fillStyleLst>${fill.repeat(3)}</a:fillStyleLst><a:lnStyleLst>${[6350, 12700, 19050].map((w) => `<a:ln w="${w}">${fill}</a:ln>`).join('')}</a:lnStyleLst><a:effectStyleLst>${'<a:effectStyle><a:effectLst/></a:effectStyle>'.repeat(3)}</a:effectStyleLst><a:bgFillStyleLst>${fill.repeat(3)}</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>`;
};

/* ---- Word ---------------------------------------------------------------------------------------- */

const WNS = `xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="${REL}" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"`;
const run = (text, props = '') => `<w:r>${props ? `<w:rPr>${props}</w:rPr>` : ''}<w:t xml:space="preserve">${esc(text)}</w:t></w:r>`;
export const p = (text, style = '', extra = '') => `<w:p>${style || extra ? `<w:pPr>${style ? `<w:pStyle w:val="${style}"/>` : ''}${extra}</w:pPr>` : ''}${text.startsWith('<w:r>') ? text : run(text)}</w:p>`;
const WIDTH = 9354; // text width of an A4 page with 2.25 cm margins, in twentieths of a point
export function table(rows, widths, head) {
  const cell = (text, i, top) => `<w:tc><w:tcPr><w:tcW w:w="${widths[i]}" w:type="dxa"/>${top ? `<w:shd w:val="clear" w:color="auto" w:fill="${hex('paper')}"/>` : ''}</w:tcPr>${p(text, top || i === 0 ? 'TableHead' : 'TableText')}</w:tc>`;
  const row = (cells, top) => `<w:tr><w:trPr><w:cantSplit/>${top ? '<w:tblHeader/>' : ''}</w:trPr>${cells.map((c, i) => cell(c, i, top)).join('')}</w:tr>`;
  return `<w:tbl><w:tblPr><w:tblStyle w:val="Lines"/><w:tblW w:w="${WIDTH}" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${widths.map((w) => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>${head ? row(head, true) : ''}${rows.map((r) => row(r)).join('')}</w:tbl>${p('')}`;
}

// Said in every style, not only once as the default: some viewers ignore the default and show another typeface.
const FONT = '<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Arial" w:cs="Arial"/>';
function styles(locale) {
  const style = (id, name, { based = 'Normal', next = 'Normal', size, bold, fill = 'ink', before = 0, after = 120, line = 300, para = '', quick = true }) =>
    `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="${based}"/><w:next w:val="${next}"/>${quick ? '<w:qFormat/>' : ''}<w:pPr>${para}<w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>${/^Heading(\d)/.test(id) ? `<w:outlineLvl w:val="${Number(id.at(-1)) - 1}"/>` : ''}</w:pPr><w:rPr>${FONT}${bold ? '<w:b/><w:bCs/>' : ''}<w:color w:val="${hex(fill)}"/><w:sz w:val="${size * 2}"/><w:szCs w:val="${size * 2}"/></w:rPr></w:style>`;
  const lineBorder = (side) => `<w:${side} w:val="single" w:sz="4" w:space="0" w:color="8FA39A"/>`;
  return `${XML}<w:styles ${WNS}><w:docDefaults><w:rPrDefault><w:rPr>${FONT}<w:color w:val="${hex('ink')}"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="${locale}"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/><w:rPr>${FONT}</w:rPr></w:style>
${style('Title', 'Title', { size: 26, bold: true, after: 120, line: 264, para: '<w:keepNext/>' })}
${style('Subtitle', 'Subtitle', { size: 12, fill: 'link', after: 360 })}
${style('Heading1', 'heading 1', { size: 16, bold: true, before: 360, after: 120, line: 264, para: '<w:keepNext/>' })}
${style('Heading2', 'heading 2', { size: 13, bold: true, before: 240, after: 80, line: 264, para: '<w:keepNext/>' })}
${style('TableHead', 'Table head', { next: 'TableText', size: 10.5, bold: true, before: 60, after: 60, line: 264 })}
${style('TableText', 'Table text', { next: 'TableText', size: 10.5, before: 60, after: 60, line: 264 })}
${style('ListNumber', 'List Number', { next: 'ListNumber', size: 11, after: 80, para: '<w:numPr><w:numId w:val="1"/></w:numPr>' })}
${style('ListBullet', 'List Bullet', { next: 'ListBullet', size: 11, after: 80, para: '<w:numPr><w:numId w:val="2"/></w:numPr>' })}
${style('Header', 'header', { next: 'Header', size: 10.5, after: 0, quick: false })}
${style('Footer', 'footer', { next: 'Footer', size: 10.5, after: 0, line: 264, quick: false })}
<w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>
<w:style w:type="table" w:customStyle="1" w:styleId="Lines"><w:name w:val="AtonotA lines"/><w:basedOn w:val="TableNormal"/><w:tblPr><w:tblBorders>${lineBorder('top')}${lineBorder('bottom')}${lineBorder('insideH')}</w:tblBorders></w:tblPr></w:style></w:styles>`;
}
const numbering = () => {
  const list = (id, kind, text) => `<w:abstractNum w:abstractNumId="${id}"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="${kind}"/><w:lvlText w:val="${text}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="454" w:hanging="454"/></w:pPr><w:rPr><w:color w:val="${hex('link')}"/></w:rPr></w:lvl></w:abstractNum>`;
  return `${XML}<w:numbering ${WNS}>${list(0, 'decimal', '%1.')}${list(1, 'bullet', '•')}<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num><w:num w:numId="2"><w:abstractNumId w:val="1"/></w:num></w:numbering>`;
};
const field = (code) => `<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> ${code} </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r>`;

/** A Word file with the logo at the top and the company line at the bottom of every page. */
export function docx({ title, locale, t, body, logo }) {
  const [cx, cy] = [1676400, Math.round((1676400 * 32) / 138)];
  const picture = `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="1" name="Logo" descr="${site.holdingName}"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="1" name="logo.png" descr="${site.holdingName}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
  const section = `<w:sectPr><w:headerReference w:type="default" r:id="rId3"/><w:footerReference w:type="default" r:id="rId4"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="2100" w:right="1276" w:bottom="1700" w:left="1276" w:header="850" w:footer="620" w:gutter="0"/></w:sectPr>`;
  return zip([
    ['[Content_Types].xml', types([['/word/document.xml', 'officedocument.wordprocessingml.document.main'], ['/word/styles.xml', 'officedocument.wordprocessingml.styles'], ['/word/numbering.xml', 'officedocument.wordprocessingml.numbering'], ['/word/settings.xml', 'officedocument.wordprocessingml.settings'], ['/word/header1.xml', 'officedocument.wordprocessingml.header'], ['/word/footer1.xml', 'officedocument.wordprocessingml.footer'], ['/word/theme/theme1.xml', 'officedocument.theme'], ['/docProps/core.xml', 'package.core-properties']])],
    ['_rels/.rels', rootRels('word/document.xml')],
    ['docProps/core.xml', core(title, locale)],
    ['word/document.xml', `${XML}<w:document ${WNS}><w:body>${body}${section}</w:body></w:document>`],
    ['word/_rels/document.xml.rels', rels([['rId1', 'styles', 'styles.xml'], ['rId2', 'numbering', 'numbering.xml'], ['rId3', 'header', 'header1.xml'], ['rId4', 'footer', 'footer1.xml'], ['rId5', 'settings', 'settings.xml'], ['rId6', 'theme', 'theme/theme1.xml']])],
    ['word/styles.xml', styles(locale)],
    ['word/numbering.xml', numbering()],
    ['word/settings.xml', `${XML}<w:settings ${WNS}><w:defaultTabStop w:val="708"/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>`],
    ['word/theme/theme1.xml', theme()],
    ['word/header1.xml', `${XML}<w:hdr ${WNS}>${p(picture, 'Header')}</w:hdr>`],
    ['word/_rels/header1.xml.rels', rels([['rId1', 'image', 'media/logo.png']])],
    ['word/footer1.xml', `${XML}<w:ftr ${WNS}>${p(company.legal_company_name, 'Footer')}${p(company.registered_address, 'Footer')}${p(`${run(`atonota.com, ${company.contact_channels.email}`)}<w:r><w:tab/></w:r>${run(`${t(...W.page)} `)}${field('PAGE')}`, 'Footer', `<w:tabs><w:tab w:val="right" w:pos="${WIDTH}"/></w:tabs>`)}</w:ftr>`],
    ['word/media/logo.png', logo],
  ], EDITION);
}

const productName = (item, t) => (Array.isArray(item.name) ? t(...item.name) : item.name);
export const factRows = (t) => [
  [t(...W.legal), company.legal_company_name],
  [t(...W.address), company.registered_address],
  [t(...W.tax), company.tax_office],
  [t(...W.taxNo), company.tax_number],
  [t(...W.web), 'atonota.com'],
  [t(...W.contact), company.contact_channels.email],
];

export const pressTexts = (t) => [
  p(t(...W.sheet), 'Title'),
  p(t(...PERMISSION.texts)), p(t(...PERMISSION.credit)),
  p(t(...W.one), 'Heading1'), p(t(...SENTENCE)),
  p(t(...W.short), 'Heading1'), p(t(...SHORT)),
  p(t(...W.long), 'Heading1'), ...LONG.map((x) => p(t(...x))),
  p(t(...W.products), 'Heading1'),
  ...PRODUCTS.flatMap((item) => [p(productName(item, t), 'Heading2'), p(t(...item.text)), p(t(...item.state))]),
  p(t(...W.facts), 'Heading1'), table(factRows(t), [2700, WIDTH - 2700]),
].join('');
export const letter = (t) => [
  p(t(...W.docTitle), 'Title'), p(t(...W.docMeta), 'Subtitle'),
  p(t(...W.docHeading), 'Heading1'), p(t(...W.docText)),
  p(t(...W.docStep), 'ListNumber'), p(t(...W.docStep2), 'ListNumber'),
  p(t(...W.docHeading), 'Heading1'), p(t(...W.docText)),
  table([['[1]', '[…]'], ['[2]', '[…]']], [2700, WIDTH - 2700], W.table.map((x) => t(...x))),
].join('');
export const release = (t) => [
  p(t(...W.release), 'Subtitle'), p(t(...W.releaseTitle), 'Title'), p(t(...W.releasePlace)),
  p(t(...W.releaseLead)), p(t(...W.releaseBody)), p(t(...W.releaseQuote)),
  p(t(...W.about), 'Heading1'), p(t(...SHORT)),
  p(t(...W.contact), 'Heading1'), p(company.contact_channels.email),
].join('');

/* ---- PowerPoint ------------------------------------------------------------------------------------- */

const PNS = `xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="${REL}" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"`;
const E = 12700; // one point
const [SW, SH] = [12192000, 6858000];
const LEFT = 60 * E;
const FULL = SW - 2 * LEFT;
const GROUP = '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
const xfrm = ([x, y, w, h]) => `<a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm>`;
const background = (id) => `<p:bg><p:bgPr><a:solidFill><a:schemeClr val="${id}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>`;
const paragraphs = (texts, locale) => texts.map((x) => `<a:p><a:r><a:rPr lang="${locale}"/><a:t>${esc(x)}</a:t></a:r></a:p>`).join('');
const picture = (id, rel, box) => `<p:pic><p:nvPicPr><p:cNvPr id="${id}" name="Logo" descr="${site.holdingName}"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr userDrawn="1"/></p:nvPicPr><p:blipFill><a:blip r:embed="${rel}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>${xfrm(box)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>`;
/** A placeholder. Without a box it takes place and style from the layout above it. */
function holder({ id, name, type, idx, box, texts, locale, style = '', anchor }) {
  const ph = `<p:ph${type ? ` type="${type}"` : ''}${idx ? ` idx="${idx}"` : ''}/>`;
  return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${esc(name)}"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr>${ph}</p:nvPr></p:nvSpPr><p:spPr>${box ? xfrm(box) : ''}</p:spPr><p:txBody><a:bodyPr${box ? ' lIns="0" rIns="0"' : ''}${anchor ? ` anchor="${anchor}"` : ''}>${box ? '<a:normAutofit/>' : ''}</a:bodyPr><a:lstStyle>${style}</a:lstStyle>${type === 'sldNum' ? `<a:p><a:fld id="{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}" type="slidenum"><a:rPr lang="${locale}"/><a:t>${texts?.[0] ?? '‹#›'}</a:t></a:fld></a:p>` : paragraphs(texts, locale)}</p:txBody></p:sp>`;
}
const level = (size, scheme, bold = false) => `<a:lvl1pPr marL="0" indent="0"><a:buNone/><a:defRPr sz="${size * 100}"${bold ? ' b="1"' : ' b="0"'}><a:solidFill><a:schemeClr val="${scheme}"/></a:solidFill></a:defRPr></a:lvl1pPr>`;

export function pptx({ title, locale, t, logoLight, logoDark }) {
  const clickTitle = [t(...W.clickTitle)];
  const clickText = [t(...W.clickText)];
  const names = W.layouts.map((x) => t(...x));
  const titleBox = [LEFT, 48 * E, FULL, 62 * E];
  const bodyBox = [LEFT, 130 * E, FULL, 320 * E];
  const half = (FULL - 40 * E) / 2;
  const number = { type: 'sldNum', idx: 12, name: 'Slide number', box: [SW - LEFT - 80 * E, 490 * E, 80 * E, 24 * E] };
  const logoBox = [LEFT, 490 * E, 104 * E, Math.round((104 * E * 32) / 138)];
  const bigLogo = [LEFT, 60 * E, 207 * E, 48 * E];
  const numStyle = (scheme) => `<a:lvl1pPr algn="r"><a:defRPr sz="1200"><a:solidFill><a:schemeClr val="${scheme}"/></a:solidFill></a:defRPr></a:lvl1pPr>`;
  // [type, background, logo, shapes]: title and text sizes of the dark layouts are set here, the rest in the master.
  const layouts = [
    ['title', 'dk2', 'rId3', [
      { type: 'ctrTitle', name: 'Title', box: [LEFT, 190 * E, FULL, 150 * E], texts: clickTitle, style: level(44, 'accent5', true), anchor: 'b' },
      { type: 'subTitle', idx: 1, name: 'Subtitle', box: [LEFT, 352 * E, FULL, 60 * E], texts: clickText, style: level(20, 'accent3') }], bigLogo],
    ['secHead', 'dk2', 'rId3', [
      { type: 'title', name: 'Title', box: [LEFT, 200 * E, FULL, 130 * E], texts: clickTitle, style: level(38, 'accent5', true), anchor: 'ctr' }, { ...number, style: numStyle('accent5') }], logoBox],
    ['obj', null, 'rId2', [
      { type: 'title', name: 'Title', texts: clickTitle }, { idx: 1, name: 'Text', texts: clickText }, number], logoBox],
    ['twoObj', null, 'rId2', [
      { type: 'title', name: 'Title', texts: clickTitle }, { idx: 1, name: 'Text left', box: [LEFT, bodyBox[1], half, bodyBox[3]], texts: clickText }, { idx: 2, name: 'Text right', box: [LEFT + half + 40 * E, bodyBox[1], half, bodyBox[3]], texts: clickText }, number], logoBox],
    ['titleOnly', null, 'rId2', [{ type: 'title', name: 'Title', texts: clickTitle }, number], logoBox],
    ['cust', 'dk2', 'rId3', [
      { type: 'title', name: 'Title', box: [LEFT, 190 * E, FULL, 80 * E], texts: clickTitle, style: level(38, 'accent5', true), anchor: 'b' },
      { type: 'body', idx: 1, name: 'Contact', box: [LEFT, 282 * E, FULL, 130 * E], texts: clickText, style: level(18, 'accent5') }], bigLogo],
  ];
  const tree = (shapes) => `<p:cSld%NAME%>%BG%<p:spTree>${GROUP}${shapes}</p:spTree></p:cSld>`;
  const sheet = (shapes, name, bg) => tree(shapes).replace('%NAME%', () => (name ? ` name="${esc(name)}"` : '')).replace('%BG%', bg ? background(bg) : '');
  const layoutXml = layouts.map(([type, bg, logo, shapes, box], i) => `${XML}<p:sldLayout ${PNS}${type === 'cust' ? ' userDrawn="1"' : ` type="${type}"`} preserve="1">${sheet(shapes.map((s, n) => holder({ id: n + 2, locale, ...s })).join('') + picture(20, logo, box), names[i], bg)}<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`);

  const bullet = (lvl, size, indent) => `<a:lvl${lvl}pPr marL="${indent}" indent="-${18 * E}" algn="l"><a:lnSpc><a:spcPct val="110000"/></a:lnSpc><a:spcBef><a:spcPts val="900"/></a:spcBef><a:buClr><a:schemeClr val="accent1"/></a:buClr><a:buFont typeface="Arial"/><a:buChar char="•"/><a:defRPr sz="${size}00"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl${lvl}pPr>`;
  const master = `${XML}<p:sldMaster ${PNS}>${sheet([
    { type: 'title', name: 'Title', box: titleBox, texts: clickTitle, anchor: 'b' }, { type: 'body', idx: 1, name: 'Text', box: bodyBox, texts: clickText }, { ...number, style: numStyle('tx1') }].map((s, n) => holder({ id: n + 2, locale, ...s })).join(''), '', 'bg1')}<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst>${layouts.map((_, i) => `<p:sldLayoutId id="${2147483649 + i}" r:id="rId${i + 1}"/>`).join('')}</p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr algn="l"><a:lnSpc><a:spcPct val="95000"/></a:lnSpc><a:buNone/><a:defRPr sz="3000" b="1"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mj-lt"/></a:defRPr></a:lvl1pPr></p:titleStyle><p:bodyStyle>${bullet(1, 20, 18 * E)}${bullet(2, 18, 36 * E)}${bullet(3, 16, 54 * E)}</p:bodyStyle><p:otherStyle><a:lvl1pPr><a:defRPr sz="1800"/></a:lvl1pPr></p:otherStyle></p:txStyles></p:sldMaster>`;

  const contact = ['atonota.com', company.contact_channels.email, company.legal_company_name];
  const slides = [
    [1, [['ctrTitle', 0, [t(...W.deckTitle)]], ['subTitle', 1, [t(...W.deckSub)]]]],
    [3, [['title', 0, [t(...W.about)]], ['', 1, LONG.slice(0, 2).map((x) => t(...x))]]],
    [3, [['title', 0, [t(...W.products)]], ['', 1, PRODUCTS.map((x) => `${productName(x, t)}: ${t(...x.state)}`)]]],
    [2, [['title', 0, [t(...W.section)]]]],
    [4, [['title', 0, [t(...W.compare)]], ['', 1, [t(...W.point), t(...W.point2)]], ['', 2, [t(...W.point), t(...W.point2)]]]],
    [6, [['title', 0, [t(...W.thanks)]], ['body', 1, [t(...SENTENCE), ...contact]]]],
  ];
  const slideXml = slides.map(([layout, holders], i) => `${XML}<p:sld ${PNS}>${sheet(holders.map(([type, idx, texts], n) => holder({ id: n + 2, name: type || 'Text', type, idx, texts, locale })).join('') + (layout === 1 || layout === 6 ? '' : holder({ id: 9, name: 'Slide number', type: 'sldNum', idx: 12, texts: [i + 1], locale })))}<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`);

  const P = 'officedocument.presentationml';
  return zip([
    ['[Content_Types].xml', types([['/ppt/presentation.xml', `${P}.presentation.main`], ['/ppt/slideMasters/slideMaster1.xml', `${P}.slideMaster`], ...layouts.map((_, i) => [`/ppt/slideLayouts/slideLayout${i + 1}.xml`, `${P}.slideLayout`]), ...slides.map((_, i) => [`/ppt/slides/slide${i + 1}.xml`, `${P}.slide`]), ['/ppt/theme/theme1.xml', 'officedocument.theme'], ['/ppt/presProps.xml', `${P}.presProps`], ['/docProps/core.xml', 'package.core-properties']])],
    ['_rels/.rels', rootRels('ppt/presentation.xml')],
    ['docProps/core.xml', core(title, locale)],
    ['ppt/presentation.xml', `${XML}<p:presentation ${PNS}><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${slides.map((_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 10}"/>`).join('')}</p:sldIdLst><p:sldSz cx="${SW}" cy="${SH}"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`],
    ['ppt/_rels/presentation.xml.rels', rels([['rId1', 'slideMaster', 'slideMasters/slideMaster1.xml'], ['rId2', 'theme', 'theme/theme1.xml'], ['rId3', 'presProps', 'presProps.xml'], ...slides.map((_, i) => [`rId${i + 10}`, 'slide', `slides/slide${i + 1}.xml`])])],
    ['ppt/presProps.xml', `${XML}<p:presentationPr ${PNS}/>`],
    ['ppt/theme/theme1.xml', theme()],
    ['ppt/slideMasters/slideMaster1.xml', master],
    ['ppt/slideMasters/_rels/slideMaster1.xml.rels', rels([...layouts.map((_, i) => [`rId${i + 1}`, 'slideLayout', `../slideLayouts/slideLayout${i + 1}.xml`]), ['rId20', 'theme', '../theme/theme1.xml']])],
    ...layoutXml.flatMap((xml, i) => [[`ppt/slideLayouts/slideLayout${i + 1}.xml`, xml], [`ppt/slideLayouts/_rels/slideLayout${i + 1}.xml.rels`, rels([['rId1', 'slideMaster', '../slideMasters/slideMaster1.xml'], ['rId2', 'image', '../media/logo-on-light.png'], ['rId3', 'image', '../media/logo-on-dark.png']])]]),
    ...slideXml.flatMap((xml, i) => [[`ppt/slides/slide${i + 1}.xml`, xml], [`ppt/slides/_rels/slide${i + 1}.xml.rels`, rels([['rId1', 'slideLayout', `../slideLayouts/slideLayout${slides[i][0]}.xml`]])]]),
    ['ppt/media/logo-on-light.png', logoLight],
    ['ppt/media/logo-on-dark.png', logoDark],
  ], EDITION);
}
