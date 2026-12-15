const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/';
async function addPram(page){
 await page.locator('#mobileTabs a[href="#estudos"]:visible, #navStudy:visible').last().click();
 await expect(page.locator('#inicio')).toBeHidden();
 await page.locator('#studyArea').selectOption('Pediatria');
 await page.locator('#studyTool').selectOption('PRAM — Asma pediátrica');
 await page.locator('#studyAdd').click();
}
test('temporary study list, calculator return and independent subjects',async({page})=>{
 await page.goto(base);
 await page.locator('#deny').click();
 await addPram(page);
 await page.locator('#studyList button').first().click();
 await expect(page.locator('#calcTitle')).toHaveText('PRAM — Asma pediátrica');
 await page.locator('#criteria select').first().selectOption({index:1});
 await page.locator('#close').click();
 await expect(page.locator('#criteria select')).toHaveCount(0);
 const check=page.locator('#studyList input');
 await expect(check).not.toBeChecked();
 await check.check();
 await expect(page.locator('#studyProgress')).toHaveJSProperty('value',1);
 await page.locator('#studyArea').selectOption('Emergência');
 await expect(check).toHaveCount(0);
 await page.locator('#studyArea').selectOption('Pediatria');
 await expect(check).toBeChecked();
 expect(await page.evaluate(()=>localStorage.getItem('alramed-study-v1'))).toBeNull();
 await page.reload();
 await expect(check).toHaveCount(0);
});
test('study-only consent, persisted progress and revocation',async({page})=>{
 await page.goto(base);
 await page.locator('#custom').click();
 await page.locator('#allowStudy').check();
 await page.locator('#saveChoice').click();
 await addPram(page);
 await page.locator('#studyList input').check();
 await page.reload();
 await expect(page.locator('#estudos')).toBeVisible();
 await expect(page.locator('#studyList input')).toBeChecked();
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('alramed-study-v1')))).toEqual([{area:'Pediatria',title:'PRAM — Asma pediátrica',reviewed:true}]);
 await page.locator('#studySettings').click();
 await page.locator('#allowStudy').uncheck();
 await page.locator('#saveChoice').click();
 await expect(page.locator('#studyList input')).toHaveCount(0);
 expect(await page.evaluate(()=>localStorage.getItem('alramed-study-v1'))).toBeNull();
});
test('mobile tabs preserve temporary reviews during history navigation',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto(base);
 await page.locator('#deny').click();
 await expect(page.locator('#estudos')).toBeHidden();
 await addPram(page);
 await page.locator('#studyList input').check();
 await page.locator('#mobileTabs a[href="#inicio"]').click();
 await expect(page.locator('#inicio')).toBeVisible();
 await expect(page.locator('#estudos')).toBeHidden();
 await page.goBack();
 await expect(page.locator('#estudos')).toBeVisible();
 await expect(page.locator('#studyList input')).toBeChecked();
 await expect(page.locator('#mobileTabs a[href="#estudos"]')).toHaveAttribute('aria-current','page');
});

test('next review skips completed items and requires manual completion',async({page})=>{
 await page.goto(base);
 await page.locator('#deny').click();
 await addPram(page);
 const title=await page.locator('#studyTool').inputValue();
 await page.locator('#studyAdd').click();
 const checks=page.locator('#studyList input');
 await checks.first().check();
 await page.locator('#studyNext').click();
 await expect(page.locator('#calcTitle')).toHaveText(title);
 await page.locator('#close').click();
 await expect(checks.last()).not.toBeChecked();
 await checks.last().check();
 await expect(page.locator('#studyNext')).toBeHidden();
});
