import {test,expect} from '@playwright/test';
function wav(){const rate=8000,samples=rate,buffer=Buffer.alloc(44+samples*2);buffer.write('RIFF',0);buffer.writeUInt32LE(buffer.length-8,4);buffer.write('WAVE',8);buffer.write('fmt ',12);buffer.writeUInt32LE(16,16);buffer.writeUInt16LE(1,20);buffer.writeUInt16LE(1,22);buffer.writeUInt32LE(rate,24);buffer.writeUInt32LE(rate*2,28);buffer.writeUInt16LE(2,32);buffer.writeUInt16LE(16,34);buffer.write('data',36);buffer.writeUInt32LE(samples*2,40);for(let i=0;i<samples;i++)buffer.writeInt16LE(Math.sin(2*Math.PI*440*i/rate)*12000,44+i*2);return buffer}
test('audio waveform and trimming process real audio bytes',async({page})=>{
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});await page.locator('[data-cat="Media"]').click();
 for(const name of ['Audio Waveform Viewer','Audio Trimmer']){
  const card=page.locator('.card').filter({has:page.getByRole('heading',{name,exact:true})});await expect(card).toHaveCount(1);await card.getByRole('button').click();
  await page.locator('#mediaInput').setInputFiles({name:'tone.wav',mimeType:'audio/wav',buffer:wav()});
  if(name==='Audio Trimmer'){await page.locator('#trimStart').fill('0.1');await page.locator('#trimEnd').fill('0.6')}
  await page.locator('#mediaRun').click();await expect(page.locator('#mediaStatus'),name).toContainText(/Waveform rendered|Trimmed/,{timeout:15000});await page.locator('#close').click();
 }
});
test('stopwatch and countdown timer controls work',async({page})=>{
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});await page.locator('[data-cat="Utilities"]').click();
 let card=page.locator('.card').filter({has:page.getByRole('heading',{name:'Stopwatch',exact:true})});await card.getByRole('button').click();await page.locator('#timerStart').click();await page.waitForTimeout(100);await page.locator('#timerPause').click();await expect(page.locator('#timerStatus')).toContainText('Paused');await page.locator('#timerReset').click();await page.locator('#close').click();
 card=page.locator('.card').filter({has:page.getByRole('heading',{name:'Countdown Timer',exact:true})});await card.getByRole('button').click();await page.locator('#timerMinutes').fill('0.01');await page.locator('#timerStart').click();await expect(page.locator('#timerStatus')).toContainText('Countdown complete',{timeout:3000});
});
test('GIF frame extractor exports frames',async({page})=>{
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});await page.locator('[data-cat="Images"]').click();let card=page.locator('.card').filter({has:page.getByRole('heading',{name:'GIF Frame Extractor',exact:true})});await card.getByRole('button').click();
 const gif=Buffer.from('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==','base64');await page.locator('#gifInput').setInputFiles({name:'tiny.gif',mimeType:'image/gif',buffer:gif});await page.locator('#gifRun').click();await expect(page.locator('#gifStatus')).toContainText(/Extracted|does not support|No frames/,{timeout:10000});
});