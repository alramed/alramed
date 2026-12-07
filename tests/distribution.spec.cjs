const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const held=fs.readFileSync('APPROVAL-MATRIX.md','utf8').split('\n')
  .filter(line=>line.includes('| Suspensa |')).map(line=>line.split('|')[1].trim());
test('public files exclude suspended definitions and handlers',()=>{
  expect(held).toHaveLength(20);
  for(const file of ['index.html','sw.js','manifest.webmanifest','icon.svg']){
    const source=fs.readFileSync(file,'utf8');
    for(const title of held) expect(source).not.toContain(title);
    expect(source).not.toMatch(/suspendedCalculators|suspendedTitles|kind==='phoenix'|startsWith\('NEWS2'\)/);
  }
});
test('shell upgrade removes the previous shell and caches only the active catalogue',async({page,browserName})=>{
  test.skip(browserName!=='chromium','Cache migration check on Chromium');
  await page.goto('http://127.0.0.1:4173/icon.svg');
  await page.evaluate(async()=>{
    const old=await caches.open('alramed-shell-v6');
    await old.put(new URL('index.html',location.href),new Response('retired-shell'));
  });
  await page.goto('http://127.0.0.1:4173/');
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
  await expect.poll(()=>page.evaluate(()=>caches.keys())).not.toContain('alramed-shell-v6');
  const html=await page.evaluate(async()=>(await caches.match(new URL('index.html',location.href))).text());
  expect(html).toBe(fs.readFileSync('index.html','utf8'));
  await expect(page.locator('#cards .card')).toHaveCount(52);
});
