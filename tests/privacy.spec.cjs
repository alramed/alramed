const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/';
test('CSP matches the application',()=>{
 require('node:child_process').execFileSync(process.execPath,['scripts/update-csp.cjs','--check']);
});
test('synthetic assessment stays local and is discarded on close',async({page})=>{
 const unexpected=[];
 page.on('request',r=>{
  const u=new URL(r.url());
  if(u.origin!==new URL(base).origin||u.search||r.method()!=='GET'||r.postData()||!['/','/index.html','/manifest.webmanifest','/icon.svg','/icon-180.png','/icon-192.png','/icon-512.png','/workspace/anamnese.css','/workspace/anamnese.mjs','/workspace/simulador.html','/workspace/index.html','/workspace/workspace.css','/workspace/workspace.mjs','/workspace/session.mjs','/favicon.ico','/sw.js'].includes(u.pathname))unexpected.push(r.url());
 });
 await page.goto(base);
 await page.locator('#search').fill('PHQ-9');
 await page.locator('#cards .card').filter({has:page.getByRole('heading',{name:'PHQ-9',exact:true})}).getByRole('button',{name:'Abrir calculadora'}).click();
 const fields=page.locator('#criteria select');
 for(let i=0;i<9;i++)await fields.nth(i).selectOption(i===8?'1':'0');
 await page.locator('#confirmed').check();
 await expect(page.locator('#score')).toHaveText('1');
 await page.locator('#close').click();
 await expect(fields).toHaveCount(0);
 await expect(page.locator('#confirmed')).not.toBeChecked();
 for(const id of ['interpretation','risk','score'])await expect(page.locator('#'+id)).toBeEmpty();
 expect(await page.evaluate(()=>[localStorage.length,sessionStorage.length,document.cookie])).toEqual([0,0,'']);
 expect(unexpected).toEqual([]);
});
test('erase only ALRAMED preferences',async({page})=>{
 await page.goto(base);
 await page.evaluate(()=>{
  localStorage.setItem('other','keep');
  localStorage.setItem('alramed-consent-v1',JSON.stringify({theme:true,fav:true}));
  localStorage.setItem('alramed-favorites-v1','["PHQ-9"]');
  localStorage.setItem('alramed-theme','dark');
 });
 await page.reload();
 await expect(page.locator('#theme')).toHaveAttribute('aria-pressed','true');
 await page.locator('#privacyLink').click();
 await page.locator('#clearPreferences').click();
 await expect(page.locator('#theme')).toHaveAttribute('aria-pressed','false');
 expect(await page.evaluate(()=>({...localStorage}))).toEqual({other:'keep','alramed-consent-v1':JSON.stringify({theme:true,fav:true})});
});
test('no optional writes before consent or after refusal',async({page})=>{
 await page.goto(base);
 await expect(page.locator('#consent')).toBeVisible();
 await page.locator('#theme').click();
 await page.locator('#search').fill('PRAM');
 await page.locator('#cards .favorite-star').click();
 expect(await page.evaluate(()=>localStorage.length)).toBe(0);
 await page.locator('#deny').click();
 await page.reload();
 await expect(page.locator('#consent')).toBeHidden();
 await page.locator('#theme').click();
 await page.locator('#search').fill('PRAM');
 await page.locator('#cards .favorite-star').click();
 await page.getByRole('button',{name:'Abrir calculadora'}).click();
 await expect(page.locator('#calculator')).toBeVisible();
 expect(await page.evaluate(()=>Object.keys(localStorage))).toEqual(['alramed-consent-v1']);
});
test('theme only, followed by withdrawal',async({page})=>{
 await page.goto(base);
 await page.locator('#custom').click();
 await expect(page.locator('#allowFav')).not.toBeChecked();
 await page.locator('#allowTheme').check();
 await page.locator('#saveChoice').click();
 await page.locator('#theme').click();
 await page.locator('#search').fill('PRAM');
 await page.locator('#cards .favorite-star').click();
 await page.reload();
 await expect(page.locator('#theme')).toHaveAttribute('aria-pressed','true');
 expect(await page.evaluate(()=>localStorage.getItem('alramed-favorites-v1'))).toBeNull();
 await page.locator('#privacyLink').click();
 await page.locator('#manage').click();
 await expect(page.locator('#allowTheme')).toBeChecked();
 await page.locator('#deny').click();
 expect(await page.evaluate(()=>Object.keys(localStorage))).toEqual(['alramed-consent-v1']);
 await expect(page.locator('#theme')).toHaveAttribute('aria-pressed','false');
});
test('legacy preferences stay inactive until a decision',async({page})=>{
 await page.goto(base);
 await page.evaluate(()=>{
  localStorage.setItem('alramed-theme','dark');
  localStorage.setItem('alramed-favorites-v1','["PRAM"]');
 });
 await page.reload();
 await expect(page.locator('#theme')).toHaveAttribute('aria-pressed','false');
 await page.locator('#deny').click();
 expect(await page.evaluate(()=>Object.keys(localStorage))).toEqual(['alramed-consent-v1']);
});
