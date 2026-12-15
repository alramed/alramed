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
