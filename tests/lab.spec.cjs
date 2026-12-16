const {test,expect}=require('@playwright/test');
test('Laboratório preserva filtros no histórico do visitante',async({page})=>{
 await page.goto('http://127.0.0.1:4173/');
 await page.locator('#deny').click();
 const nav=page.locator('#mobileTabs').filter({visible:true});
 const menu=await nav.count()?nav:page.locator('#rail');
 await menu.locator('a[href="#laboratorio"]').click();
 const query=page.locator('#labQuery');
 await query.fill('inexistente');
 await expect(page.locator('#lab-creatinina')).toBeHidden();
 await expect(page.locator('#labStatus')).toContainText('Nenhum exame');
 await page.locator('#labClear').click();
 await query.fill('CR');
 await page.locator('#labCategory').selectOption({label:'Função renal'});
 await page.locator('#lab-creatinina').click();
 await expect(page.locator('#labTitle')).toBeVisible();
 await page.locator('#labBack').click();
 await expect(page.locator('#lab-creatinina')).toBeVisible();
 await expect(query).toHaveValue('CR');
 await expect(page.locator('#labCategory')).toHaveValue('Função renal');
 await page.goForward();
 await expect(page.locator('#labTitle')).toBeVisible();
 await page.goBack();
 await page.goBack();
 await expect(page.locator('#libraryView')).toBeVisible();
});
test('trinta fichas com fontes e atalhos para ferramentas disponíveis',async({page})=>{
 await page.goto('http://127.0.0.1:4173/#laboratorio');
 await page.locator('#deny').click();
 const results=page.locator('#labResults button');
 await expect(results).toHaveCount(30);
 await page.locator('#labQuery').fill('sodio');
 await expect(results).toHaveCount(1);
 await expect(results).toContainText('Sódio');
 await page.locator('#labClear').click();
 let count=0;
 for(let i=0;i<30;i++){
  const name=await results.nth(i).locator('strong').textContent();
  await results.nth(i).click();
  await expect(page.locator('#labTitle')).toHaveText(name);
  await expect(page.locator('#labInfo dd')).toHaveCount(6);
  await expect(page.locator('#labSources a').first()).toHaveAttribute('href',/^https:/);
  const tools=page.locator('#labTools button');
  count+=await tools.count();
  await page.locator('#labBack').click();
  await expect(results.first()).toBeVisible();
 }
 expect(count).toBe(19);
 await page.locator('#lab-creatinina').click();
 await page.locator('#labTools button').first().click();
 await expect(page.locator('#calcTitle')).toBeVisible();
 await expect(page.locator('#calcTitle')).toHaveText('CKD-EPI 2021 — creatinina');
 await page.goBack();
 await expect(page.locator('#labTitle')).toHaveText('Creatinina (Cr)');
});
test('busca laboratorial e fontes por tipo de amostra',async({page})=>{
 await page.goto('http://127.0.0.1:4173/#laboratorio');
 await page.locator('#deny').click();
 for(const [term,id,panel] of [['HCO3','bicarbonato',113631],['Na+','sodio',113631],['não-HDL','nao-hdl',616696],['hemacias','hemacias',9109]]){
  await page.locator('#labQuery').fill(term);
  await page.locator('#lab-'+id).click();
  await expect(page.locator('#labInfo dd').first()).toContainText(panel===9109?'Sangue total com EDTA':'Soro');
  await expect(page.locator('#labSources a').first()).toHaveAttribute('href',new RegExp('testId='+panel+'$'));
  await page.locator('#labBack').click();
  await expect(page.locator('#labList')).toBeVisible();
 }
});
test('conversões específicas por exame em ambos os sentidos',async({page})=>{
 await page.goto('http://127.0.0.1:4173/#laboratorio');
 await page.locator('#deny').click();
 await page.locator('#labOnlyConverters').check();
 const buttons=page.locator('#labResults button');
 await expect(buttons).toHaveCount(6);
 const value=page.locator('#labValue'),result=page.locator('#labConverted');
 for(const [id,input,expected,unit] of [
  ['glicose','100','5,551','mmol/L'],['creatinina','1,2','106,08','µmol/L'],
  ['colesterol-total','200','5,172','mmol/L'],['hemoglobina','13.5','135','g/L'],
  ['bilirrubina','2','34,2','µmol/L'],['calcio','10','2,495','mmol/L']
 ]){
  await page.locator('#lab-'+id).click();
  await expect(value).toHaveValue('');
  await expect(page.locator('#labTo')).toHaveText(unit);
  await value.fill(input);
  await expect(result).toHaveText(expected);
  await page.locator('#labDirection').selectOption('reverse');
  await expect(value).toHaveValue('');
  await expect(result).toHaveText('—');
  await value.fill(expected);
  await expect(result).toHaveText(input.replace('.',','));
  await page.locator('#labBack').click();
  await expect(buttons).toHaveCount(6);
  await expect(value).toHaveValue('');
 }
 await page.locator('#labClear').click();
 await expect(buttons).toHaveCount(30);
 await page.locator('#lab-triglicerideos').click();
 await expect(page.locator('#labConverter')).toBeHidden();
});
test('conversor apaga resultados inválidos e descarta entradas no histórico',async({page})=>{
 await page.goto('http://127.0.0.1:4173/#laboratorio/creatinina');
 await page.locator('#deny').click();
 const value=page.locator('#labValue'),result=page.locator('#labConverted');
 await value.fill('0');
 await expect(result).toHaveText('0');
 await value.fill('1,234567');
 await expect(result).toHaveText('109,136');
 for(const invalid of ['-1','1e3','NaN','Infinity','1.000,5','3 mg','1,','1 000','9999999999']){
  await value.fill(invalid);
  await expect(value).toHaveAttribute('aria-invalid','true');
  await expect(result).toHaveText('—');
 }
 await page.locator('#labReset').click();
 await expect(value).toHaveValue('');
 await expect(page.locator('#labConversionError')).toBeEmpty();
 await value.fill('1,13');
 await page.locator('#labTools button').first().click();
 await page.goBack();
 await expect(value).toBeVisible();
 await expect(value).toHaveValue('');
 await expect(result).toHaveText('—');
});
test('retorno no topo da ficha e rotação preservam a busca na sessão',async({page})=>{
 await page.setViewportSize({width:320,height:568});
 await page.goto('http://127.0.0.1:4173/');
 await page.locator('#deny').click();
 await page.locator('#mobileTabs a[href="#laboratorio"]').click();
 await page.locator('#labQuery').fill('creat');
 await page.locator('#lab-creatinina').click();
 const top=page.locator('#labBackTop');
 await expect(top).toBeInViewport({ratio:1});
 await page.setViewportSize({width:568,height:320});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await top.click();
 await expect(page.locator('#labQuery')).toHaveValue('creat');
 await expect(page.locator('#lab-creatinina')).toBeInViewport();
 await expect(page.locator('#labResults button')).toHaveCount(1);
});
test('sem armazenamento opcional, recarga offline descarta valores e restaura o exame na lista',async({page,context,browserName})=>{
 test.skip(browserName!=='chromium','Ciclo do cache offline no Chromium');
 await page.setViewportSize({width:320,height:568});
 await page.goto('http://127.0.0.1:4173/#laboratorio');
 await page.locator('#deny').click();
 await expect(page.locator('#offlineStatus')).toContainText('Disponível offline');
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const sent=[];
 page.on('request',req=>sent.push(req.url(),req.postData()||''));
 await page.locator('#labQuery').fill('creat');
 await page.locator('#lab-creatinina').click();
 await page.locator('#labDirection').selectOption('reverse');
 await page.locator('#labValue').fill('54321,876');
 await expect(page.locator('#labConverted')).not.toHaveText('—');
 const snapshot=await page.evaluate(()=>JSON.stringify([location.href,history.state,localStorage,sessionStorage]));
 expect(snapshot).not.toMatch(/54321|["']creat["']/);
 await context.setOffline(true);
 try{
  await page.reload();
  await expect(page.locator('#labTitle')).toHaveText('Creatinina (Cr)');
  await expect(page.locator('#labValue')).toHaveValue('');
  await expect(page.locator('#labDirection')).toHaveValue('forward');
  await expect(page.locator('#labConverted')).toHaveText('—');
  await page.locator('#labBackTop').click();
  await expect(page.locator('#labQuery')).toHaveValue('');
  await expect(page.locator('#labResults button')).toHaveCount(30);
  await expect(page.locator('#lab-creatinina')).toBeInViewport({ratio:1});
  await page.locator('#lab-creatinina').click();
  await page.locator('#labValue').fill('1');
  await expect(page.locator('#labConverted')).toHaveText('88,4');
  expect(sent.join(' ')).not.toContain('54321');
 }finally{await context.setOffline(false)}
});
const labKey='alramed-lab-favorites-v1';
const labHome='http://127.0.0.1:4173/#laboratorio';
test('favorito temporário no celular, filtro e retorno a Meus favoritos',async({page})=>{
 await page.setViewportSize({width:320,height:568});
 await page.goto(labHome);
 await page.locator('#deny').click();
 await page.locator('#lab-creatinina').click();
 await page.locator('#labFavorite').click();
 await page.locator('#labBackTop').click();
 await page.locator('#labOnlyFavorites').check();
 await expect(page.locator('#labResults button')).toHaveCount(1);
 await page.locator('#mobileTabs a[href="#favoritos"]').click();
 await expect(page.locator('#favoriteCount')).toHaveText('1');
 await page.locator('#favoriteExamList button').click();
 await expect(page.locator('#labFavorite')).toHaveAttribute('aria-pressed','true');
 await page.locator('#labBackTop').click();
 await expect(page).toHaveURL(/#favoritos$/);
 await expect(page.locator('#favoriteExams')).toBeVisible();
 await expect(page.locator('#catalogTitle')).toBeFocused();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect(await page.evaluate(key=>localStorage.getItem(key),labKey)).toBeNull();
 await page.reload();
 await expect(page.locator('#favoriteExams')).toBeHidden();
});
test('permissão antiga só para calculadoras e retirada de exames em duas abas',async({page,context})=>{
 await page.goto(labHome);
 await page.evaluate(()=>{
  localStorage.setItem('alramed-consent-v1',JSON.stringify({theme:false,fav:true}));
  localStorage.setItem('alramed-favorites-v1','["Wells — TEP"]');
 });
 await page.reload();
 await page.locator('#lab-glicose').click();
 await page.locator('#labValue').fill('123,987');
 await page.locator('#labFavorite').click();
 expect(await page.evaluate(key=>localStorage.getItem(key),labKey)).toBeNull();
 await page.locator('#labFavSettings').click();
 await expect(page.locator('#allowLabFav')).not.toBeChecked();
 await page.locator('#allowLabFav').check();
 await page.locator('#saveChoice').click();
 expect(await page.evaluate(key=>localStorage.getItem(key),labKey)).toBe('["lab/glicose"]');
 const other=await context.newPage();
 await other.goto(labHome+'/glicose');
 await expect(other.locator('#labFavorite')).toHaveAttribute('aria-pressed','true');
 await page.locator('#privacy summary').first().click();
 await page.locator('#manage').click();
 await page.locator('#allowLabFav').uncheck();
 await page.locator('#saveChoice').click();
 await expect(other.locator('#labFavorite')).toHaveAttribute('aria-pressed','false');
 expect(await other.evaluate(key=>localStorage.getItem(key),labKey)).toBeNull();
 expect(await other.evaluate(()=>localStorage.getItem('alramed-favorites-v1'))).toBe('["Wells — TEP"]');
});
test('favoritos locais de exames ignoram códigos desconhecidos e permitem apagar',async({page})=>{
 await page.goto(labHome);
 await page.locator('#accept').click();
 await page.evaluate(key=>localStorage.setItem(key,'["lab/ast","lab/ast","lab/inexistente",3]'),labKey);
 await page.reload();
 await page.locator('#labOnlyFavorites').check();
 await expect(page.locator('#labResults button')).toHaveCount(1);
 await page.locator('#lab-ast').click();
 await page.locator('#labFavorite').click();
 await expect(page.locator('#labFavorite')).toHaveAttribute('aria-pressed','false');
 expect(await page.evaluate(key=>localStorage.getItem(key),labKey)).toBeNull();
 await page.locator('#labFavorite').click();
 await page.locator('#privacy summary').first().click();
 await page.locator('#clearPreferences').click();
 await expect(page.locator('#labFavorite')).toHaveAttribute('aria-pressed','false');
 expect(await page.evaluate(key=>localStorage.getItem(key),labKey)).toBeNull();
});
test('histórico nativo entre favoritos e ficha e recarga direta de favoritos',async({page})=>{
 await page.goto('http://127.0.0.1:4173/#favoritos');
 await page.locator('#deny').click();
 await page.reload();
 await expect(page.locator('#catalogTitle')).toHaveText('Meus favoritos');
 await page.goto(labHome+'/glicose');
 await page.locator('#labFavorite').click();
 await page.goto('http://127.0.0.1:4173/#favoritos');
 await page.locator('#favoriteExamList button').click();
 await expect(page.locator('#labTitle')).toContainText('Glicose');
 await page.goBack();
 await expect(page.locator('#favoriteExams')).toBeVisible();
 await page.goForward();
 await expect(page.locator('#labTitle')).toBeVisible();
 await expect(page.locator('#labFavorite')).toHaveAttribute('aria-pressed','true');
});
