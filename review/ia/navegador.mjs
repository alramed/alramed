// Somente perguntas sintéticas contra a instância temporária do piloto.
import {chromium,expect} from '@playwright/test';
import {webModel} from '../../workspace/session.mjs';
const browser=await chromium.launch({channel:'chrome'});
try{
 const page=await browser.newPage();
 await page.goto('http://127.0.0.1:4173/workspace/simulador.html');
 await page.click('#engineSettings > summary');
 await page.click('#engineAlternatives > summary');
 await page.click('#connectOllama');
 await expect(page.locator('#engineStatus')).toContainText('ativo. Inicie',{timeout:95000});
 await page.click('#beginVisit');
 await page.fill('#askPatient','Quando começou?');
 await page.click('.compose button');
 await expect(page.locator('#inVisitStatus')).toContainText('Resposta gerada',{timeout:50000});
 await expect(page.locator('.bubble').last()).toContainText('dez dias');
 console.log('Consulta com Ollama verificada no Chrome.');
 // Verifica o módulo real e o catálogo sem baixar pesos de WebGPU.
 const worker=page.waitForEvent('worker');
 await page.evaluate(()=>{window.testWorker=new Worker('./session.mjs',{type:'module'})});
 const found=await (await worker).evaluate(async id=>{
  const lib=await import('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/lib/index.js');
  return typeof lib.CreateMLCEngine==='function'&&lib.prebuiltAppConfig.model_list.some(m=>m.model_id===id);
 },webModel);
 expect(found).toBe(true);
 console.log('Módulo WebLLM carregado e modelo confirmado no catálogo. Sem execução de WebGPU.');
}finally{await browser.close()}
