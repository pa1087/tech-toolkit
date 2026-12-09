import { test, expect } from '@playwright/test';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const names = [
'PDF Merger','PDF Splitter','PDF Compressor','PDF Page Extractor','PDF Page Rotator',
'PDF Metadata Viewer','PDF to Images','Images to PDF','PDF Text Extractor','PDF Page Counter',
'PDF Password Status','PDF Form Filler Guide','PDF Cropper','PDF Watermark','PDF Page Numberer',
'PDF Preview','PDF to PNG','PDF to JPG','PDF Image Extractor','PDF Bookmark Inspector',
'PDF Size Estimator','PDF/A Checker','PDF Signature Inspector','PDF Orientation Fixer',
'PDF Page Reorder','PDF Blank Page Finder','PDF Text Search','PDF Redaction Guide','PDF Compare',
'PDF Info Viewer','PDF Linearization Checker','PDF Font Inspector','PDF Color Inspector',
'PDF Margin Checker','PDF Split by Range','PDF Rotate Pages','PDF Page Labels','PDF to Text',
'PDF Metadata Cleaner','PDF Print Prep'
];

async function makePdf(label) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (let i=0;i<3;i++) {
    const p=doc.addPage([612,792]);
    p.drawText(label+' fixture page '+(i+1),{x:60,y:700,size:18,font,color:rgb(0,0,0)});
  }
  doc.setTitle(label+' test fixture');
  doc.setAuthor('Tech Toolkit test');
  return await doc.save();
}
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/S9sAAAAASUVORK5CYII=','base64');

test('PDF tools open and execute their advertised browser workflow', async ({ page }) => {
  const errors=[];
  page.on('pageerror', e=>errors.push({kind:'pageerror',name:e.name,message:e.message,stack:e.stack,keys:Object.getOwnPropertyNames(e)}));
  page.on('console', msg=>{if(msg.type()==='error')errors.push({kind:'console',text:msg.text(),location:msg.location()});});
  page.on('requestfailed', req=>errors.push({kind:'requestfailed',url:req.url(),failure:req.failure()}));
  await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
  await page.locator('[data-cat="PDF"]').click();
  const pdf=await makePdf('first');
  const pdf2=await makePdf('second');
  for (const name of names) {
    const card=page.locator('.card').filter({has:page.getByRole('heading',{name,exact:true})});
    await expect(card, name+' catalog card').toHaveCount(1);
    await card.getByRole('button').click();
    const fileInput=page.locator('#pdfFiles');
    if (name==='Images to PDF') {
      await fileInput.setInputFiles([{name:'pixel.png',mimeType:'image/png',buffer:png}]);
    } else if (name==='PDF Merger'||name==='PDF Compare') {
      await fileInput.setInputFiles([
        {name:'first.pdf',mimeType:'application/pdf',buffer:Buffer.from(pdf)},
        {name:'second.pdf',mimeType:'application/pdf',buffer:Buffer.from(pdf2)}
      ]);
    } else {
      await fileInput.setInputFiles({name:'first.pdf',mimeType:'application/pdf',buffer:Buffer.from(pdf)});
    }
    if (name==='PDF Page Reorder') await page.locator('#pages').fill('3,2,1');
    if (name==='PDF Text Search') await page.locator('#phrase').fill('fixture');
    if (name==='PDF Page Rotator'||name==='PDF Rotate Pages'||name==='PDF Orientation Fixer') await page.locator('#pages').fill('');
    await page.locator('#pdfRun').click();
    await expect(page.locator('#pdfStatus'),name+' completion status').not.toHaveText(/Loading PDF tools|^$/,{timeout:30000});
    const status=await page.locator('#pdfStatus').innerText();
    expect(status, name+' must not show a runtime error').toContain('Completed in your browser.');
    if (errors.length) throw new Error(name+' browser diagnostics:\\n'+JSON.stringify(errors,null,2));
    await page.locator('#pdfClear').click();
    await page.locator('#close').click();
  }
});
