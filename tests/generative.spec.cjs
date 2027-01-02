const {test,expect}=require('@playwright/test');
const url='http://127.0.0.1:4173/workspace/simulador.html';
const endpoint='http://127.0.0.1:11434/api/chat';
const valid=schema=>Object.fromEntries(Object.entries(schema.properties).map(([key,value])=>[key,value.enum[0]]));
const ask=async(page,q)=>{
 await page.fill('#askPatient',q);
 await page.click('.compose button');
};
async function ollama(page,answer){
 const requests=[];
 await page.route(endpoint,async route=>{
  const headers={'access-control-allow-origin':'http://127.0.0.1:4173','access-control-allow-methods':'POST','access-control-allow-headers':'content-type'};
  if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers});
  const body=route.request().postDataJSON();
  requests.push(body);
  const result=answer(body,requests.length);
  await route.fulfill({headers,json:{message:{content:JSON.stringify(result)}}});
 });
 await page.goto(url);
 await page.click('#engineSettings > summary');
 await page.click('#engineAlternatives > summary');
 expect(requests).toHaveLength(0);
 await page.click('#connectOllama');
 return requests;
}
test('Ollama optativo valida o modelo e gera fala sem compartilhar notas',async({page})=>{
 const calls=await ollama(page,b=>valid(b.format));
 await expect(page.locator('#engineStatus')).toContainText('ativo. Inicie');
 await page.click('#beginVisit');
 await ask(page,'Quando começou?');
 await expect(page.locator('#inVisitStatus')).toContainText('Resposta gerada');
 await expect(page.locator('.bubble').last()).toContainText('dez dias');
 await page.click('#visit > .primary');
 await page.click('#visit > .primary');
 await page.getByLabel('Conduta proposta').fill('NUNCA_ENVIAR_432');
 await page.click('#visit > .primary');
 expect(calls).toHaveLength(2);
 expect(calls[1].model).toBe('qwen2.5:1.5b');
 expect(JSON.stringify(calls)).not.toContain('NUNCA_ENVIAR_432');
 expect(JSON.stringify(calls[1])).toContain('Quando começou?');
});
test('recusa fala adulterada e mantém a entrevista no roteiro',async({page})=>{
 await ollama(page,(b,n)=>n===1?valid(b.format):{...valid(b.format),parte0:'FATO_INVENTADO'});
 await expect(page.locator('#engineStatus')).toContainText('ativo. Inicie');
 await page.click('#beginVisit');
 await ask(page,'Quando começou?');
 await expect(page.locator('#inVisitStatus')).toContainText('Usando o roteiro');
 await expect(page.locator('.conversation')).toContainText('Há dez dias');
 await expect(page.locator('body')).not.toContainText('FATO_INVENTADO');
 await page.click('#stopInVisit');
 await expect(page.locator('#inVisitStatus')).toContainText('Modo padrão');
});
test('falha na ativação não bloqueia o modo padrão',async({page})=>{
 await ollama(page,()=>({}));
 await expect(page.locator('#engineStatus')).toContainText('Falha no teste');
 await page.click('#beginVisit');
 await ask(page,'Quando começou?');
 await expect(page.locator('.conversation')).toContainText('Há dez dias');
});
test('worker WebLLM liga, escolhe tema, gera e encerra sem CDN real',async({page})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,'gpu',{value:{requestAdapter:async()=>({})}});
  window.Worker=class{
   postMessage(data){
    if(data.type==='load')return this.onmessage({data:{ready:true}});
    const answer=Object.fromEntries(Object.entries(data.schema.properties).map(([key,value])=>[key,key==='tema'?1:value.enum[0]]));
    this.onmessage({data:{content:JSON.stringify(answer)}});
   }
   terminate(){window.closedEngine=true}
  };
 });
 await page.goto(url);
 await page.click('#engineSettings > summary');
 await page.click('#engineAlternatives > summary');
 await page.click('#connectBrowser');
 await expect(page.locator('#engineStatus')).toContainText('ativo. Inicie');
 await page.click('#beginVisit');
 await ask(page,'E o início desse quadro, como se deu?');
 await expect(page.locator('.conversation')).toContainText('dez dias');
 await page.click('#stopInVisit');
 expect(await page.evaluate(()=>window.closedEngine)).toBe(true);
});
test('worker real executa o adaptador com módulo substituto, sem baixar pesos',async({page,browserName})=>{
 test.skip(browserName!=='chromium','Interceptação de módulo em worker dedicada ao Chromium');
 await page.addInitScript(()=>Object.defineProperty(navigator,'gpu',{value:{requestAdapter:async()=>({})}}));
 await page.route('https://cdn.jsdelivr.net/**',route=>route.fulfill({
  headers:{'access-control-allow-origin':'*'},contentType:'text/javascript',
  body:`export async function CreateMLCEngine(name,opts){
   if(name!=='Qwen2.5-1.5B-Instruct-q4f32_1-MLC')throw Error();
   opts.initProgressCallback({progress:.5});
   return {chat:{completions:{create:async request=>{
    const {properties}=JSON.parse(request.response_format.schema);
    const obj=Object.fromEntries(Object.entries(properties).map(([k,v])=>[k,v.enum[0]]));
    return {choices:[{message:{content:JSON.stringify(obj)}}]};
   }}}};
  }`
 }));
 await page.goto(url);
 await page.click('#engineSettings > summary');
 await page.click('#engineAlternatives > summary');
 await page.click('#connectBrowser');
 await expect(page.locator('#engineStatus')).toContainText('ativo. Inicie');
 await page.click('#beginVisit');
 await ask(page,'Quando começou?');
 await expect(page.locator('#inVisitStatus')).toContainText('Resposta gerada');
 await expect(page.locator('.bubble').last()).toContainText('dez dias');
});
test('verificação não inicia download e bloqueia WebGPU sem adaptador',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,'gpu',{value:{requestAdapter:async()=>null}}));
 await page.goto(url);
 const requests=[];
 page.on('request',r=>requests.push(r.url()));
 await page.click('#engineSettings > summary');
 await page.click('#engineAlternatives > summary');
 await page.click('#checkGPU');
 await expect(page.locator('#gpuResult')).toContainText('WebGPU indisponível');
 await page.click('#connectBrowser');
 await expect(page.locator('#engineStatus')).toContainText('Nenhum modelo foi baixado');
 expect(requests.filter(x=>!x.startsWith('http://127.0.0.1:4173/'))).toEqual([]);
 await expect(page.locator('#beginVisit')).toBeEnabled();
});
test('modelo leve e cancelamento durante o carregamento',async({page})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,'gpu',{value:{requestAdapter:async()=>({})}});
  window.Worker=class{
   postMessage(data){
    if(data.light)this.onmessage({data:{progress:.15}});
   }
   terminate(){window.terminated=true}
  };
 });
 await page.goto(url);
 await page.click('#engineSettings > summary');
 await page.click('#engineAlternatives > summary');
 await page.click('#checkGPU');
 await expect(page.locator('#gpuResult')).toContainText('WebGPU disponível');
 await page.click('#connectLight');
 await expect(page.locator('#engineStatus')).toContainText('15%');
 await expect(page.locator('#aiDownload')).toHaveJSProperty('value',15);
 await page.click('#disconnectAI');
 await expect(page.locator('#aiDownload')).toBeHidden();
 expect(await page.evaluate(()=>window.terminated)).toBe(true);
 await page.click('#beginVisit');
 await ask(page,'Quando começou?');
 await expect(page.locator('.conversation')).toContainText('dez dias');
});
test('iniciar sem esperar pela IA interrompe o carregamento e mantém o caso escolhido',async({page})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,'gpu',{value:{requestAdapter:async()=>({})}});
  window.Worker=class{
   postMessage(){this.onmessage({data:{progress:.1}})}
   terminate(){window.stopped=true}
  };
 });
 await page.goto(url);
 await page.selectOption('#clinicArea','1');
 await page.click('#engineSettings > summary');
 await page.click('#engineAlternatives > summary');
 await page.click('#connectBrowser');
 await expect(page.locator('#engineStatus')).toContainText('10%');
 await page.click('#beginVisit');
 expect(await page.evaluate(()=>window.stopped)).toBe(true);
 await expect(page.locator('#visit h1')).toContainText('Bia');
 await ask(page,'Com que frequência?');
 await expect(page.locator('.conversation')).toContainText('Duas vezes ontem');
});
test('modo leve em tela pequena não exige GPU nem inicia antes do toque',async({page})=>{
 await page.setViewportSize({width:320,height:650});
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,'gpu',{value:undefined});
  window.Worker=class{
   constructor(){window.workerStarted=true}
   postMessage(data){
    if(data.type==='load'&&data.light)this.onmessage({data:{ready:true}});
    if(data.type==='generate')this.onmessage({data:{content:JSON.stringify({v:data.schema.properties.v.enum[0]})}});
   }
   terminate(){}
  };
 });
 await page.goto(url);
 await page.click('#engineSettings > summary');
 await expect(page.locator('#lightCost')).toContainText('520 MB');
 await expect(page.locator('#connectOllama')).toBeHidden();
 await expect(page.locator('#connectLight')).toBeVisible();
 expect(await page.evaluate(()=>!!window.workerStarted)).toBe(false);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 await page.click('#connectLight');
 await expect(page.locator('#beginVisit')).toContainText('Iniciar consulta com IA');
 await page.click('#beginVisit');
 await ask(page,'Quando começou?');
 await expect(page.locator('.bubble').last()).toContainText('dez dias');
 await page.click('#stopInVisit');
 await expect(page.locator('#inVisitStatus')).toContainText('Modo padrão');
});
test('travamento após ativação devolve a pergunta ao roteiro',async({page})=>{
 await page.clock.install();
 await page.addInitScript(()=>{
  window.Worker=class{
   postMessage(data){
    if(data.type==='load')return this.onmessage({data:{ready:true}});
    if(this.started)return;
    this.started=true;
    this.onmessage({data:{content:JSON.stringify({v:data.schema.properties.v.enum[0]})}});
   }
   terminate(){window.terminated=true}
  };
 });
 await page.goto(url);
 await page.click('#engineSettings > summary');
 await page.click('#connectLight');
 await expect(page.locator('#beginVisit')).toContainText('com IA');
 await page.click('#beginVisit');
 await ask(page,'Quando começou?');
 await page.clock.fastForward(31000);
 await expect(page.locator('#inVisitStatus')).toContainText('modo padrão');
 await expect(page.locator('.bubble').last()).toContainText('dez dias');
 await expect(page.locator('#askPatient')).toBeEnabled();
 expect(await page.evaluate(()=>window.terminated)).toBe(true);
});
