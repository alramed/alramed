const assert = require('node:assert/strict');
const calc = require('./osmolality-candidate.cjs');
const base = {adult:true,sameSample:true,unitsReviewed:true,sodiumSource:'measured',
  naMmolL:140,glucose:180,glucoseUnit:'mg/dL'};
const sample = {measured:310,measuredUnit:'mOsm/kg'};
const full = {...base,...sample,bunMgDl:28,ethanol:38,ethanolUnit:'mg/dL'};
const near = (a,b)=>assert.ok(Number.isFinite(a) && Math.abs(a-b)<1e-9);
let count=0;
for(const glucose of [{},{glucose:10,glucoseUnit:'mmol/L'}]){
  for(const [source,u] of [[{bunMgDl:28},10],[{ureaMmolL:10},10],[{ureaMgDl:60},9.99]]){
    const x={...base,...glucose,...source};
    const a=calc(x);
    near(a.effective,290);
    near(a.total,290+u);
    near(a.iowa,291.5+u);
    assert.ok(!('iowaGap' in a));
    const b=calc({...x,...sample});
    near(b.iowaGap,18.5-u);
    assert.equal(b.iowaResidual,null);
    assert.ok(b.warning);
    for(const ethanol of [0,38]){
      const c=calc({...x,...sample,ethanol,ethanolUnit:'mg/dL'});
      near(c.iowaGap,18.5-u);
      near(c.iowaResidual,(ethanol===0?18.5:8.5)-u);
    }
    count+=4;
  }
}
near(calc({...full,measured:300}).iowaGap,-1.5);
near(calc({...full,measured:301.5}).iowaGap,0);
const bad=[{adult:false},{sameSample:false},{unitsReviewed:false},{sodiumSource:'corrected'},
 {naMmolL:Infinity},{naMmolL:Number.MAX_VALUE},{glucose:'180'},{glucoseUnit:'g/L'},
 {ureaMgDl:60},{ureaMmolL:10},{bunMgDl:-1},{bunMgDl:null},{ethanol:null},
 {ethanol:-1},{ethanolUnit:'g/L'},{measuredUnit:'mOsm/L'},{measured:NaN},{measured:0}];
for(const patch of bad) assert.equal(calc({...full,...patch}).status,'blocked');
for(const x of [base,{...base,bunMgDl:28,ethanol:38},{...base,bunMgDl:28,...sample,ethanolUnit:'mg/dL'}])
  assert.equal(calc(x).status,'blocked');
console.log(count+2,'numeric scenarios;',bad.length+3,'blocks passed');
