const {test,expect}=require('@playwright/test');
const http=require('node:http');
const fs=require('node:fs');
const base='http://127.0.0.1:4173/';
const version=Number(fs.readFileSync('index.html','utf8').match(/name="alramed-version" content="(\d+)"/)[1]);
const cacheName='alramed-shell-v'+version;

test('install guide, prompt cancellation and installed view',async({page})=>{
 await page.setViewportSize({width:320,height:740});
 await page.goto(base);
 await page.locator('#deny').click();
 await page.locator('#jumpInstall').click();
 await page.locator('#pwaHelp').click();
 await expect(page.locator('#installHelp')).toContainText('iPhone ou iPad');
 await page.locator('#pwaHelp').click();
 await page.evaluate(()=>{
  const event=new Event('beforeinstallprompt',{cancelable:true});
  event.prompt=async()=>{};
  event.userChoice=Promise.resolve({outcome:'dismissed'});
  window.dispatchEvent(event);
 });
 await page.locator('#installApp').click();
 await expect(page.locator('#installHelp')).toBeVisible();
 await expect(page.locator('#pwaHelp')).toHaveAttribute('aria-expanded','true');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.evaluate(()=>window.dispatchEvent(new Event('appinstalled')));
 await expect(page.locator('#appTitle')).toHaveText('ALRAMED instalada');
 await expect(page.locator('#installApp')).toBeHidden();
 await expect(page.locator('#pwaHelp')).toBeHidden();
 await expect(page.locator('#installHelp')).toBeHidden();
});

test('detect and recover a missing file before claiming offline readiness',async({page,browserName})=>{
 test.skip(browserName!=='chromium','Chromium cache lifecycle');
 await page.goto(base);
 const status=page.locator('#offlineStatus');
 await expect(status).toContainText('Disponível offline');
 await page.evaluate(async key=>(await caches.open(key)).delete(new URL('icon-192.png',location.href)),cacheName);
 await page.reload();
 await expect(status).toContainText('não confirmado');
 await page.locator('#checkVersion').click();
 await expect(status).toContainText('Disponível offline');
 const paths=await page.evaluate(async key=>(await (await caches.open(key)).keys()).map(req=>new URL(req.url).pathname).sort(),cacheName);
 expect(paths).toEqual(['/icon-180.png','/icon-192.png','/icon-512.png','/icon.svg','/index.html','/manifest.webmanifest','/workspace/anamnese.css','/workspace/anamnese.mjs','/workspace/index.html','/workspace/session.mjs','/workspace/simulador.html','/workspace/workspace.css','/workspace/workspace.mjs']);
});

test('an upgrade preserves a synthetic assessment and serves the new version offline',async({page,context,browserName})=>{
 test.skip(browserName!=='chromium','Chromium worker replacement');
 let build=version;
 const server=http.createServer((req,res)=>{
  const file=new URL(req.url,base).pathname.slice(1)||'index.html';
  if(!['index.html','sw.js','manifest.webmanifest','icon.svg','icon-180.png','icon-192.png','icon-512.png','workspace/anamnese.css','workspace/anamnese.mjs','workspace/simulador.html','workspace/index.html','workspace/workspace.css','workspace/workspace.mjs','workspace/session.mjs'].includes(file)){
   res.writeHead(404);res.end();return;
  }
  res.setHeader('Cache-Control','no-store');
  if(file==='sw.js'){
   res.setHeader('Content-Type','application/javascript');
   res.end(fs.readFileSync(file,'utf8').replace('const VERSION='+version+';','const VERSION='+build+';'));
  }else if(file==='index.html'){
   res.setHeader('Content-Type','text/html; charset=utf-8');
   res.end(fs.readFileSync(file,'utf8').replace('name="alramed-version" content="'+version+'"','name="alramed-version" content="'+build+'"'));
  }else res.end(fs.readFileSync(file));
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
  await expect(page.locator('#offlineStatus')).toContainText('Disponível offline');
  await page.locator('#deny').click();
  await page.locator('#search').fill('Wells');
  await page.locator('#cards .primary').first().click();
  await page.locator('#criteria input').first().check();
  await page.locator('#confirmed').check();
  await expect(page.locator('#score')).toHaveText('3');
  build++;
  await page.locator('#checkVersion').click();
  await expect(page.locator('#appNotice')).toContainText('Nova versão',{timeout:15000});
  await expect(page.locator('#confirmed')).toBeChecked();
  await expect(page.locator('#score')).toHaveText('3');
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('#appVersion')).toHaveText('Versão '+build);
  await expect(page.locator('#offlineStatus')).toContainText('Modo offline');
  await expect(page.locator('#criteria input')).toHaveCount(0);
 }finally{
  await context.setOffline(false);
  server.closeAllConnections();
  await new Promise(resolve=>server.close(resolve));
 }
});
