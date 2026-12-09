import { test, expect } from '@playwright/test';
const names=['Image Resizer','Image Compressor','Image Cropper','Image Converter','Image Rotator','Image Flipper','Image Grayscale','Image Sepia','Image Brightness','Image Contrast','Image Watermarker','Image Border Tool','Image Rounded Corners','Image Thumbnail Maker','Image Aspect Ratio'];
test('Image tools process real browser image files',async({page})=>{
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/S9sAAAAASUVORK5CYII=','base64');
 await page.locator('[data-cat="Images"]').click();
 for(const name of names){
  const card=page.locator('.card').filter({has:page.getByRole('heading',{name,exact:true})});
  await expect(card,name+' card').toHaveCount(1);
  await card.getByRole('button').click();
  await page.locator('#imgFile').setInputFiles({name:'pixel.png',mimeType:'image/png',buffer:png});
  if(name==='Image Cropper'){await page.locator('#x').fill('0');await page.locator('#y').fill('0');await page.locator('#width').fill('1');await page.locator('#height').fill('1')}
  await page.locator('#imgRun').click();
  await expect(page.locator('#imgStatus'),name+' status').toContainText(/Completed in your browser|Original dimensions/,{timeout:15000});
  if(name!=='Image Aspect Ratio')await expect(page.locator('#imgResult img'),name+' output preview').toBeVisible();
  expect(errors,name+' browser errors').toEqual([]);
  await page.locator('#close').click();
 }
});