// Read-only browser audit of the local catalogue against the approval ledger.
const {chromium}=require('@playwright/test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(pathToFileURL(path.join(root,'index.html')).href);
    const [active,held]=await page.evaluate(()=>[data,suspendedCalculators].map(ds=>ds.map(d=>d.title)));
    const rows=fs.readFileSync(path.join(root,'APPROVAL-MATRIX.md'),'utf8').split('\n')
      .filter(l=>l.startsWith('| ') && !l.startsWith('| Ferramenta '))
      .map(l=>l.split('|').slice(1,-1).map(s=>s.trim())).filter(r=>r.length===8);
    assert.equal(new Set([...active,...held]).size,active.length+held.length);
    for(const [items,status] of [[active,'Ativa provisória'],[held,'Suspensa']]){
      assert.deepEqual([...items].sort(),rows.filter(r=>r[1]===status).map(r=>r[0]).sort());
    }
    assert.equal(rows.length,active.length+held.length);
    const headings=await page.locator('#cards .card h3').allTextContents();
    assert.deepEqual(headings.sort(),[...active].sort());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    console.log({active:active.length,held:held.length,high:rows.filter(r=>r[1]==='Ativa provisória'&&r[6]==='Alta').length});
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
