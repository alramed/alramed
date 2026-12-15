const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const base='http://127.0.0.1:4173/';
test('account opens inline on demand, with no Google request before sign-in',async({page})=>{
  const external=[];
  page.on('request',r=>{if(!r.url().startsWith(base))external.push(r.url())});
  await page.goto(base+'#perfil');
  await page.locator('#deny').click();
  const panel=page.locator('#accountPanel summary');
  const frame=page.frameLocator('#accountBody iframe');
  await expect(page.locator('iframe')).toHaveCount(0);
  await panel.click();
  await expect(frame.locator('#enter')).toBeVisible();
  await expect(frame.locator('header')).toBeHidden();
  await expect(page).toHaveURL(base+'#perfil');
  await page.locator('#theme').click();
  await expect(frame.locator('body')).toHaveClass(/dark/);
  await panel.click();
  await panel.click();
  await expect(page.locator('#accountBody iframe')).toHaveCount(1);
  expect(page.context().pages()).toHaveLength(1);
  expect(external).toEqual([]);
  await page.goto(base+'conta/');
  await expect(page).toHaveURL(base+'#perfil');
  await expect(frame.locator('#enter')).toBeEnabled();
  expect(external).toEqual([]);
  await page.goto(base+'#politica-de-privacidade');
  await expect(page.getByText(/A conta online é opcional/)).toBeVisible();
});
async function simulateAccount(page){
  const ui=fs.readFileSync('conta/ui.mjs','utf8').replace(/^import .*$/gm,'').replace('export function','function');
  const codec=fs.readFileSync('conta/catalog.mjs','utf8').replaceAll('export function','function');
  const validate=fs.readFileSync('conta/firebase.mjs','utf8').split('export function googleAccount')[0].replace('export function','function');
  await page.context().route('**/conta/account.js*',route=>route.fulfill({contentType:'application/javascript',body:validate+codec+ui+`
    document.body.dataset.mockAccount='ready';
    mount(remember=>({
      identity:()=>({name:'Teste',photo:'https://example.org/untrusted'}),
      resume:async()=>remember?'test@example.org':null,
      saveList:async(k,ids)=>window[k]=ids,readList:async k=>window[k],enter:async()=>'test@example.org',save:async data=>window.saved=data,
      read:async()=>({nickname:'Bia',extra:'ignore'}),exit:async()=>{},remove:async()=>{}
    }));`}));
}
// WebKit can serve frame resources via the service worker before page.route.
// Keep the real bundle and worker in the smoke test above. Stub only these cases.
test.describe('controlled account responses',()=>{
test.use({serviceWorkers:'block'});
test('explicit profile transfers and independent removal with simulated account',async({page})=>{
  await simulateAccount(page);
  await page.goto(base+'conta/');
  await expect(page.locator('body')).toHaveAttribute('data-mock-account','ready');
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
  await page.getByText('Favoritos',{exact:true}).click();
  await page.locator('#send-fav').click();
  await expect(page.locator('#status')).toContainText('Permita');
  await page.evaluate(()=>{
    localStorage.setItem('alramed-consent-v1',JSON.stringify({theme:false,fav:true,study:true,profile:true}));
    localStorage.setItem('alramed-favorites-v1',JSON.stringify(['Wells — TEP']));
    localStorage.setItem('alramed-study-v1',JSON.stringify([{title:'Wells — TEP',area:'Emergência',reviewed:true,patient:'fake'}]));
  });
  await page.getByText('Meus estudos',{exact:true}).click();
  for(const kind of ['fav','study']){
    await page.locator('#send-'+kind).click();
    await expect(page.locator('#status')).toContainText('atualizada');
    expect(await page.evaluate(k=>window[k],kind)).toEqual([kind==='fav'?1:-1]);
    const key=kind==='fav'?'alramed-favorites-v1':'alramed-study-v1';
    await page.evaluate(k=>localStorage.removeItem(k),key);
    await page.locator('#restore-'+kind).click();
    await expect(page.locator('#status')).toContainText('restaurada');
    await page.locator('#clear-'+kind).click();
    await expect(page.locator('#status')).toContainText('apagada');
    expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)).toEqual(kind==='fav'?['Wells — TEP']:[{title:'Wells — TEP',area:'Emergência',reviewed:true}]);
  }
  await page.locator('#exit').click();
  await expect(page.locator('#identity')).toBeEmpty();
  await page.locator('#enter').click();
  await page.getByText('Gerenciar conta',{exact:true}).click();
  await page.locator('#remove').click();
  await expect(page.locator('#status')).toContainText('excluídos');
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('alramed-profile-v1')))).toEqual({nickname:'Bia',course:'',semester:'',institution:''});
});

test('local profile still works when the online panel cannot load',async({page})=>{
  await page.context().route('**/conta/account.js*',route=>route.abort());
  await page.goto(base+'#perfil');
  await page.locator('#deny').click();
  await page.locator('#accountPanel summary').click();
  await expect(page.locator('#accountHelp')).toContainText('Não foi possível');
  await page.locator('#nickname').fill('Lia');
  await page.locator('#academic button[type=submit]').click();
  await expect(page.locator('#profileGreeting')).toContainText('Lia');
  await expect(page.locator('#retryAccount')).toBeVisible();
});
test('embedded session stays available across views and clears on sign-out',async({page})=>{
  await simulateAccount(page);
  await page.goto(base+'#perfil');
  await page.locator('#accept').click();
  const summary=page.locator('#accountPanel summary');
  await summary.click();
  const frame=page.frameLocator('#accountBody iframe');
  await expect(frame.locator('body')).toHaveAttribute('data-mock-account','ready');
  await frame.locator('#enter').click();
  await expect(page.locator('#accountTitle')).toHaveText('Conta conectada');
  await expect(frame.locator('#status')).toContainText('Você entrou');
  await frame.locator('#permissions').click();
  await expect(page.locator('#allowProfile')).toBeVisible();
  await page.locator('#saveChoice').click();
  await frame.getByText('Meus estudos',{exact:true}).click();
  await expect(frame.locator('#restore-study')).toBeVisible();
  await expect.poll(()=>frame.locator('main').evaluate(el=>el.scrollHeight<=el.ownerDocument.defaultView.innerHeight)).toBe(true);
  await frame.locator('#continueProfile').click();
  await expect(page.locator('#academicHeading')).toBeFocused();
  await expect(page.locator('#accountPanel')).not.toHaveAttribute('open','');
  await page.locator('#profileStudy').click();
  await page.goBack();
  await summary.click();
  await expect(frame.locator('#identity')).toHaveText('test@example.org');
  page.once('dialog',d=>d.accept());
  await frame.locator('#restore').click();
  await expect(page.locator('#nickname')).toHaveValue('Bia');
  await frame.locator('#exit').click();
  await expect(frame.locator('#identity')).toBeEmpty();
  await expect(page.locator('#accountTitle')).toHaveText('Conta gratuita');
});
test('optional tab session survives reload, exits and leaves guest navigation available',async({page})=>{
  await page.setViewportSize({width:360,height:760});
  await simulateAccount(page);
  await page.goto(base+'#conta');
  await page.locator('#deny').click();
  const frame=page.frameLocator('#accountBody iframe');
  await expect(frame.locator('#remember')).not.toBeChecked();
  await frame.locator('#enter').click();
  await expect(frame.locator('#duration')).toContainText('atualizar');
  await page.reload();
  await expect(page.locator('#accountBody iframe')).toHaveCount(0);
  await page.locator('#accountPanel summary').click();
  await frame.locator('#remember').check();
  await frame.locator('#enter').click();
  await expect(frame.locator('#displayName')).toHaveText('Teste');
  await expect(frame.locator('#photo')).not.toHaveAttribute('src',/.+/);
  await page.reload();
  await expect(frame.locator('#status')).toContainText('Sessão retomada');
  await expect(page.locator('#accountTitle')).toHaveText('Conta conectada');
  await expect(frame.locator('#identity')).toHaveText('test@example.org');
  expect(await frame.locator('body').evaluate(b=>b.scrollWidth<=b.ownerDocument.defaultView.innerWidth)).toBe(true);
  await frame.locator('#exit').click();
  await expect(frame.locator('#remember')).not.toBeChecked();
  await page.reload();
  await expect(page.locator('#accountBody iframe')).toHaveCount(0);
  await page.locator('#profileFav').click();
  await expect(page).toHaveURL(base+'#favoritos');
});
});
