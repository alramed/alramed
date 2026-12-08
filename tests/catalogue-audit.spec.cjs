const {test,expect} = require('@playwright/test');
const {auditCatalogue} = require('../review/catalogue-audit.cjs');
test('catalogue matches approval matrix and excludes suspended tools',async({page},info)=>{
  await page.setViewportSize({width:390,height:844});
  const counts=await auditCatalogue(page,'http://127.0.0.1:4173/');
  await info.attach('catalogue.json',{body:JSON.stringify(counts),contentType:'application/json'});
  expect(counts.active).toBe(52);
  expect(counts.held).toBe(20);
});
