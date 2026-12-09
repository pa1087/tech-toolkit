import {test,expect} from '@playwright/test';
test('all 566 catalog entries are marked ready and open a usable workflow',async({page})=>{
 test.setTimeout(240000);
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#total')).toHaveText('566');
 await expect(page.locator('#live')).toHaveText('566');
 const cards=page.locator('#grid .card');
 await expect(cards).toHaveCount(566);
 for(let i=0;i<566;i++){
  const card=cards.nth(i),name=await card.locator('h3').innerText();
  await expect(card.locator('.pill'),name+' readiness').toHaveText('READY TO USE');
  await card.getByRole('button').click();
  await expect(page.locator('#overlay')).toBeVisible();
  const content=await page.locator('#toolUI').innerText();
  expect(content,name+' should open a tool UI').not.toContain('public roadmap');
  expect(content.length,name+' should not open an empty placeholder').toBeGreaterThan(10);
  await page.locator('#close').click();
 }
});