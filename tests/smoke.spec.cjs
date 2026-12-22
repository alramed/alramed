const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/';
async function open(page,name){await page.locator('#search').fill(name);await page.locator('#cards .card').filter({has:page.getByRole('heading',{name,exact:true})}).getByRole('button',{name:'Abrir calculadora'}).click()}
test.beforeEach(async({page})=>{await page.goto(base)});
test('catalogue initializes without errors',async({context})=>{const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base);await expect(page.locator('#cards .card')).not.toHaveCount(0);expect(errors).toEqual([])});
for(const [q,expected] of [['asma','PRAM'],['wels','Wells'],['sepse','qSOFA'],['pneumonia','CURB-65']])test('search '+q,async({page})=>{await page.locator('#search').fill(q);await expect(page.locator('#cards')).toContainText(expected)});
test('no results',async({page})=>{await page.locator('#search').fill('zzzzzzzzzz');await expect(page.locator('#empty')).toBeVisible()});
test('favorites persist and remove',async({page})=>{await page.locator('#accept').click();await page.locator('#search').fill('PRAM');await page.locator('#cards .favorite-star').click();await page.reload();await page.locator('#favoriteTools').click();await expect(page.locator('#cards .card')).toHaveCount(1);await expect(page.locator('#cards')).toContainText('PRAM');await page.locator('#cards .favorite-star').click();await expect(page.locator('#cards .card')).toHaveCount(0)});
test('theme persists',async({page})=>{await page.locator('#accept').click();await page.locator('#theme').click();const dark=await page.locator('body').evaluate(e=>e.classList.contains('dark'));await page.reload();expect(await page.locator('body').evaluate(e=>e.classList.contains('dark'))).toBe(dark)});
test('specialty filter',async({page})=>{await page.locator('#categories [data-specialty="Pediatria"]').click();await expect(page.locator('#catalogTitle')).toHaveText('Pediatria');await expect(page.locator('#cards')).toContainText('PRAM')});
for(const [values,total,risk] of [[[0,0,0,0,0],0,'Leve'],[[1,2,0,0,0],3,'Leve'],[[2,2,0,0,0],4,'Moderada'],[[2,2,2,1,0],7,'Moderada'],[[2,2,2,2,0],8,'Grave'],[[2,2,2,3,3],12,'Grave']])test('PRAM '+total,async({page})=>{await open(page,'PRAM — Asma pediátrica');const fields=page.locator('#criteria select');for(let i=0;i<values.length;i++)await fields.nth(i).selectOption(String(values[i]));await page.locator('#confirmed').check();await expect(page.locator('#score')).toHaveText(String(total));await expect(page.locator('#risk')).toHaveText(risk);await page.getByRole('button',{name:'Limpar avaliação'}).click();await expect(page.locator('#risk')).toHaveText('Avaliação incompleta');await expect(fields.first()).toHaveValue('')});
test('PRAM incomplete cannot classify',async({page})=>{await open(page,'PRAM — Asma pediátrica');await page.locator('#confirmed').check();await expect(page.locator('#risk')).toHaveText('Avaliação incompleta')});
test('qSOFA boundaries',async({page})=>{await open(page,'qSOFA');const fields=page.locator('#criteria select');for(let i=0;i<3;i++)await fields.nth(i).selectOption(i<2?'1':'0');await page.locator('#confirmed').check();await expect(page.locator('#score')).toHaveText('2');await expect(page.locator('#risk')).toContainText('maior risco');await fields.nth(0).selectOption('0');await expect(page.locator('#risk')).toHaveText('Avaliação incompleta')});
test('offline shell and search',async({page,context,browserName})=>{if(browserName==='webkit'){const http=require('node:http'),fs=require('node:fs'),path=require('node:path');let unavailable=false;const server=http.createServer((req,res)=>{if(unavailable){res.destroy();return}const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';const mime={
 'index.html':'text/html; charset=utf-8',
 'sw.js':'application/javascript',
 'manifest.webmanifest':'application/manifest+json',
 'icon.svg':'image/svg+xml',
 'icon-180.png':'image/png','icon-192.png':'image/png','icon-512.png':'image/png',
 'workspace/simulador.html':'text/html; charset=utf-8',
 'workspace/anamnese.mjs':'application/javascript',
 'workspace/anamnese.css':'text/css; charset=utf-8',
 'workspace/index.html':'text/html; charset=utf-8',
 'workspace/workspace.css':'text/css; charset=utf-8',
 'workspace/workspace.mjs':'application/javascript',
 'workspace/session.mjs':'application/javascript'
};
if(!Object.hasOwn(mime,name)){res.writeHead(404);res.end();return}
res.setHeader('Content-Type',mime[name]);
res.end(fs.readFileSync(path.join(process.cwd(),name)))});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));try{const url='http://127.0.0.1:'+server.address().port+'/';await page.goto(url);await expect(page.locator('#offlineStatus')).toContainText('Disponível offline',{timeout:30000});await page.waitForFunction(()=>!!navigator.serviceWorker.controller);unavailable=true;await page.goto(url+'index.html');await page.locator('#search').fill('asma');await expect(page.locator('#cards')).toContainText('PRAM');return}finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve))}}await expect(page.locator('#offlineStatus')).toContainText('Disponível offline',{timeout:30000});await page.evaluate(()=>navigator.serviceWorker.ready);await page.reload();await page.waitForFunction(()=>!!navigator.serviceWorker.controller);await context.setOffline(true);try{await page.reload();await page.locator('#search').fill('asma');await expect(page.locator('#cards')).toContainText('PRAM')}finally{await context.setOffline(false)}});
