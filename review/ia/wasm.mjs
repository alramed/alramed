// Ensaio isolado com dados fictícios em executor sem GPU física.
// Usa o modelo real no processador. A instrumentação só exibe falhas no ensaio sintético.
import {chromium,expect} from '@playwright/test';
const browser=await chromium.launch({channel:'chrome'});
try{
 const page=await browser.newPage();
 page.on('requestfailed',request=>console.log('Falha de rede',new URL(request.url()).hostname,request.failure()?.errorText));
 page.on('response',response=>{
  if(response.status()>=400)console.log('HTTP',response.status(),new URL(response.url()).hostname);
 });
 page.on('console',message=>{
  if(message.type()==='error')console.log(message.text().split('?')[0].slice(0,240));
 });
 await page.goto('http://127.0.0.1:4173/workspace/simulador.html');
 await page.click('#engineSettings > summary');
 await page.route('**/workspace/session.mjs',async route=>{
  const response=await route.fetch();
  const body=(await response.text()).replace('catch(error){self.postMessage','catch(error){console.error(String(error));self.postMessage');
  await route.fulfill({response,body});
 });
 await page.selectOption('#modelSize','light');
 await page.evaluate(()=>{
  const status=document.querySelector('#engineStatus');
  new MutationObserver(()=>{
   if(!status.textContent.includes('%')&&!status.textContent.includes('Aguardando'))console.log('Etapa:',status.textContent);
  }).observe(status,{childList:true});
 });
 page.on('console',msg=>{if(msg.text().startsWith('Etapa:'))console.log(msg.text())});
 await page.click('#connectBrowser');
 const status=page.locator('#engineStatus');
 await expect(status).toHaveText(/ativo\. Inicie|Modo padrão ativo|indisponível/,{timeout:1100000});
 console.log(await status.textContent());
 await expect(status).toContainText('ativo. Inicie');
 await page.click('#beginVisit');
 await page.fill('#askPatient','Quando começou?');
 await page.click('.compose button');
 await expect(page.locator('#inVisitStatus')).toContainText('Resposta gerada',{timeout:190000});
 await expect(page.locator('.bubble').last()).toContainText('dez dias');
 console.log('Paciente respondeu via WebAssembly com o tempo de evolução previsto.');
}finally{await browser.close()}
