const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/';
const url=base+'workspace/';
test('visitante inicia, alterna modos, revisa e limpa o treino',async({page})=>{
 await page.goto(base);
 await page.locator('#deny').click();
 await page.locator('#workspaceLink').click();
 await expect(page.locator('#specialty')).toHaveValue('Clínica Médica');
 await page.locator('#start').click();
 const note=page.locator('textarea').first();
 await note.fill('Exemplo fictício 73491');
 await page.locator('#mode').selectOption('livre');
 await expect(page.locator('.entry p').first()).toBeHidden();
 await expect(note).toHaveValue('Exemplo fictício 73491');
 await page.locator('#next').click();
 await page.locator('#mode').selectOption('guiado');
 await expect(page.locator('.entry p').first()).toBeVisible();
 await page.locator('#next').click();
 await page.locator('[id="state-historia.inicio"]').selectOption('nao-investigado');
 await page.locator('.entry summary').nth(1).click();
 await page.locator('[id="state-historia.evolucao"]').selectOption('nao-investigado');
 await expect(page.locator('#count')).toContainText('3 de 58');
 await page.locator('#steps button').last().click();
 await page.locator('#next').click();
 await expect(page.locator('#summary')).toContainText('73491');
 await page.locator('#edit').click();
 await expect(note).toHaveValue('Exemplo fictício 73491');
 await page.locator('#steps button').last().click();
 await page.locator('#next').click();
 await page.locator('#finish').click();
 await expect(page.locator('#feedback')).toContainText('Organizar a evolução temporal');
 await page.locator('#finish').click();
 await expect(page.locator('#welcome')).toBeVisible();
 expect(await page.evaluate(()=>JSON.stringify([document.body.textContent,localStorage,sessionStorage,location.href,history.state]))).not.toContain('73491');
 await page.locator('#home').click();
 await expect(page.locator('#search')).toBeVisible();
});
test('saída segura, histórico e rotação sem perda ao cancelar',async({page})=>{
 await page.setViewportSize({width:320,height:568});
 await page.goto(url);
 await page.locator('input[value="livre"]').check();
 await page.locator('#start').click();
 await expect(page.locator('#mode')).toHaveValue('livre');
 await page.locator('textarea').first().fill('Caso de teste');
 await page.goBack();
 await expect(page.locator('#confirmExit')).toBeVisible();
 await page.locator('#cancel').click();
 await expect(page.locator('textarea').first()).toHaveValue('Caso de teste');
 for(const [width,height] of [[320,568],[568,320],[768,1024]]){
  await page.setViewportSize({width,height});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
 await page.locator('#home').click();
 await page.locator('#discard').click();
 await expect(page).toHaveURL(base);
});
test('nenhuma anotação enviada ou recuperada após recarregar',async({page})=>{
 await page.goto(url);
 const sent=[];
 page.on('request',r=>sent.push(r.url(),r.postData()||''));
 await page.locator('#start').click();
 await page.locator('#steps button').nth(7).click();
 await page.locator('[id="note-exame.geral"]').fill('SINTETICO-1937');
 await page.locator('#next').click();
 await page.locator('#next').click();
 await expect(page.locator('#error')).toContainText('selecione');
 await page.reload();
 await expect(page.locator('#welcome')).toBeVisible();
 await page.locator('#start').click();
 await page.locator('#steps button').nth(7).click();
 await expect(page.locator('[id="note-exame.geral"]')).toHaveValue('');
 await expect(page.locator('[id="state-exame.geral"]')).toHaveValue('pendente');
 expect(sent.join(' ')).not.toContain('SINTETICO-1937');
});
test('treino abre e recarrega offline após preparo do aplicativo',async({page,context,browserName})=>{
 test.skip(browserName!=='chromium','Verificação do cache no Chromium');
 await page.goto(base);
 await page.locator('#deny').click();
 await expect(page.locator('#offlineStatus')).toContainText('Disponível offline');
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await context.setOffline(true);
 try{
  await page.locator('#workspaceLink').click();
  await page.locator('#start').click();
  await page.reload();
  await page.locator('#start').click();
  await expect(page.locator('#title')).toHaveText('Identificação fictícia e contexto');
 }finally{await context.setOffline(false)}
});
test('revisão direta por seção preserva o relato e separa incertezas de omissões',async({page})=>{
 await page.setViewportSize({width:320,height:640});
 await page.goto(url);
 await page.locator('#start').click();
 await expect(page.locator('#steps button')).toHaveCount(9);
 await page.locator('#steps button').nth(3).click();
 await expect(page.locator('details.entry')).toHaveCount(12);
 await page.locator('[id="state-sistemas.geral"]').selectOption('nao-descrito');
 await page.locator('#steps button').nth(5).click();
 await page.locator('[id="state-medicamentos.alergias"]').selectOption('nao-informado');
 await page.locator('#reviewNow').click();
 await expect(page.locator('#summary')).toContainText('Não consta no caso');
 await expect(page.locator('#summary')).toContainText('Paciente não soube informar');
 await page.locator('.reviewGroup button').nth(6).click();
 await page.locator('[id="note-habitos.rotina"]').fill('Caminhada até o trabalho');
 await page.locator('#reviewNow').click();
 await expect(page.locator('#summary')).toContainText('Caminhada até o trabalho');
 await expect(page.locator('#summary')).toContainText('Não consta no caso');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.locator('#finish').click();
 await expect(page.locator('#feedback li')).toHaveCount(4);
 await expect(page.locator('#feedback')).toContainText('Paciente não soube informar');
 await expect(page.locator('#feedback')).toContainText('Nenhuma omissão declarada');
 await expect(page.locator('.reviewGroup button')).toHaveCount(0);
});
test('exame físico em tela pequena mantém dados do caso separados das respostas',async({page})=>{
 await page.setViewportSize({width:320,height:650});
 await page.goto(url);
 await page.locator('#start').click();
 await page.locator('#steps button').nth(7).click();
 const measures=page.locator('.measure input[type=text]');
 await expect(measures).toHaveCount(6);
 expect(await measures.evaluateAll(nodes=>nodes.every(n=>n.value===''))).toBe(true);
 await expect(page.locator('details.entry')).toHaveCount(12);
 expect(await page.locator('details.entry select').evaluateAll(nodes=>nodes.every(n=>n.value==='pendente'))).toBe(true);
 await expect(page.locator('[id="state-exame.abdome"] option[value="sem-alteracoes"]')).toHaveCount(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 const oxygen=page.locator('[id="note-exame.spo2"]');
 await oxygen.fill('101');
 await page.locator('#reviewNow').click();
 await expect(oxygen).toHaveAttribute('aria-invalid','true');
 await expect(oxygen).toBeFocused();
 await oxygen.fill('97');
 await page.locator('[id="note-exame.temperatura"]').fill('36.6');
 await page.locator('.skip input').first().check();
 await expect(measures.first()).toBeDisabled();
 await page.locator('details.entry summary').nth(1).click();
 await page.locator('[id="state-exame.pele"]').selectOption('com-alteracoes');
 await page.locator('#reviewNow').click();
 await expect(page.locator('#error')).toContainText('anotação');
 await page.locator('[id="note-exame.pele"]').fill('Escoriação simulada');
 await page.locator('#reviewNow').click();
 const review=page.locator('.reviewGroup').nth(7);
 for(const text of ['36,6 °C','97 %','O caso informa 98 %','Escoriação simulada','Não realizado'])await expect(review).toContainText(text);
 await review.locator('button').click();
 await expect(oxygen).toHaveValue('97');
 await oxygen.fill('98');
 await page.locator('#reviewNow').click();
 await expect(review).not.toContainText('Confira a transcrição');
 await page.locator('#finish').click();
 await page.locator('#finish').click();
 await expect(page.locator('.measure')).toHaveCount(0);
 await expect(page.locator('body')).not.toContainText('Escoriação simulada');
});

test('documentos isolam o checklist, mantêm pendências e refletem edições',async({page})=>{
 await page.setViewportSize({width:320,height:700});
 await page.goto(url);
 await page.locator('#start').click();
 const note=page.locator('textarea').first();
 await note.fill('Relato <em>875</em>');
 await page.locator('#reviewNow').click();
 const paper=page.locator('#paper');
 await page.evaluate(()=>{window.print=()=>{window.printRequested=true}});
 for(const format of ['full','brief','soap','blank']){
  await page.locator('#format').selectOption(format);
  await page.locator('#preview').click();
  await expect(paper).toContainText('Exercício fictício');
  await expect(paper).not.toContainText('padaria');
  await expect(paper.locator('em')).toHaveCount(0);
  if(format==='blank'){
   await expect(paper.locator('.paperRow')).toHaveCount(58);
   await expect(paper).not.toContainText('875');
   await expect(paper).not.toContainText('Pendente');
  }else{
   await expect(paper).toContainText('Relato <em>875</em>');
   if(format==='brief')await expect(paper).toContainText('57 de 58');
   else await expect(paper).toContainText('Pendente');
   if(format==='soap')await expect(paper.locator('h2')).toHaveCount(4);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.locator('#print').click();
  expect(await page.evaluate(()=>window.printRequested)).toBe(true);
  await page.locator('#backReview').click();
  await expect(paper).toBeEmpty();
 }
 await page.locator('#edit').click();
 await note.fill('Revisado');
 await page.locator('#reviewNow').click();
 await page.locator('#finish').click();
 await page.locator('#format').selectOption('full');
 await page.locator('#preview').click();
 await expect(paper).toContainText('Revisado');
 await expect(paper).not.toContainText('875');
 await page.locator('#backReview').click();
 await page.locator('#finish').click();
 await expect(paper).toBeEmpty();
});

test('Cardiologia mantém caso, objetivos e documentos separados da Clínica Médica',async({page})=>{
 await page.setViewportSize({width:320,height:720});
 await page.goto(url);
 await page.selectOption('#specialty','Cardiologia');
 await expect(page.locator('blockquote')).toContainText('coração dispara');
 await page.click('#start');
 await page.locator('textarea').first().fill('Marcador 846');
 await expect(page.locator('#count')).toContainText('1 de 61');
 const steps=page.locator('#steps button');
 await steps.nth(2).click();
 await page.locator('summary').filter({hasText:'Ritmo percebido'}).click();
 await page.locator('[id="state-historia.caracteristicas"]').selectOption('nao-investigado');
 await steps.nth(7).click();
 await expect(page.locator('#fields')).toContainText('122 mmHg');
 await expect(page.locator('#fields')).toContainText('palpação do precórdio');
 await expect(page.locator('#fields')).not.toContainText('escoriação');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 await steps.nth(8).click();
 await expect(page.locator('#transcript')).toContainText('biblioteca');
 await expect(page.locator('#transcript')).not.toContainText('padaria');
 await page.click('#next');
 for(const format of ['full','brief','soap','blank']){
  await page.selectOption('#format',format);
  await page.click('#preview');
  const paper=page.locator('#paper');
  await expect(paper).toContainText('Cardiologia');
  if(format!=='brief')await expect(paper).toContainText('Cafeína e energéticos');
  if(format==='blank')await expect(paper).not.toContainText('Marcador 846');
  else await expect(paper).toContainText('Marcador 846');
  await page.click('#backReview');
 }
 await page.click('#finish');
 await expect(page.locator('#feedback')).toContainText('Caracterizar o ritmo');
 await page.click('#finish');
 await page.selectOption('#specialty','Clínica Médica');
 await page.click('#start');
 await expect(page.locator('#count')).toContainText('0 de 58');
 await expect(page.locator('#transcript')).not.toContainText('biblioteca');
 await expect(page.locator('#transcript')).toContainText('padaria');
 await expect(page.locator('textarea').first()).toHaveValue('');
});

test('autorrevisão separa relato, registro e exame sem alterar os documentos',async({page})=>{
 await page.setViewportSize({width:320,height:720});
 await page.goto(url);
 for(const [specialty,count] of [['Cardiologia',6],['Clínica Médica',4]]){
  await page.selectOption('#specialty',specialty);
  await page.locator('input[value=livre]').check();
  await page.click('#start');
  if(count===6){
   await page.locator('#steps button').nth(2).click();
   await page.locator('summary').filter({hasText:'Ritmo percebido'}).click();
   await page.locator('[id="note-historia.caracteristicas"]').fill('Registro <b>784</b>');
  }
  await page.click('#reviewNow');
  await expect(page.locator('#feedback')).toBeEmpty();
  await page.click('#finish');
  const items=page.locator('.comparison');
  await expect(items).toHaveCount(count);
  for(const item of await items.all()){
   await item.locator('summary').first().click();
   const panel=item.locator('details');
   await expect(panel.locator('p').last()).toBeHidden();
   await panel.locator('summary').click();
   await expect(panel.locator('p').last()).toHaveText(/.{30,}/);
  }
  if(count===6){
   await expect(items.first()).toContainText('Registro <b>784</b>');
   await expect(items.first().locator('b')).toHaveCount(0);
   await expect(items.last()).toContainText('Exame entre episódios');
   await expect(items.last()).toContainText('bulhas normofonéticas');
   await expect(items.last()).not.toContainText('Não medi o pulso');
  }else await expect(page.locator('#feedback')).not.toContainText('Registro <b>784</b>');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.click('#preview');
  await expect(page.locator('#paper')).not.toContainText('bulhas normofonéticas');
  await expect(page.locator('#paper')).not.toContainText('Para conferir');
  await page.click('#backReview');
  await page.click('#finish');
  await expect(page.locator('#feedback')).toBeEmpty();
 }
});
