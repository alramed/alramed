// Synthetic compatibility tests. These do not establish clinical validity or rights.
const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(__dirname+'/../index.html','utf8');
const data=JSON.parse(html.split('const data=')[1].split('\n];')[0]+']');
const start=html.indexOf('function calculateResult()');
const end=html.indexOf("\n$('search').addEventListener",start);
assert.ok(start>=0 && end>start, 'Trecho de cálculo ausente');
const run=new Function('current','$',html.slice(start,end)+';calculateResult()');
const get=title=>data.find(d=>d.title===title);
function simulate(d,indices,confirmed=true){
  const inputs=d.items ? d.items.filter((_,i)=>indices[i]).map(row=>({value:String(row[1])})) : [];
  const selects=d.groups ? d.groups.map((row,i)=>({value:String(row[indices[i]+1][1])})) : [];
  const ui={criteria:{querySelectorAll:q=>q==='select'?selects:inputs},confirmed:{checked:confirmed},
    risk:{},score:{},interpretation:{}};
  run(d,id=>ui[id]);
  return [ui.score.textContent,ui.risk.textContent];
}
const bits=(n,size)=>Array.from({length:size},(_,i)=>(n>>i)&1);
const pe=get('Wells — TEP'),dvt=get('Wells — TVP');
assert.match(dvt.items[2][0],/3 dias ou mais/);
assert.match(pe.items[3][0],/mais de 3 dias/);
for(const [d,n] of [[pe,7],[dvt,10]]){
  for(let mask=0;mask<2**n;mask++){
    const f=bits(mask,n);
    const score=d===pe?3*(f[0]+f[1])+1.5*(f[2]+f[3]+f[4])+f[5]+f[6]:
      require('./independent-arithmetic.cjs').dvt(f.slice(0,9).filter(Boolean).length,!!f[9]);
    const above=d===pe?score>4:score>=2;
    assert.deepEqual(simulate(d,f),[score.toLocaleString('pt-BR'),d.label+(above?' provável':' improvável')]);
  }
}
const katz=get('Katz — independência');
for(let mask=0;mask<64;mask++){
  const f=bits(mask,6);
  assert.equal(simulate(katz,f)[0],String(f.filter(Boolean).length));
}
const pram=get('PRAM — Asma pediátrica');
for(let i=0;i<192;i++){
  let n=i;
  const f=[3,2,2,4,4].map(radix=>{const j=n%radix;n=Math.floor(n/radix);return j;});
  const total=f[0]+2*(f[1]+f[2])+f[3]+f[4];
  assert.deepEqual(simulate(pram,f),[String(total),total<4?'Leve':total<8?'Moderada':'Grave']);
}
const rob=get('Robson — classificação obstétrica');
const groups=new Set();
let invalid=0;
for(let n=0;n<288;n++){
  let x=n;
  const f=[2,3,2,4,2,3].map(radix=>{const j=x%radix;x=Math.floor(x/radix);return j;});
  const [p,c,m,a,g,l]=f;
  const actual=simulate(rob,f)[0];
  if((!p&&c)||(!m&&a===3)){assert.equal(actual,'—');invalid++;continue;}
  let expected;
  if(m) expected='8';
  else if(a) expected=a===2?'9':String(6+p);
  else if(!g) expected='10';
  else if(c) expected='5.'+c;
  else expected=String(1+2*p+Number(l>0))+['','a','b'][l];
  assert.equal(actual,expected);
  groups.add(actual);
}
assert.equal(groups.size,13);
assert.equal(invalid,120);
for(const d of [pe,dvt,katz,pram,rob]) assert.equal(simulate(d,Array(10).fill(0),false)[0],'—');
console.log('128 PE, 1024 DVT, 64 Katz, 192 PRAM, 288 Robson, 5 unconfirmed forms');
