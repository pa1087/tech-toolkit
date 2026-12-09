import {test,expect} from '@playwright/test';
test('advanced image tools execute browser workflows',async({page})=>{
 test.setTimeout(120000);
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
 const pngData=await page.evaluate(()=>{let c=document.createElement('canvas');c.width=20;c.height=20;let x=c.getContext('2d');x.fillStyle='#336699';x.fillRect(0,0,20,20);x.clearRect(0,0,2,2);return c.toDataURL('image/png').split(',')[1]});
 const png=Buffer.from(pngData,'base64'),svg=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><rect width="20" height="20" fill="#336699"/></svg>');
 await page.locator('[data-cat="Images"]').click();
 const cases=['Image to Base64','Image Metadata Viewer','EXIF Viewer','Image Color Picker','Palette Extractor','Favicon Generator','SVG Optimizer','SVG to PNG','PNG to SVG Trace Guide','JPG to PNG','PNG to JPG','WebP Converter','Image Blur Tool','Image Pixelator','Social Image Sizer','Open Graph Image Preview','Transparent PNG Checker'];
 for(const name of cases){
  const card=page.locator('.card').filter({has:page.getByRole('heading',{name,exact:true})});await expect(card).toHaveCount(1);await card.getByRole('button').click();
  const file=name==='SVG Optimizer'||name==='SVG to PNG'?{name:'sample.svg',mimeType:'image/svg+xml',buffer:svg}:{name:'sample.png',mimeType:'image/png',buffer:png};
  await page.locator('#mediaFiles').setInputFiles(file);
  if(name==='Open Graph Image Preview'){await page.locator('#title').fill('Toolkit');await page.locator('#description').fill('Preview')}
  await page.locator('#mediaRun').click();
  await expect(page.locator('#mediaStatus'),name).toContainText(/extracted|preview|converted|created|encoded|transparency|Transparency|Image metadata|Basic EXIF|SVG|completed/i);
  await page.locator('#close').click();
 }
 await page.locator('[data-cat="Images"]').click();
 const base64Card=page.locator('.card').filter({has:page.getByRole('heading',{name:'Base64 to Image',exact:true})});await base64Card.getByRole('button').click();
 await page.locator('#mediaText').fill('data:image/png;base64,'+pngData);await page.locator('#mediaRun').click();await expect(page.locator('#mediaStatus')).toContainText('decoded');await page.locator('#close').click();
 for(const name of ['Image Comparison','Image Contact Sheet']){
  await page.locator('[data-cat="Images"]').click();const card=page.locator('.card').filter({has:page.getByRole('heading',{name,exact:true})});await card.getByRole('button').click();
  await page.locator('#mediaFiles').setInputFiles([{name:'one.png',mimeType:'image/png',buffer:png},{name:'two.png',mimeType:'image/png',buffer:png}]);await page.locator('#mediaRun').click();await expect(page.locator('#mediaStatus')).toContainText(/comparison|Contact sheet/);await page.locator('#close').click();
 }
});
test('QR and barcode tools render downloadable graphics',async({page})=>{
 test.setTimeout(60000);await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});await page.locator('[data-cat="Images"]').click();
 for(const name of ['QR Code Image','Barcode Image']){
  const card=page.locator('.card').filter({has:page.getByRole('heading',{name,exact:true})});await card.getByRole('button').click();await page.locator('#mediaText').fill(name==='QR Code Image'?'https://example.com':'1234567890');await page.locator('#mediaRun').click();await expect(page.locator('#mediaStatus'),name).toContainText(/generated/i,{timeout:30000});await page.locator('#close').click();
 }
});