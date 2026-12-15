const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const base='http://127.0.0.1:4173/';
test('account opens separately, with no Google request before user action',async({page})=>{
  const external=[];
  page.on('request',r=>{if(!r.url().startsWith(base))external.push(r.url())});
  await page.goto(base+'#perfil');
  await page.locator('#deny').click();
  await expect(page.locator('.account-link a')).toHaveAttribute('href','./conta/');
  await page.goto(base+'conta/');
  await expect(page.locator('#enter')).toBeEnabled();
  expect(external).toEqual([]);
  await page.goto(base+'#politica-de-privacidade');
  await expect(page.getByText(/A conta online é opcional/)).toBeVisible();
});
test('explicit profile transfers and independent removal with simulated account',async({page})=>{
  const ui=fs.readFileSync('conta/ui.mjs','utf8').replace(/^import .*$/m,'').replace('export function','function');
  const validate=fs.readFileSync('conta/firebase.mjs','utf8').split('export function googleAccount')[0].replace('export function','function');
  await page.route('**/conta/account.js',route=>route.fulfill({contentType:'application/javascript',body:validate+ui+`
    mount(()=>({
      enter:async()=>'test@example.org',save:async data=>window.saved=data,
      read:async()=>({nickname:'Bia',extra:'ignore'}),exit:async()=>{},remove:async()=>{}
    }));`}));
  await page.goto(base+'conta/');
  await page.locator('#enter').click();
  await page.locator('#send').click();
  await expect(page.locator('#status')).toContainText('permita');
  await page.evaluate(()=>{
    localStorage.setItem('alramed-consent-v1',JSON.stringify({theme:false,fav:false,profile:true}));
    localStorage.setItem('alramed-profile-v1',JSON.stringify({nickname:'Lia',score:2}));
  });
  page.once('dialog',d=>d.dismiss());
  await page.locator('#send').click();
  await expect(page.locator('#status')).toContainText('cancelado');
  expect(await page.evaluate(()=>window.saved)).toBeUndefined();
  page.on('dialog',d=>d.accept());
  await page.locator('#send').click();
  await expect(page.locator('#status')).toContainText('salvo');
  expect(await page.evaluate(()=>window.saved)).toEqual({nickname:'Lia',course:'',semester:'',institution:''});
  await page.locator('#restore').click();
  await expect(page.locator('#status')).toContainText('restaurado');
  await page.locator('#exit').click();
  await expect(page.locator('#identity')).toBeEmpty();
  await page.locator('#enter').click();
  await page.locator('summary').click();
  await page.locator('#remove').click();
  await expect(page.locator('#status')).toContainText('excluídos');
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('alramed-profile-v1')))).toEqual({nickname:'Bia',course:'',semester:'',institution:''});
});
