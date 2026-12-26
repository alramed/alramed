const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/';
const url=base+'workspace/';
test('ficha em branco separada dos casos, com organização e correção',async({page})=>{
 await page.setViewportSize({width:320,height:710});
 await page.goto(url);
 await expect(page.locator('#sheet .card')).toHaveCount(9);
 await expect(page.locator('#sheet select,#start,#simulate,#case')).toHaveCount(0);
 await expect(page.locator('#pdf')).toBeDisabled();
 const sent=[];
 page.on('request',r=>sent.push(r.url(),r.postData()));
 await page.fill('#age','35 anos');
 await page.fill('#qp','Texto <b>741</b>');
 await page.fill('#hda','Início 741.\nEvolução de treino.');
 await page.locator('.hint').nth(2).click();
 await page.selectOption('#specialty','Cardiologia');
 await expect(page.locator('#help-2')).toContainText('esforço');
 await page.locator('.card>summary').first().click();
 await expect(page.locator('.systems summary').first()).toHaveText('Cardiovascular');
 await page.locator('.systems summary').first().click();
 await page.fill('#heart','Relato 741');
 await page.selectOption('#specialty','Clínica Médica');
 await expect(page.locator('#heart')).toHaveValue('Relato 741');
 await page.click('#organize');
 await expect(page.locator('#blocks section')).toHaveCount(4);
 await expect(page.locator('#blocks b')).toHaveCount(0);
 await expect(page.locator('#blocks')).toContainText('Texto <b>741</b>');
 await page.locator('#blocks button').last().click();
 await expect(page.locator('#heart')).toBeFocused();
 await page.fill('#heart','Revisado 741');
 await page.click('#view');
 const paper=page.locator('#paper');
 await expect(paper).toContainText('Revisado 741');
 await expect(paper).not.toContainText('Relato 741');
 await expect(paper).not.toContainText('Conduta');
 await expect(paper).not.toContainText('Pendente');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 await page.evaluate(()=>window.print=()=>window.requested=true);
 const download=page.waitForEvent('download');
 await page.click('#pdf');
 const file=await download;
 expect(file.suggestedFilename()).toBe('ALRAMED-Anamnese.pdf');
 const bytes=require('node:fs').readFileSync(await file.path());
 expect(bytes.toString('latin1')).toMatch(/^%PDF-1.4/);
 expect(bytes.toString('latin1')).toContain(Buffer.from('Revisado 741').toString('hex'));
 expect(await page.evaluate(()=>window.requested)).toBeUndefined();
 await page.click('#print');
 expect(await page.evaluate(()=>window.requested)).toBe(true);
 await page.click('#back');
 await page.click('#clear');
 await page.click('#cancel');
 await expect(page.locator('#age')).toHaveValue('35 anos');
 expect(sent.join(' ')).not.toContain('741');
 expect(await page.evaluate(()=>JSON.stringify([localStorage,sessionStorage,location.href]))).not.toContain('741');
 await page.click('#clear');
 await page.click('#discard');
 await expect(page.locator('#pdf')).toBeDisabled();
 expect(await page.locator('#sheet input,#sheet textarea').evaluateAll(nodes=>nodes.every(n=>!n.value))).toBe(true);
 await expect(page.locator('body')).not.toContainText('741');
});
test('saída para o simulador pede confirmação e descarta a ficha',async({page})=>{
 await page.goto(url);
 await page.fill('#qp','Anotação 657');
 await page.click('#simulator');
 await page.click('#cancel');
 await expect(page.locator('#qp')).toHaveValue('Anotação 657');
 await page.click('#simulator');
 await page.click('#discard');
 await expect(page.locator('#start')).toBeVisible();
 await expect(page.locator('body')).not.toContainText('657');
 await page.goBack();
 await expect(page.locator('#qp')).toHaveValue('');
});
test('anamnese disponível offline, inclusive após recarga',async({page,context,browserName})=>{
 test.skip(browserName!=='chromium','Cache do aplicativo no Chromium');
 await page.goto(base);
 await page.click('#deny');
 await expect(page.locator('#offlineStatus')).toContainText('Disponível offline');
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await context.setOffline(true);
 try{
  await expect(page.locator('#workspaceLink')).toContainText('Montar minha anamnese');
  await page.click('#workspaceLink');
  await expect(page.locator('#editor h1')).toHaveText('Roteiro de anamnese');
  await expect(page.locator('#editor')).not.toContainText('caso fictício');
  await page.reload();
  await page.selectOption('#specialty',mfc);
  await page.selectOption('#visit','Pré-natal');
  await expect(page.getByLabel('Data da última menstruação (DUM)')).toBeVisible();
  await page.fill('#hda','História offline');
  await page.click('#view');
  await expect(page.locator('#paper')).toContainText('História offline');
  await expect(page.locator('#paper h2')).toHaveText(['S — Subjetivo']);
 }finally{await context.setOffline(false)}
});
test('antecedentes, exame e conduta aparecem apenas com o texto do estudante',async({page})=>{
 await page.goto(url);
 for(const summary of await page.locator('#sheet .card>summary').all())await summary.click();
 for(const id of ['illness','physio','meds','allergy','vaccines','family','social','vitals','exam','regional','hypothesis','plan']){
  await page.fill('#'+id,'Teste '+id);
 }
 await page.click('#organize');
 await expect(page.locator('#blocks section')).toHaveCount(5);
 await page.click('#view');
 const paper=page.locator('#paper');
 await expect(paper).toContainText('Teste family');
 await expect(paper).toContainText('Teste allergy');
 await expect(paper).toContainText('Teste regional');
 await expect(paper).toContainText('Teste plan');
 await expect(paper).not.toContainText('Cirurgias');
 await expect(paper).not.toContainText('Sistemas');
 await page.emulateMedia({media:'print'});
 await expect(page.locator('#sheet')).toBeHidden();
 await expect(page.locator('#pdf')).toBeHidden();
 await expect(paper).toBeVisible();
});

const mfc='Medicina de Família e Comunidade';
test('MFC preserva as nove seções e o texto ao alternar os dez roteiros',async({page})=>{
 await page.setViewportSize({width:320,height:710});
 await page.goto(url);
 const visit=page.locator('#visit');
 await expect(visit).toBeHidden();
 await page.fill('#hda','História de teste');
 await page.selectOption('#specialty',mfc);
 await expect(visit).toBeVisible();
 await expect(page.locator('#sheet .card')).toHaveCount(9);
 const options=await visit.locator('option').allTextContents();
 expect(options).toHaveLength(10);
 const hints=new Set();
 for(const name of options){
  await visit.selectOption(name);
  await expect(page.locator('#hda')).toHaveValue('História de teste');
  hints.add(await page.locator('#hda').getAttribute('placeholder'));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 }
 expect(hints.size).toBe(10);
 await page.locator('.card>summary').last().click();
 await page.fill('#follow','Seguimento de teste');
 await page.selectOption('#specialty','Cardiologia');
 await expect(visit).toBeHidden();
 await expect(page.locator('#follow')).toHaveValue('Seguimento de teste');
 await expect(page.locator('#follow')).toBeVisible();
 await page.click('#view');
 await expect(page.locator('#paper')).toContainText('Seguimento de teste');
 await expect(page.locator('#paper')).not.toContainText('SOAP');
 await page.click('#back');
 await page.selectOption('#specialty',mfc);
 await expect(visit).toHaveValue('Visita domiciliar');
 await page.click('#clear');
 await page.click('#discard');
 await expect(visit).toBeHidden();
 await expect(page.locator('#follow')).toHaveValue('');
 await page.selectOption('#specialty',mfc);
 await expect(visit).toHaveValue('Primeira consulta');
 await expect(page.locator('#pdf')).toBeDisabled();
});
test('SOAP usa somente o registro manual, permite corrigir e separa A de P',async({page})=>{
 await page.setViewportSize({width:320,height:720});
 await page.goto(url);
 await page.selectOption('#specialty',mfc);
 await page.selectOption('#visit','Acompanhamento de diabetes');
 await page.fill('#age','45 anos');
 await page.fill('#qp','Relato 402');
 await page.fill('#hda','História 402');
 for(const summary of await page.locator('#sheet .card>summary').all())await summary.click();
 for(const id of ['adherence','social','vitals','results','hypothesis','codes','plan','prevention','follow']){
  await page.fill('#'+id,'Teste '+id+' 402');
 }
 await page.click('#organize');
 const titles=['Identificação','S — Subjetivo','O — Objetivo','A — Avaliação','P — Plano'];
 await expect(page.locator('#blocks h2')).toHaveText(titles);
 await page.getByRole('button',{name:'Editar Seguimento e retorno'}).click();
 await expect(page.locator('#follow')).toBeFocused();
 await page.fill('#follow','Retorno <b>402</b>');
 await page.click('#view');
 const paper=page.locator('#paper');
 await expect(paper.locator('h2')).toHaveText(titles);
 await expect(paper.locator('h1')).toContainText('Acompanhamento de diabetes');
 await expect(paper.locator('b,button')).toHaveCount(0);
 await expect(paper).not.toContainText('hipoglicemia');
 await expect(paper).not.toContainText('Teste follow');
 const rows=await paper.locator('section').allTextContents();
 for(const [index,terms] of [['45 anos'],['Relato','História','adherence','social'],['vitals','results'],['hypothesis','codes'],['plan','prevention','Retorno <b>402</b>']].entries()){
  for(const term of terms)expect(rows.filter(row=>row.includes(term))).toEqual([rows[index]]);
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 expect(await page.evaluate(()=>JSON.stringify([localStorage,sessionStorage,location.href]))).not.toContain('402');
});

test('dez roteiros de MFC têm campos distintos em cada bloco SOAP e descarte conjunto',async({page})=>{
 await page.setViewportSize({width:320,height:740});
 await page.goto(url);
 await page.selectOption('#specialty',mfc);
 const visit=page.locator('#visit');
 const headings=new Set();
 const labels=[new Set(),new Set(),new Set(),new Set()];
 const options=await visit.locator('option').allTextContents();
 for(const [index,name] of options.entries()){
  await visit.selectOption(name);
  await expect(page.locator('#editor h1')).toHaveText('Anamnese · '+name);
  await expect(page.locator('#sheet > .card')).toHaveCount(9);
  await expect(page.locator('#specific')).toHaveCount(0);
  headings.add(await page.locator('.card b').nth(2).textContent());
  for(const summary of await page.locator('.card>summary').all()){
   if(!await summary.evaluate(el=>el.parentElement.open))await summary.click();
  }
  for(const [g,section] of [2,7,8,8].entries()){
   const first=page.locator('.card').nth(section).locator('#visit-'+g+'-0');
   labels[g].add(await first.evaluate(el=>el.labels[0].textContent));
   await expect(first).toHaveValue('');
   await first.fill('registro-'+index+'-'+g);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.click('#view');
  const paper=page.locator('#paper');
  await expect(paper.locator('h2')).toHaveText(['S — Subjetivo','O — Objetivo','A — Avaliação','P — Plano']);
  const text=await paper.locator('section').allTextContents();
  text.forEach((row,g)=>expect(row.match(/registro-\d+-\d/g)).toEqual(['registro-'+index+'-'+g]));
  await page.click('#back');
 }
 expect(headings.size).toBe(10);
 for(const group of labels)expect(group.size).toBe(10);
 await page.selectOption('#specialty','Clínica Médica');
 await expect(page.locator('.visitGrid')).toHaveCount(0);
 await expect(page.locator('#pdf')).toBeDisabled();
 await expect(page.locator('#otherDrafts')).toContainText('Pré-natal');
 await page.click('#clear');
 await page.click('#cancel');
 await page.selectOption('#specialty',mfc);
 await visit.selectOption('Pré-natal');
 await expect(page.locator('#visit-0-0')).toHaveValue('registro-5-0');
 await page.click('#clear');
 await page.click('#discard');
 await page.selectOption('#specialty',mfc);
 await visit.selectOption('Pré-natal');
 await expect(page.locator('#visit-0-0')).toHaveValue('');
 await expect(page.locator('#otherDrafts')).toBeHidden();
 await expect(page.locator('#clear')).toBeDisabled();
});

test('pré-natal separa relato, achados, avaliação e plano e preserva campos comuns',async({page})=>{
 await page.goto(url);
 await page.selectOption('#specialty',mfc);
 await page.selectOption('#visit','Pré-natal');
 await page.fill('#qp','Queixa comum');
 await expect(page.locator('#editor h1')).toHaveText('Anamnese · Pré-natal');
 await expect(page.getByLabel('Data da última menstruação (DUM)')).toBeVisible();
 await expect(page.locator('.card').nth(4)).toContainText('Antecedentes obstétricos');
 for(const summary of await page.locator('.card>summary').all())await summary.click();
 await page.getByLabel('Antecedentes ginecológicos',{exact:true}).fill('Registro exclusivo 405');
 await page.getByLabel('Data da última menstruação (DUM)').fill('DUM 401');
 await page.getByLabel('Altura uterina (cm)').fill('Medida 402');
 await page.getByLabel('Risco gestacional avaliado pela equipe').fill('Avaliação 403');
 await page.getByLabel('Próxima consulta de pré-natal').fill('Retorno 404');
 await page.click('#organize');
 await page.getByRole('button',{name:'Editar Altura uterina (cm)'}).click();
 await expect(page.getByLabel('Altura uterina (cm)')).toBeFocused();
 await page.getByLabel('Altura uterina (cm)').fill('Revista 402');
 await page.click('#view');
 const paper=page.locator('#paper');
 const rows=await paper.locator('section').allTextContents();
 for(const [i,t] of ['DUM 401','Revista 402','Avaliação 403','Retorno 404'].entries())expect(rows[i]).toContain(t);
 await expect(paper).not.toContainText('Batimentos cardíacos fetais');
 await expect(paper).not.toContainText('Medida 402');
 await page.click('#back');
 await page.selectOption('#visit','Puericultura');
 await expect(page.locator('#sheet')).not.toContainText('DUM');
 await expect(page.locator('.card').nth(2).getByLabel('Aleitamento e alimentação')).toBeVisible();
 await expect(page.locator('.card').nth(7)).toContainText('Perímetro cefálico');
 await page.getByLabel('Gestação, parto e período neonatal').fill('História perinatal 406');
 await page.click('#view');
 await expect(paper).toContainText('Queixa comum');
 await expect(paper).not.toContainText('DUM');
 await expect(paper).not.toContainText('Registro exclusivo 405');
 await expect(paper).toContainText('História perinatal 406');
 await expect(paper).not.toContainText('402');
});

test('PDF do SOAP funciona offline e preserva o rascunho ao cancelar o compartilhamento',async({page,context})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,'canShare',{value:()=>true});
  Object.defineProperty(navigator,'share',{value:async({files})=>{
   window.sharedPDF=[files[0].name,files[0].type,files[0].size];
   throw new DOMException('Cancelado','AbortError');
  }});
 });
 await page.goto(url);
 await page.selectOption('#specialty',mfc);
 await page.selectOption('#visit','Pré-natal');
 const note='Evolução 123\nSpO₂ ≥ 95%\n'+'Teste de paginação\n'.repeat(100)+'Fim 456';
 await page.fill('#hda',note);
 await context.setOffline(true);
 try{
  const download=page.waitForEvent('download');
  await page.click('#pdf');
  const file=await download;
  const bytes=require('node:fs').readFileSync(await file.path());
  const content=bytes.toString('latin1');
  expect(content.match(/\/Type \/Page /g).length).toBeGreaterThan(1);
  expect(content).toContain(Buffer.from('Fim 456').toString('hex'));
  await page.click('#sharePDF');
  await expect(page.locator('#pdfStatus')).toContainText('cancelado');
  expect(await page.evaluate(()=>window.sharedPDF.slice(0,2))).toEqual(['ALRAMED-SOAP.pdf','application/pdf']);
  await page.click('#back');
  await expect(page.locator('#hda')).toHaveValue(note);
 }finally{await context.setOffline(false)}
});
test('modelo em branco preserva só o roteiro e não substitui anotações',async({page})=>{
 await page.goto(url);
 await page.selectOption('#specialty',mfc);
 await page.selectOption('#visit','Pré-natal');
 await page.click('#modelTitle');
 const toggles=page.locator('#sectionOptions input');
 await toggles.nth(4).uncheck();
 await page.fill('#qp','relato fictício');
 await toggles.nth(1).click();
 await expect(toggles.nth(1)).toBeChecked();
 const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#saveModel')]);
 const buffer=require('node:fs').readFileSync(await dl.path());
 expect(JSON.parse(buffer.toString())).toEqual({version:1,specialty:mfc,visit:'Pré-natal',sections:[1,2,3,4,6,7,8,9]});
 const file={name:'test.json',mimeType:'application/json',buffer};
 await page.setInputFiles('#modelFile',file);
 await expect(page.locator('#modelStatus')).toContainText('ficha vazia');
 await expect(page.locator('#qp')).toHaveValue('relato fictício');
 await page.click('#clear');
 await page.click('#discard');
 await page.click('#modelTitle');
 await page.setInputFiles('#modelFile',{...file,buffer:Buffer.from('{}')});
 await expect(page.locator('#modelStatus')).toContainText('inválido');
 await page.setInputFiles('#modelFile',file);
 await expect(page.locator('#modelStatus')).toContainText('aplicado');
 await expect(page.locator('#visit')).toHaveValue('Pré-natal');
 await expect(page.locator('#qp')).toHaveValue('');
 const card=page.locator('#sheet .card').nth(4);
 await expect(card).toBeHidden();
 await page.click('#allSections');
 await expect(card).toBeVisible();
});
test('checklist por consulta não gera achados',async({page})=>{
 await page.goto(url);
 await page.selectOption('#specialty',mfc);
 const visit=page.locator('#visit');
 const initial=await visit.inputValue();
 const list=page.locator('.card .options');
 await page.locator('.card').nth(7).locator(':scope > summary').click();
 const mark=list.locator('input').first();
 await visit.selectOption('Pré-natal');
 await list.locator('summary').click();
 await mark.check();
 await list.locator('button').first().click();
 expect(await page.evaluate(()=>document.activeElement.matches('input:not([type=checkbox]),textarea'))).toBeTruthy();
 await expect(page.locator('#pdf')).toBeDisabled();
 await visit.selectOption(initial);
 await expect(mark).not.toBeChecked();
 await visit.selectOption('Pré-natal');
 await expect(mark).toBeChecked();
});
