import {test,expect} from '@playwright/test';
const cases=[
['JSON Minifier','{"b":2,"a":1}','{"b":2,"a":1}'],
['JSON Escape/Unescape','hello "world"',''],
['Markdown TOC Generator','# Intro\n## Details','[Intro]'],
['HTML Tag Stripper','<p>Hello</p>','Hello'],
['CSS Unit Converter','16px to rem','1rem'],
['Sentence Counter','Hello. How are you?','2'],
['Paragraph Counter','one\n\ntwo','2'],
['Character Replacer','banana','b'],
['Text Prefix Suffix','one\ntwo','one'],
['CSV to TSV','a,b\n1,2','a\tb'],
['TSV to JSON','a\tb\n1\t2','"a"'],
['JSON to TSV','[{"a":1,"b":2}]','a\tb'],
['JSON Object Key Sorter','{"b":2,"a":1}','"a"'],
['SHA-384 Hash','hello',''],
['Base32 Encoder','hello','NBSWY3DP'],
['Base32 Decoder','NBSWY3DP','hello'],
['Image Dimension Calculator','1920,1080','1920'],
['SVG Data URL Encoder','<svg></svg>','data:image/svg+xml'],
['Image Palette Report','#ffffff #000000','#ffffff'],
['Image File Size Calculator','1024','1.02 KB'],
['Color Mix Calculator','#000000 #ffffff','#808080'],
['CSS Aspect Ratio Generator','16,9','aspect-ratio'],
['CSS Filter Generator','sample','filter:'],
['Byte to Human Size','1024','1.02 KB'],
['MIME Type Checker','photo.png','image/png'],
['File Extension Normalizer','My File.JPG','my_file.jpg'],
['Date Difference Calculator','2026-01-01,2026-01-03','2'],
['Days Between Dates','2026-01-01,2026-01-03','2'],
['Time Duration Converter','3600','3600'],
['Percentage of Number','200,10','20'],
['Profit Calculator','1000,600','400'],
['Cost Per Unit Calculator','100,4','25'],
['Margin Calculator','1000,600','40'],
['Caption Hashtag Formatter','Hello #World #Tech','#world'],
['Character Limit Checker','hello','characters'],
['CTA Generator','toolkit','Save this'],
['SRT Duration Calculator','1\n00:00:00,000 --> 00:00:02,000\nHello','2.000'],
['Subtitle Line Counter','1\n00:00:00,000 --> 00:00:02,000\nHello','subtitleBlocks'],
['Video Storage Calculator','10,3600','4500000000'],
['Resume Bullet Metrics','Improved uptime','quantify impact'],
['Interview STAR Formatter','Improved service reliability','SITUATION'],
['Skill Gap Prioritizer','Kubernetes\nTerraform','Kubernetes']
];
test('all additional 42 utilities produce real output',async({page})=>{
 test.setTimeout(120000);
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
 await page.locator('[data-cat="All"]').click();
 for(const [name,input,expected] of cases){
  const card=page.locator('.card').filter({has:page.getByRole('heading',{name,exact:true})});
  await expect(card,name+' catalog card').toHaveCount(1);await card.getByRole('button').click();
  await page.locator('#a42In').fill(input);
  if(name==='Character Replacer'){await page.locator('#a42Opts input').nth(0).fill('a');await page.locator('#a42Opts input').nth(1).fill('b')}
  await page.locator('#a42Run').click();
  await expect(page.locator('#a42Status'),name+' execution').toContainText('Completed in your browser.');
  const output=await page.locator('#a42Out').inputValue();if(expected)expect(output,name+' output').toContain(expected);
  await page.locator('#close').click();
 }
});