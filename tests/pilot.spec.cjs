const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/';
test('student pilot only prepares the three selected answers locally',async({page})=>{
 await page.setViewportSize({width:320,height:780});
 const requests=[];
 page.on('request',r=>requests.push([r.method(),r.url()]));
 await page.goto(base+'piloto/');
 const mail=page.locator('#mail');
 await expect(mail).toBeHidden();
 await expect(page.locator('input:not([type=radio]),textarea')).toHaveCount(0);
 const groups=page.locator('fieldset');
 for(const [i,name] of ['Fácil','Com dificuldade','Não consegui'].entries()){
  await groups.nth(i).getByRole('radio',{name,exact:true}).check();
 }
 await expect(page.locator('#count')).toHaveText('3 de 3');
 const draft=new URL(await mail.getAttribute('href'));
 expect(draft.protocol).toBe('mailto:');
 expect(draft.pathname).toBe('alramed.workspace@gmail.com');
 expect(draft.searchParams.get('body')).toBe('Busca e referência — Fácil\r\nFavoritos — Com dificuldade\r\nLista de estudos — Não consegui');
 await groups.last().getByRole('radio',{name:'Não tentei'}).check();
 await expect(mail).toHaveAttribute('href',/tentei$/);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect(await page.evaluate(()=>[localStorage.length,sessionStorage.length,document.cookie])).toEqual([0,0,'']);
 await page.getByRole('button',{name:'Limpar respostas'}).click();
 await expect(page.locator('#count')).toHaveText('0 de 3');
 await expect(mail).not.toHaveAttribute('href',/.+/);
 await expect(page.locator('#copy')).toBeHidden();
 for(const [method,url] of requests){
  expect(method).toBe('GET');
  expect([base+'piloto/',base+'piloto/piloto.js',base+'piloto/piloto.css',base+'icon.svg',base+'favicon.ico']).toContain(url);
 }
});
test('guest can complete the pilot tasks in a separate tab',async({page,context,browserName})=>{
 test.skip(browserName!=='chromium','End-to-end pilot journey');
 await page.goto(base+'piloto/');
 const opened=context.waitForEvent('page');
 await page.getByRole('link',{name:/Abrir ALRAMED/}).click();
 const app=await opened;
 await app.setViewportSize({width:390,height:844});
 await app.locator('#deny').click();
 await app.locator('#search').fill('Wells');
 await app.locator('#cards .card').filter({hasText:'Wells — TEP'}).getByRole('button',{name:'Abrir calculadora'}).click();
 await app.getByRole('button',{name:'Referências',exact:true}).click();
 await expect(app.locator('#reference a')).toBeInViewport();
 await app.locator('#close').click();
 await app.locator('#search').fill('Katz');
 await app.locator('#cards .favorite-star').click();
 await app.locator('#mobileTabs a[href="#favoritos"]').click();
 await expect(app.locator('#cards h3')).toHaveText('Katz — independência');
 await app.locator('#mobileTabs a[href="#estudos"]').click();
 await app.locator('#studyArea').selectOption('Pediatria');
 await app.locator('#studyTool').selectOption('PRAM — Asma pediátrica');
 await app.locator('#studyAdd').click();
 await app.getByRole('button',{name:'Estudar PRAM — Asma pediátrica'}).click();
 await app.locator('#close').click();
 await expect(app.locator('#studyList')).toContainText('PRAM');
 await expect(page.locator('#count')).toHaveText('0 de 3');
});
