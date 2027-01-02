// Ensaio isolado com dados fictícios em executor sem GPU física.
// A configuração de renderização abaixo é exclusiva do Chrome de teste.
import {chromium,expect} from '@playwright/test';
const browser=await chromium.launch({channel:'chrome',args:[
 '--enable-unsafe-webgpu','--use-angle=vulkan','--enable-features=Vulkan',
 '--use-vulkan=native','--disable-vulkan-surface','--disable-gpu-watchdog'
]});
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
 await page.click('#engineAlternatives > summary');
 await page.click('#checkGPU');
 await expect(page.locator('#gpuResult')).toContainText('WebGPU disponível',{timeout:16000});
 console.log('Adaptador:',await page.evaluate(async()=>(await navigator.gpu.requestAdapter()).info.description));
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
 console.log('Paciente respondeu via WebGPU com o tempo de evolução previsto.');
}finally{await browser.close()}
