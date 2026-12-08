const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {dvt,curb65,abcd2}=require('./independent-arithmetic.cjs');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const data=JSON.parse(html.split('const data=')[1].split('\n];')[0]+']');
const get=title=>data.find(d=>d.title===title).groups;
const weights=data.find(d=>d.title==='Wells — TVP').items.map(row=>row[1]);
assert.equal(weights.length,10);
for(let mask=0;mask<1024;mask++){
  const flags=weights.map((_,i)=>Boolean(mask & (1<<i)));
  const expected=weights.reduce((sum,v,i)=>flags[i]?sum+v:sum,0);
  assert.equal(dvt(flags.slice(0,9).filter(Boolean).length,flags[9]),expected);
}
const sum=(rows,idx)=>idx.reduce((n,j,i)=>n+rows[i][j+1][1],0);
const c=get('CURB-65');
for(let mask=0;mask<32;mask++){
  const f=c.map((_,i)=>(mask>>i)&1);
  assert.equal(curb65(!!f[0],f[1]?7.1:7,f[2]?30:29,f[3]?89:90,61,f[4]?65:64),sum(c,f));
}
assert.equal(curb65(false,7,29,90,60,64),1);
assert.equal(curb65(false,7,29,89,60,64),1);
const a=get('ABCD²');
for(let i=0;i<72;i++){
  let n=i;
  const parts=[2,2,3,3,2].map(radix=>{const j=n%radix;n=Math.floor(n/radix);return j;});
  assert.equal(abcd2(...parts),sum(a,parts));
}
for(const invalid of [()=>dvt(10,false),()=>dvt(2,1),()=>dvt(-1,true),
  ()=>curb65(false,7,30,90,60,17),()=>curb65(false,7,30,60,90,40),
  ()=>curb65(false,NaN,30,90,60,40),()=>abcd2(1,1,3,1,0),()=>abcd2(0,0,0,0)])
  assert.throws(invalid);
console.log('1024 DVT, 34 CURB-65, 72 ABCD2 numerical comparisons and 8 input rejections');
