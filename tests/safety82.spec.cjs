const {test,expect}=require('@playwright/test');
test('numeric fields reject omissions, extremes and step errors without stale scores',async({page})=>{
 await page.goto('http://127.0.0.1:4173/');
 const count=await page.evaluate(()=>{
  let count=0;
  for(const d of data.filter(x=>x.kind==='numeric')){
   openCalc(d);
   const fields=[...document.querySelectorAll('#criteria input,#criteria select')];
   const confirm=()=>{$('confirmed').checked=true;$('confirmed').dispatchEvent(new Event('change',{bubbles:true}))};
   for(const f of fields)if(f.tagName==='SELECT')f.selectedIndex=1;else f.value=f.min;
   for(const f of fields){
    const select=f.tagName==='SELECT', saved=f.value;
    if(!select)count++;
    for(const v of select?['']:['',-999,999999,Number(f.min)+Number(f.step)/2]){
     confirm();
     if($('score').textContent==='—')throw Error(d.title+' baseline');
     f.value=String(v);
     f.dispatchEvent(new Event('input',{bubbles:true}));
     if($('confirmed').checked||$('score').textContent!=='—')throw Error('stale '+d.title);
     confirm();
     if($('score').textContent!=='—'||f.getAttribute('aria-invalid')!=='true'||!$('interpretation').textContent.includes(f.getAttribute('aria-label'))||document.querySelector('#referenceRanges [aria-current=true]'))throw Error(d.title+' '+f.outerHTML+' '+v);
     f.value=saved;
    }
    if(!select){f.value=f.max;confirm();if(/NaN|Infinity|—/.test($('score').textContent))throw Error(d.title+' max');f.value=saved}
   }
  }
  return count;
 });
 expect(count).toBe(15);
});
test('all 52 forms open without runtime errors or inherited scores',async({page})=>{
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:4173/');
 expect(await page.evaluate(()=>{
  for(const d of data){
   $('referenceRanges').textContent='SENTINELA';
   openCalc(d);
   if($('confirmed').checked||$('score').textContent!=='—'||!$('referenceRanges').children.length||$('referenceRanges').textContent.includes('SENTINELA'))throw Error(d.title);
   if(d.title.startsWith('CKD-EPI')&&!$('referenceRanges').textContent.includes('mL/min/1,73 m²'))throw Error(d.title);
  }
  return data.length;
 })).toBe(52);
 expect(errors).toEqual([]);
});
