import { test,expect } from '@playwright/test';
import {open} from './helpers';

for (const width of [320,393,768,1440]) {
  test('company choices align with equal clear space at '+width,async({page})=>{
    await page.setViewportSize({width,height:852});
    await open(page,'tr/grup-yapisi');
    await page.evaluate(()=>document.fonts.ready);
    const list=page.locator('.company .options').first();
    const boxes=await list.evaluate(el=>{
      const parent=el.getBoundingClientRect();
      return Array.from(el.querySelectorAll('button'),b=>{
        const r=b.getBoundingClientRect();
        return [r.left-parent.left,parent.right-r.right,r.top,r.width,r.height].map(Math.round);
      });
    });
    expect(boxes).toHaveLength(3);
    for(const y of new Set(boxes.map(b=>b[2]))){
      const row=boxes.filter(b=>b[2]===y);
      // The shared frame keeps the same small room on both sides.
      expect(row[0][0]).toBeGreaterThan(0);
      expect(row[0][0]).toBeLessThanOrEqual(8);
      expect(Math.abs(row.at(-1)![1]-row[0][0])).toBeLessThanOrEqual(1);
      for(const b of row) expect(Math.abs(b[3]-row[0][3])).toBeLessThanOrEqual(1);
    }
    expect(await list.locator('.mark').count()).toBe(0);
  });
}
