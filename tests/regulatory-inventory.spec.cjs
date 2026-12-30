const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
test('regulatory triage covers the entire active catalogue exactly once',()=>{
  const html=fs.readFileSync('index.html','utf8');
  const data=JSON.parse(html.split('const data=')[1].split('\n];')[0]+']');
  const rows=fs.readFileSync('REGULATORY-MATRIX.md','utf8').split('\n')
    .filter(line=>/^\| .*? \| [ABC] \|/.test(line))
    .map(line=>line.split('|').slice(1,-1).map(v=>v.trim()));
  expect(rows.map(r=>r[0]).sort()).toEqual(data.map(d=>d.title).sort());
  for(const row of rows){
    expect(row).toHaveLength(4);
    expect(row.every(Boolean)).toBe(true);
  }
});

test('fonte, método e uso educacional em cada ferramenta do catálogo',async({page})=>{
 const matrix=fs.readFileSync('REGULATORY-MATRIX.md','utf8');
 await page.setViewportSize({width:320,height:730});
 await page.goto('http://127.0.0.1:4173/');
 await page.click('#deny');
 const entries=await page.evaluate(()=>data.map(d=>{
  openCalc(d);
  const source=$('methodSource');
  $('methodDetails').open=true;
  return {title:d.title,ref:d.ref,source:d.source,matched:source.getAttribute('href')===d.ref&&source.textContent.includes(d.source)&&
   $('reference').querySelector('a').getAttribute('href')===d.ref&&!!$('methodBody').textContent.trim()&&
   document.querySelector('.studyScope').textContent.includes('fictícios')&&source.getBoundingClientRect().width>0&&
   document.documentElement.scrollWidth<=innerWidth};
 }));
 for(const item of entries){
  expect(item.matched,item.title).toBe(true);
  const row=matrix.split('\n').find(line=>line.startsWith('| '+item.title+' | '));
  expect(row).toContain('['+item.source+']('+item.ref+')');
 }
});
test('PERC não recomenda dispensar investigação e limpa a memória de cálculo',async({page})=>{
 await page.goto('http://127.0.0.1:4173/');
 await page.click('#deny');
 await page.evaluate(()=>openCalc(data.find(d=>d.kind==='perc')));
 await page.check('#confirmed');
 await expect(page.locator('#risk')).toHaveText('PERC negativo');
 await expect(page.locator('#interpretation')).not.toContainText('pode dispensar');
 await expect(page.locator('#interpretation')).toContainText('0 de 8');
 await page.click('#methodDetails summary');
 await expect(page.locator('#decomposition')).toHaveText(/0 = 0/);
 await page.locator('#criteria input').first().check();
 await expect(page.locator('#decomposition')).toBeEmpty();
 await page.check('#confirmed');
 await expect(page.locator('#interpretation')).toContainText('1 de 8');
 const copied=await page.evaluate(()=>resultText());
 expect(copied).toContain('Kline');
 expect(copied).toContain('Sem uso assistencial');
});
