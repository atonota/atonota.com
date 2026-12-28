import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HEADER_NAV, FOOTER_COLUMNS, SITEMAP_GROUPS, LOCALE_CODES, registryPath} from '../src/lib/registry.mjs';
import {readRawRecords} from '../src/lib/raw-records.mjs';

const pages = ['group','stewardship','work','capital','developments','ecosystem','cases','sectors','media','founders','product_status'];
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
test('Press centre provides vector, raster and archive downloads',()=>{
  for(const ext of ['svg','png','zip']) assert.ok(readFileSync('public/brand/atonota'+(ext==='zip'?'-kit':'')+'.'+ext).length>300);
});
