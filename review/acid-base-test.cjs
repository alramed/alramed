const assert = require('node:assert/strict');
const {gap,winter} = require('./acid-base-candidate.cjs');
const base = {adult:true,sameSample:true,unitsReviewed:true,ionUnit:'mmol/L',hco3:20};
const g = {...base,na:140,cl:104,k:4,includeK:false};
const ref = {includeK:false,type:'raw',unit:'mmol/L',low:8,high:16};
const w = {...base,hco3:12,metabolicAcidosis:true,source:'arterial',pressureUnit:'mmHg',pco2:26};
let numeric=0, rejected=0;
for(const includeK of [false,true]){
  for(const [albumin,albuminUnit,delta] of [[2,'g/dL',5],[20,'g/L',5],[3.4,'g/dL',1.5],[40,'g/L',0]]){
    const out=gap({...g,includeK,albumin,albuminUnit});
    assert.equal(out.raw,includeK?20:16);
    assert.equal(out.adjusted,out.raw+delta);
    assert.equal(out.rawPosition,undefined);
    numeric++;
  }
}
for(const [cl,raw,p] of [[125,-5,'below'],[120,0,'below'],[112,8,'within'],[104,16,'within'],[103,17,'above']]){
  const out=gap({...g,cl,reference:ref});
  assert.equal(out.raw,raw);
  assert.equal(out.rawPosition,p);
  assert.equal(out.adjusted,undefined);
  numeric++;
}
for(const [pco2,p] of [[23.9,'below'],[24,'within'],[26,'within'],[28,'within'],[28.1,'above']]){
  const out=winter({...w,pco2});
  assert.deepEqual([out.low,out.expected,out.high,out.position],[24,26,28,p]);
  numeric++;
}
assert.deepEqual(winter({...base,metabolicAcidosis:true}),{status:'experimental',unit:'mmHg',expected:38,low:36,high:40});
numeric++;
assert.equal(gap({...g,na:140.1,reference:{...ref,high:16.1}}).rawPosition,"within");
assert.equal(gap({...g,includeK:true,reference:{...ref,includeK:true,high:20}}).rawPosition,"within");
numeric+=2;
function invalid(fn,input,patches){
  for(const patch of patches){
    const out=fn({...input,...patch});
    assert.equal(out.status,'blocked');
    assert.deepEqual(Object.keys(out),['status','reason']);
    rejected++;
  }
}
const common=[{adult:false},{sameSample:false},{unitsReviewed:false},{ionUnit:'mg/dL'},{hco3:NaN},{hco3:0}];
invalid(gap,g,[...common,{na:'140'},{cl:Infinity},{includeK:undefined},{includeK:true,k:null},
 {albumin:2},{albuminUnit:'g/L'},{albumin:20,albuminUnit:'g/dL'},{albumin:0,albuminUnit:'g/L'},
 ...[{includeK:true},{unit:'mg/dL'},{type:'adjusted'},{low:16},{high:NaN}].map(p=>({reference:{...ref,...p}}))]);
invalid(winter,w,[...common,{metabolicAcidosis:false},{source:'venous'},{pressureUnit:'kPa'},{pco2:0},{pco2:Infinity},{hco3:Number.MAX_VALUE}]);
console.log(numeric,'numeric scenarios;',rejected,'blocks passed');
