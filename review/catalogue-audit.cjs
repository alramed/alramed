// Read-only browser audit of the local catalogue against the approval ledger.
const {chromium}=require('@playwright/test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..');
async function auditCatalogue(page,url) {
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(url);
    const active=await page.evaluate(()=>data.map(d=>d.title));
    const rows=fs.readFileSync(path.join(root,'APPROVAL-MATRIX.md'),'utf8').split('\n')
      .filter(l=>l.startsWith('| ') && !l.startsWith('| Ferramenta '))
      .map(l=>l.split('|').slice(1,-1).map(s=>s.trim())).filter(r=>r.length===8);
    const held=rows.filter(r=>r[1]==='Suspensa').map(r=>r[0]);
    assert.equal(new Set([...active,...held]).size,active.length+held.length);
    assert.deepEqual([...active].sort(),rows.filter(r=>r[1]==='Ativa provisória').map(r=>r[0]).sort());
    for(const name of ['index.html','sw.js','manifest.webmanifest','icon.svg']){
      const source=fs.readFileSync(path.join(root,name),'utf8');
      for(const title of held) assert.ok(!source.includes(title),name+' contains '+title);
    }
    assert.equal(rows.length,active.length+held.length);
    const headings=await page.locator('#cards .card h3').allTextContents();
    assert.deepEqual(headings.sort(),[...active].sort());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    return {active:active.length,held:held.length,high:rows.filter(r=>r[1]==='Ativa provisória'&&r[6]==='Alta').length};
}
module.exports = {auditCatalogue};

if (require.main === module) {
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
    try {
      const page=await browser.newPage({viewport:{width:390,height:844}});
      console.log(await auditCatalogue(page,pathToFileURL(path.join(root,'index.html')).href));
    } finally {await browser.close();}
  })().catch(e=>{console.error(e);process.exitCode=1;});
}
