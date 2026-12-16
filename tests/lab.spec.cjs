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
