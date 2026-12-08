const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/';
test('CSP matches the application',()=>{
 require('node:child_process').execFileSync(process.execPath,['scripts/update-csp.cjs','--check']);
});
test('synthetic assessment stays local and is discarded on close',async({page})=>{
 const unexpected=[];
 page.on('request',r=>{
  const u=new URL(r.url());
  if(u.origin!==new URL(base).origin||u.search||r.method()!=='GET'||r.postData()||!['/','/index.html','/manifest.webmanifest','/icon.svg','/favicon.ico','/sw.js'].includes(u.pathname))unexpected.push(r.url());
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
  localStorage.setItem('alramed-favorites-v1','["PHQ-9"]');
  localStorage.setItem('alramed-theme','dark');
 });
 await page.reload();
 await expect(page.locator('#theme')).toHaveAttribute('aria-pressed','true');
 await page.locator('#privacyLink').click();
 await page.locator('#clearPreferences').click();
 await expect(page.locator('#theme')).toHaveAttribute('aria-pressed','false');
 expect(await page.evaluate(()=>({...localStorage}))).toEqual({other:'keep'});
});
