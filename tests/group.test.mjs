import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HEADER_NAV, FOOTER_COLUMNS, SITEMAP_GROUPS, LOCALE_CODES, registryPath} from '../src/lib/registry.mjs';
import {readRawRecords} from '../src/lib/raw-records.mjs';
import {LONG, PLANS} from '../src/data/brand.mjs';
import {translator} from '../src/i18n/pick.mjs';

const pages = ['group','stewardship','work','capital','developments','ecosystem','cases','sectors','media','brand','founders','product_status'];
test('Group, technology, investment and media have direct routes in all three languages', () => {
  const {pages: records}=readRawRecords();
  for(const id of pages){
    for(const groups of [HEADER_NAV, FOOTER_COLUMNS, SITEMAP_GROUPS]) {
      assert.equal(groups.flatMap(g=>g.pages??[g.page]).filter(key=>key===id).length,1,id);
    }
    for(const locale of LOCALE_CODES){
      assert.ok(registryPath(id,locale));
      assert.equal(records.find(record=>record.id===id)?.translations[locale].status,'published',id);
    }
  }
});
test('The brand page provides vector, raster and archive downloads',()=>{
  for(const ext of ['svg','png','zip']) assert.ok(readFileSync('public/brand/atonota'+(ext==='zip'?'-kit':'')+'.'+ext).length>300);
});

test('The press answers repeat the shared facts on the investment and on the plans',()=>{
  const {translations}=readRawRecords().pages.find(record=>record.id==='media');
  for(const locale of LOCALE_CODES){
    const {texts}=translations[locale];
    assert.equal(texts.q_link.text,translator(locale)(...LONG[2]),locale);
    assert.ok(texts.q_plans.title.includes(String(PLANS.products))&&texts.q_plans.text.includes(String(PLANS.products)),locale);
  }
});
