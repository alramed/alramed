const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/';
test('IVCF-20 · limites, teto das atividades e retorno a Geriatria',async({page})=>{
 await page.setViewportSize({width:320,height:680});
 await page.goto(base);
 await page.click('#deny');
 await page.click('#categories [data-specialty="Geriatria"]');
 const open=page.locator('#cards .card').filter({hasText:'IVCF-20'}).locator('.primary');
 await open.click();
 await expect(page.locator('#calcBack')).toBeInViewport();
 const fields=page.locator('#criteria select');
 await expect(fields).toHaveCount(20);
 await expect(page.locator('#referenceRanges')).toContainText('15–40');
 await page.check('#confirmed');
 await expect(page.locator('#score')).toHaveText('—');
 for(const [positive,total,risk] of [
  [[],0,'Baixo'],[[3,4,5],4,'Baixo'],[[6],6,'Baixo'],[[6,7],7,'moderado'],
  [[3,6,20],14,'moderado'],[[2,3,6,20],15,'Alto'],
  [Array.from({length:20},(_,i)=>i+1),40,'Alto']
 ]){
  await fields.evaluateAll((els,ids)=>{
   els.forEach((el,i)=>el.selectedIndex=ids.includes(i+1)?el.options.length-1:1);
   els[0].dispatchEvent(new Event('input',{bubbles:true}));
  },positive);
  await page.check('#confirmed');
  await expect(page.locator('#score')).toHaveText(String(total));
  await expect(page.locator('#risk')).toContainText(risk);
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 await page.click('#calcBack');
 await expect(open).toBeFocused();
 await expect(page.locator('#criteria select')).toHaveCount(0);
 await expect(page.locator('#categories [data-specialty="Geriatria"]')).toHaveAttribute('aria-pressed','true');
});
test('voltar da calculadora ao exame de origem e à lista',async({page})=>{
 await page.goto(base+'#laboratorio');
 await page.click('#deny');
 await page.click('#lab-creatinina');
 await page.locator('#labTools button').first().click();
 await page.click('#calcBack');
 await expect(page.locator('#labTitle')).toHaveText('Creatinina (Cr)');
 await page.click('#labBack');
 await expect(page.locator('#labList')).toBeVisible();
 await page.click('[data-back-view="laboratorio"]');
 await expect(page.locator('#inicio')).toBeVisible();
});
