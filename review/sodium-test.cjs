const assert = require('node:assert/strict');
const calc = require('./sodium-candidate.cjs');
const base = {adult:true,pairedSample:true,unitsReviewed:true,sodium:130,
  sodiumUnit:'mmol/L',glucose:300,glucoseUnit:'mg/dL',method:'Katz'};
let count=0;
for(const [mg,k,h] of [[100,130,130],[180,131.28,131.92],[300,133.2,134.8],
                       [399,134.784,137.176],[400,134.8,137.2]]) {
  for(const [method,expected] of [['Katz',k],['Hillier',h]]) {
    for(const [glucose,glucoseUnit] of [[mg,'mg/dL'],[mg/18,'mmol/L']]) {
      for(const sodiumUnit of ['mmol/L','mEq/L']) {
        const out=calc({...base,method,glucose,glucoseUnit,sodiumUnit});
        assert.equal(out.status,'experimental');
        assert.equal(out.measuredMmolL,130);
        assert.ok(Math.abs(out.correctedMmolL-expected)<1e-10);
        count++;
      }
    }
  }
}
const bad=[{adult:false},{pairedSample:false},{unitsReviewed:false},{method:undefined},
 {method:'auto'},{method:4},{glucoseUnit:'g/L'},{sodiumUnit:'mg/dL'},
 {sodium:0},{sodium:NaN},{sodium:'130'},{glucose:Infinity},{glucose:'300'},
 {glucose:99.99},{glucose:400.01},{glucose:600},{glucose:22.23,glucoseUnit:'mmol/L'},
 {sodium:Number.MAX_VALUE}];
for(const patch of bad){
  const out=calc({...base,...patch});
  assert.equal(out.status,'blocked');
  assert.ok(!('correctedMmolL' in out));
}
console.log(count,'numeric cases and',bad.length,'blocks passed');
