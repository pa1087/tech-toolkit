import {test,expect} from '@playwright/test';
test('all 566 catalog entries are marked ready and open a usable workflow',async({page})=>{
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
 const result=await page.evaluate(()=>{
  const cards=[...document.querySelectorAll('#grid .card')],failures=[];
  for(const card of cards){
   const name=card.querySelector('h3')?.textContent||'unknown',badge=card.querySelector('.pill')?.textContent||'',button=card.querySelector('button');
   if(badge!=="READY TO USE")failures.push(name+": not marked ready");
   if(!button){failures.push(name+": no open action");continue}
   button.click();
   const overlay=document.querySelector('#overlay'),ui=document.querySelector('#toolUI'),content=ui?.innerText||"";
   if(overlay?.hidden)failures.push(name+": modal did not open");
   if(content.includes("public roadmap"))failures.push(name+": roadmap placeholder opened");
   if(content.trim().length<10)failures.push(name+": empty tool interface");
   document.querySelector('#close')?.click();
  }
  return {count:cards.length,total:document.querySelector('#total')?.textContent,ready:document.querySelector('#live')?.textContent,failures};
 });
 expect(result.count).toBe(566);expect(result.total).toBe('566');expect(result.ready).toBe('566');expect(result.failures).toEqual([]);
});