const {test,expect}=require('@playwright/test');
async function open(page,query,width){
 await page.setViewportSize({width,height:800});
 await page.goto('http://127.0.0.1:4173/');
 await page.locator('#deny').click();
 await page.locator('#search').fill(query);
 await page.locator('#cards .primary').first().click();
}
test('section shortcuts preserve selections, confirmation and the original source',async({page})=>{
 await open(page,'Wells',320);
 const inputs=page.locator('#criteria input');
 await inputs.first().check();
 await page.locator('#confirmed').check();
 await expect(page.locator('#score')).toHaveText('3');
 await expect(page.locator('#reviewMissing')).toBeHidden();
 await expect(page.locator('#fieldStatus')).toBeEmpty();
 const source=await page.locator('#reference a').getAttribute('href');
 for(const id of ['resultPanel','sourceTitle','assessmentFields']){
  await page.locator('[data-jump="'+id+'"]').click();
  await expect(page.locator('#'+id)).toBeFocused();
  await expect(page.locator('#'+id)).toBeInViewport();
  await expect(page.locator('#confirmed')).toBeChecked();
  await expect(page.locator('#score')).toHaveText('3');
 }
 await expect(page.locator('#reference a')).toHaveAttribute('href',source);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await inputs.first().uncheck();
 await expect(page.locator('#confirmed')).not.toBeChecked();
 await expect(page.locator('#score')).toHaveText('—');
});
test('long selections, pending field and reset on mobile',async({page})=>{
 await open(page,'PRAM',360);
 const selects=page.locator('#criteria select');
 await selects.last().selectOption({index:4});
 const detail=page.locator('.option-detail').last();
 await expect(detail).toBeVisible();
 await expect(detail).toHaveText(await selects.last().locator('option:checked').innerText());
 await expect(page.locator('#fieldStatus')).toHaveText('1 de 5 campos preenchidos');
 await page.locator('#confirmed').check();
 await page.locator('#reviewMissing').click();
 await expect(selects.first()).toBeFocused();
 await expect(page.locator('#risk')).toHaveText('Avaliação incompleta');
 await selects.first().selectOption({index:1});
 await expect(page.locator('#reviewMissing')).toBeHidden();
 await page.locator('#form button[type=reset]').click();
 await expect(detail).toBeEmpty();
 await expect(page.locator('#fieldStatus')).toHaveText('0 de 5 campos preenchidos');
 await page.locator('#close').click();
 await expect(page.locator('#fieldStatus')).toBeEmpty();
});
test('invalid numeric field remains pending on tablet',async({page})=>{
 await open(page,'CKD-EPI',820);
 await page.locator('#theme').click();
 await page.locator('#criteria select').selectOption({index:1});
 const fields=page.locator('#criteria input');
 await fields.first().fill('-1');
 await fields.last().fill('1');
 await page.locator('#confirmed').check();
 await page.locator('#reviewMissing').click();
 await expect(fields.first()).toBeFocused();
 await expect(fields.first()).toHaveAttribute('aria-invalid','true');
 await expect(page.locator('#score')).toHaveText('—');
 await fields.first().fill('40');
 await expect(page.locator('#reviewMissing')).toBeHidden();
 await expect(page.locator('#confirmed')).not.toBeChecked();
});
