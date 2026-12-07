const assert = require('node:assert/strict');
const calc = require('./water-deficit-candidate.cjs');
const base = {ageYears:40,contextReviewed:true,unitsReviewed:true,na:154,naUnit:'mmol/L',
  naSource:'measured',durationHours:48};
const w = {...base,method:'weight',profile:'adult',sex:'male',weightKg:70,
  profileReviewed:true,obesity:false,markedDepletion:false};
const t = {...base,method:'reviewed',tbwReviewed:true,tbwL:42};
let cases=0,blocks=0;
function check(x,tbw,litres,phase){
  const out=calc(x);
  assert.equal(out.status,'experimental');
  assert.equal(out.duration,phase);
  assert.ok(Math.abs(out.tbwL-tbw)<1e-10);
  assert.ok(Math.abs(out.deficitL-litres)<1e-10);
  assert.ok(out.warning.includes('perdas'));
  cases++;
}
for(const [profile,sex,tbw,litres] of [['adult','male',42,4.2],['adult','female',35,3.5],
 ['older','male',38.5,3.85],['older','female',31.5,3.15]]){
  for(const naUnit of ['mmol/L','mEq/L']){
    for(const [durationHours,phase] of [[48,'acute'],[48.01,'chronic'],['unknown','unknown']])
      check({...w,profile,sex,ageYears:profile==='older'?80:40,naUnit,durationHours},tbw,litres,phase);
  }
}
check({...w,sex:'female',weightKg:60,na:166},30,39/7,'acute');
check({...t,obesity:true},42,4.2,'acute');
check({...t,ageYears:18,na:146},42,1.8,'acute');
function reject(input,patches){
  for(const patch of patches){
    const out=calc({...input,...patch});
    assert.equal(out.status,'blocked');
    assert.deepEqual(Object.keys(out),['status','reason']);
    blocks++;
  }
}
reject(w,[{ageYears:17},{ageYears:NaN},{contextReviewed:false},{unitsReviewed:false},
 {na:145},{na:140},{na:Infinity},{na:'154'},{naUnit:'mg/dL'},{naSource:'corrected'},
 {durationHours:-1},{durationHours:null},{durationHours:'48'},{method:'auto'},
 {profile:'auto'},{sex:undefined},{profileReviewed:false},{obesity:true},{obesity:undefined},
 {markedDepletion:true},{weightKg:0},{weightKg:Infinity},{tbwL:42},{fraction:.7}]);
reject(t,[{tbwL:0},{tbwL:'42'},{tbwReviewed:false},{weightKg:70},{profile:'adult'},
 {tbwL:Number.MAX_VALUE,na:300}]);
console.log(cases,'numeric scenarios;',blocks,'blocks passed');
