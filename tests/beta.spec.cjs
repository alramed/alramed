const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const base='http://127.0.0.1:4173/';
test('direct legal links expose the same contact as the repository',async({page})=>{
 await page.setViewportSize({width:360,height:800});
 for(const [id,file] of [['termos-de-uso','TERMOS-DE-USO.md'],['politica-de-privacidade','PRIVACIDADE.md']]){
  await page.goto(base+'#'+id);
  const section=page.locator('details').filter({has:page.locator('#'+id)});
  await expect(section).toHaveJSProperty('open',true,{timeout:3000});
  const address='mailto:alramed.workspace@gmail.com';
  await expect(section.locator('a[href^="mailto:"]').first()).toHaveAttribute('href',address);
  await expect(section.locator('a[href^="mailto:"]').first()).toBeVisible();
  expect(fs.readFileSync(file,'utf8')).toContain(address);
 }
});

test('privacy settings can be opened directly and optional storage refused',async({page})=>{
 await page.goto(base+'#privacy');
 await expect(page.locator('#manage')).toBeVisible();
 await page.locator('#manage').click();
 await page.locator('#deny').click();
 await expect(page.locator('#consent')).toBeHidden();
 await expect(page.locator('#cards .card')).toHaveCount(52);
 expect(await page.evaluate(()=>Object.keys(localStorage))).toEqual(['alramed-consent-v1']);
});
