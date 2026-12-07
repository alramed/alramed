// Synthetic arithmetic fixtures only. No clinical API.
const assert = require('node:assert/strict');
function evaluate(method, x) {
  const read = key => {
    const v = x[key];
    if (!Number.isFinite(v) || v < 0 || (v === 0 && key !== 'bunMgDl')) throw RangeError(key);
    return v;
  };
  const na = () => read('naMmolL');
  const glucose = () => read('glucoseMgDl');
  const osm = () => 2*na() + 1.15*glucose()/18 + read('bunMgDl')/2.8;
  const ag = () => na()-read('clMmolL')-read('hco3MmolL');
  switch (method) {
    case 'sodium':
      if (![1.6,2.4].includes(x.factor) || glucose()<100) throw RangeError();
      return na()+x.factor*(glucose()-100)/100;
    case 'osm': return osm();
    case 'gap':
      if (x.sameSample!==true || x.ethanolAbsent!==true) throw RangeError();
      return read('measuredMosmKg')-osm();
    case 'ag': return ag();
    case 'adjusted': return ag()+2.5*(4-read('albuminGDl'));
    case 'water':
      if (na()<=145 || x.tbwReviewed!==true) throw RangeError();
      return read('tbwL')*(na()/140-1);
    case 'winter': {
      if (x.metabolicAcidosis!==true) throw RangeError();
      const p = 1.5*read('hco3MmolL')+8;
      return [p-2,p+2];
    }
    default: throw RangeError();
  }
}
const a={naMmolL:140,glucoseMgDl:180,bunMgDl:28,clMmolL:104,hco3MmolL:20};
const g={...a,sameSample:true,ethanolAbsent:true,measuredMosmKg:300};
const w={naMmolL:154,tbwL:42,tbwReviewed:true};
const cases=[
 ['sodium',{...a,glucoseMgDl:400,factor:1.6},144.8],
 ['sodium',{...a,glucoseMgDl:400,factor:2.4},147.2],
 ['osm',a,301.5],['gap',g,-1.5],['gap',{...g,measuredMosmKg:310},8.5],
 ['ag',a,16],['adjusted',{...a,albuminGDl:2},21],
 ['adjusted',{...a,albuminGDl:4},16],['water',w,4.2],
 ['winter',{hco3MmolL:12,metabolicAcidosis:true},[24,28]]
];
for(const [m,x,y] of cases){
  const actual=evaluate(m,x);
  if(Array.isArray(y)) assert.deepEqual(actual,y);
  else assert.ok(Math.abs(actual-y)<1e-9,m);
}
const invalid=[
 ['sodium',a],['sodium',{...a,glucoseMgDl:90,factor:1.6}],
 ['osm',{...a,bunMgDl:undefined,ureaMgDl:60}],['osm',{...a,glucoseMgDl:Infinity}],
 ['gap',{...g,sameSample:false}],['gap',{...g,ethanolAbsent:false}],
 ['ag',{...a,clMmolL:'104'}],['adjusted',{...a,albuminGL:20}],
 ['water',{...w,naMmolL:145}],['water',{...w,tbwReviewed:false}],
 ['winter',a],['winter',{...a,metabolicAcidosis:true,hco3MmolL:NaN}]
];
for(const [m,x] of invalid) assert.throws(()=>evaluate(m,x),RangeError);
console.log(cases.length,'reference cases;',invalid.length,'rejections passed');
