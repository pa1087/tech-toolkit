import {test,expect} from '@playwright/test';
const names=['File Metadata Inspector','MIME Sniffer','Base64 File Encoder','Base64 File Decoder','Text File Splitter','Text File Merger','JSON File Viewer','CSV Preview','XML File Viewer','Log File Viewer','Markdown File Preview'];
test('File tools read, inspect, convert and export browser files',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
 await page.locator('[data-cat="Files"]').click();
 for(const name of names){
  const card=page.locator('.card').filter({has:page.getByRole('heading',{name,exact:true})});
  await expect(card,name+' card').toHaveCount(1);await card.getByRole('button').click();
  if(name==='Base64 File Decoder'){await page.locator('#base64Input').fill('SGVsbG8=')}
  else {let content=name==='JSON File Viewer'?'{"hello":"world"}':name==='CSV Preview'?'name,value\\nAda,1':name==='XML File Viewer'?'<root><item>ok</item></root>':name==='Markdown File Preview'?'# Hello\\n**World**':'Hello file toolkit';await page.locator('#fileInput').setInputFiles({name:'sample.'+(name==='JSON File Viewer'?'json':name==='CSV Preview'?'csv':name==='XML File Viewer'?'xml':name==='Markdown File Preview'?'md':'txt'),mimeType:'text/plain',buffer:Buffer.from(content)});}
  await page.locator('#fileRun').click();
  await expect(page.locator('#fileStatus'),name+' status').toContainText('Completed in your browser.');
  if(name==='JSON File Viewer')expect(await page.locator('#fileOut').inputValue()).toContain('"hello"');
  if(name==='Text File Merger')expect(await page.locator('#fileOut').inputValue()).toContain('Merged');
  expect(errors).toEqual([]);await page.locator('#close').click();
 }
});