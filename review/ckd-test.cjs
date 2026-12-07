const assert = require('node:assert/strict');
const estimate = require('./ckd-candidate.cjs');
const html = require('node:fs').readFileSync(__dirname+'/../index.html','utf8');
const body = html.match(/const k=female\?0\.7:0\.9,x=cr\/k;.*?(?=\$\('score'\))/)[0];
const site = new Function('current','female','age','cr','extra',body+'return v');
const base = {stable:true,assaysVerified:true,age:60,sex:'female',method:'combined',
  cr:1,crUnit:'mg/dL',cys:1,cysUnit:'mg/L'};
let count = 0;
for (const sex of ['female','male'])
for (const age of [18,60,85,120])
for (const cr of [.5,sex==='female'?.7:.9,2])
for (const method of ['cr','combined'])
for (const cys of method==='cr'?[undefined]:[.5,.8,2]) {
  const input = {...base,sex,age,cr,method,cys};
  const expected = site({formula:method==='cr'?'cr':'cys'},sex==='female',age,cr,cys);
  const out = estimate(input);
  assert.ok(Math.abs(out.egfrMlMinPer173m2-expected)<1e-10);
  assert.equal(out.egfrMlMin,undefined);
  assert.deepEqual(estimate({...input,race:'ignored'}),out);
  for (const bsaM2 of [1.4,1.73,2.2])
    assert.ok(Math.abs(estimate({...input,bsaM2,bsaVerified:true}).egfrMlMin-expected*bsaM2/1.73)<1e-10);
  count++;
}
const bad = [{age:17},{age:121},{age:40.5},{sex:''},{stable:false},{assaysVerified:false},
  {method:''},{cr:0},{cr:NaN},{crUnit:'µmol/L'},{cys:undefined},{cys:Infinity},
  {cysUnit:'mg/dL'},{bsaM2:1.8},{bsaVerified:true,bsaM2:-1},{bsaVerified:true,bsaM2:Infinity}];
for (const patch of bad) assert.equal(estimate({...base,...patch}).status,'blocked');
console.log(count,'comparisons;',bad.length,'blocked');
