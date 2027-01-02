const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/';
for(const width of [320,390,820,1280]){
 test('home search, clear and browse at '+width,async({page})=>{
  await page.setViewportSize({width,height:800});
  await page.goto(base);
  await page.locator('#deny').click();
  if(width===820)await page.locator('#theme').click();
  const fits=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await fits();
  const search=page.locator('#search');
  await search.fill('Wells');
  await expect(page.locator('#cards .card')).toHaveCount(2);
  await expect(page.locator('#catalogo > #results:first-child')).toBeVisible();
  await search.fill('z'.repeat(100));
  await expect(page.locator('#empty')).toBeVisible();
  await fits();
  await search.press('Enter');
  await expect(page.locator('#catalogTitle')).toBeFocused();
  await page.locator('#clearQuery').click();
  await expect(search).toBeFocused();
  await expect(search).toHaveValue('');
  await expect(page.locator('#catalogo > #results:last-child')).toBeVisible();
  await page.locator('.shortcuts button',{hasText:'PRAM'}).click();
  await expect(page.locator('#cards .card')).toHaveCount(1);
  await page.locator('#categories [data-specialty="Pediatria"]').click();
  await expect(page.locator('#catalogTitle')).toHaveText('Pediatria');
  await expect(search).toHaveValue('');
  await page.locator('#jumpInstall').click();
  await expect(page.locator('#appInfo')).toBeFocused();
  await fits();
 });
}
test('mobile menu closes and the two clinical shortcuts lead to distinct screens',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto(base);
 await page.click('#deny');
 await page.click('#mobileMenu');
 await expect(page.locator('#closeRail')).toBeFocused();
 await page.keyboard.press('Escape');
 await expect(page.locator('#mobileMenu')).toBeFocused();
 await page.click('#mobileMenu');
 await page.click('#closeRail');
 await expect(page.locator('#mobileMenu')).toHaveAttribute('aria-expanded','false');
 await expect(page.locator('#workspaceLink')).toBeInViewport();
 await expect(page.locator('#simulationLink')).toBeInViewport();
 await page.click('#simulationLink');
 await expect(page.locator('#beginVisit')).toBeVisible();
 await page.click('#classic summary');
 await expect(page.locator('#start')).toBeVisible();
 await page.goBack();
 await page.click('#workspaceLink');
 await expect(page.locator('#editor')).toBeVisible();
 await expect(page.locator('#pdf')).toBeDisabled();
});
test('last menu item is reachable from the lab on short screens',async({page})=>{
 await page.setViewportSize({width:320,height:568});
 await page.goto(base+'#laboratorio');
 await page.click('#deny');
 await page.click('#mobileMenu');
 await page.click('#rail a[href="#standards"]');
 await expect(page.locator('#standards')).toBeInViewport();
 await page.goBack();
 await expect(page.locator('#labList')).toBeVisible();
});
test('critérios científicos aparecem só na página do menu',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto(base+'#standards');
 await page.click('#deny');
 await expect(page.locator('#libraryView')).toBeHidden();
 await expect(page.locator('#standards')).toBeVisible();
 await page.click('#standards .sectionBack');
 await expect(page.locator('#libraryView')).toBeVisible();
 await expect(page.locator('#standards')).toBeHidden();
 for(const view of ['catalogo','favoritos','estudos','perfil','laboratorio']){
  await page.click('#mobileMenu');
  await page.click('#rail a[href="#'+view+'"]');
  await expect(page.locator('#standards')).toBeHidden();
  await expect(page.locator('#rail a[href="#'+view+'"]')).toHaveAttribute('aria-current','page');
 }
});
test('busca abre exame e roteiro de pré-natal sem levar o texto pesquisado',async({page})=>{
 await page.goto(base);
 await page.click('#deny');
 await page.fill('#search','creatinina');
 await page.click('#relatedTools a[href="#laboratorio/creatinina"]');
 await page.click('#labBackTop');
 await expect(page.locator('#search')).toHaveValue('creatinina');
 await page.fill('#search','prenatal');
 await page.click('#relatedTools a');
 await expect(page.locator('#visit')).toHaveValue('Pré-natal');
 await expect(page.locator('footer')).toBeHidden();
 await page.fill('#qp','exemplo');
 await expect(page.locator('#pdf')).toBeVisible();
});
test('atalho favorito abre a calculadora e volta ao mesmo botão',async({page})=>{
 await page.goto(base);
 await page.click('#deny');
 await page.fill('#search','PRAM');
 await page.click('#cards .favorite-star');
 const shortcut=page.locator('.shortcuts button').first();
 await expect(shortcut).toContainText('★ PRAM');
 await shortcut.click();
 await expect(page.locator('#calcTitle')).toContainText('PRAM');
 await page.click('#calcBack');
 await expect(shortcut).toBeFocused();
});
