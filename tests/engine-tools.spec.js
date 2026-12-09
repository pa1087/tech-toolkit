import {test,expect} from '@playwright/test';
const cases=[
['Developer','SQL Minifier','select * from users where id = 1;','select*from users where id=1;'],
['Developer','JSON to YAML','{"name":"Ada","active":true}','name:'],
['Developer','JSON Schema Generator','{"name":"Ada","age":37}','"$schema"'],
['Developer','IP Address Parser','192.168.1.10','private'],
['Developer','Chmod Calculator','755','rwx'],
['Data','JSON to CSV','[{"name":"Ada","age":37}]','name,age'],
['Data','Data Profiler','name,age\\nAda,37','rowCount'],
['Data','TSV to CSV','a\\tb\\n1\\t2','a,b'],\n['Data','CSV Merger','a,b\\n1,2','1,2'],\n['Data','JSON Schema Validator','{\"name\":\"Ada\"}','Valid against'],\n['Data','XML to JSON','<root><name>Ada</name></root>','Ada'],\n['Data','JSON to XML','{\"name\":\"Ada\"}','<name>Ada</name>'],
['Security','Password Strength Checker','CorrectHorse!23','entropyBits'],
['Security','Hex Encoder','hello','68656c6c6f'],
['Utilities','Loan Payment Calculator','200000,6,30',''],
['Business','Break Even Calculator','1000,50,20','units'],
['Social','UTM Link Builder','https://example.com','utm_source'],
['Career','ATS Plain Text Preview','Senior DevOps Engineer','Senior DevOps Engineer']
];
test('Implemented text and data utilities execute',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
 for(const [category,name,input,expected] of cases){
  await page.locator('[data-cat="'+category+'"]').click();
  const card=page.locator('.card').filter({has:page.getByRole('heading',{name,exact:true})});
  await expect(card,name+' card').toHaveCount(1);await card.getByRole('button').click();
  await page.locator('#tt-in').fill(input);if(name==='CSV Merger')await page.locator('#tt-opt input').fill('a,b\\n3,4');if(name==='JSON Schema Validator')await page.locator('#tt-opt input').fill('{\"type\":\"object\",\"required\":[\"name\"]}');if(name==='UTM Link Builder')await page.locator('#tt-opt input').first().fill('google');await page.locator('#tt-run').click();
  await expect(page.locator('#tt-status'),name+' completion').toContainText('Completed in your browser.');
  if(expected)expect(await page.locator('#tt-out').inputValue(),name+' output').toContain(expected);
  expect(errors).toEqual([]);await page.locator('#close').click();
 }
});