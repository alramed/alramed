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
 for(const select of await page.locator('.entry select').all())await select.selectOption('nao-investigado');
 await expect(page.locator('#count')).toContainText('3 de 7');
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
 await page.locator('textarea').fill('Caso de teste');
 await page.goBack();
 await expect(page.locator('#confirmExit')).toBeVisible();
 await page.locator('#cancel').click();
 await expect(page.locator('textarea')).toHaveValue('Caso de teste');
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
 await page.locator('#steps button').nth(3).click();
 await page.locator('textarea').fill('SINTETICO-1937');
 await page.locator('#next').click();
 await page.locator('#next').click();
 await expect(page.locator('#error')).toContainText('selecione');
 await page.reload();
 await expect(page.locator('#welcome')).toBeVisible();
 await page.locator('#start').click();
 await page.locator('#steps button').nth(3).click();
 await expect(page.locator('textarea')).toHaveValue('');
 await expect(page.locator('.entry select')).toHaveValue('pendente');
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
  await expect(page.locator('#title')).toHaveText('Queixa principal');
 }finally{await context.setOffline(false)}
});
