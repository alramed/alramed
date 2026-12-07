const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const s=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const data=new Function(s.slice(0,s.indexOf('const $=id=>'))+'return data')();
const bin=n=>Array.from({length:n},()=>[0,1]);
const specs=[
['CURB-65',bin(5),[0,2,3],0,5],
['PSI — etapa por pontos (II–V)',[Array.from({length:103},(_,i)=>i+18),[0,-10],...[10,30,20,10,10,10,20,20,20,15,10,30,20,20,10,10,10,10].map(v=>[0,v])],[8,71,91,131],8,405],
['PRAM — Asma pediátrica',[[0,1,2],[0,2],[0,2],[0,1,2,3],[0,1,2,3]],null,0,12],
['Westley',[[0,5],[0,4,5],[0,1,2],[0,1,2],[0,1,2,3]],[0,3,6,12],0,17],
['SIRS',bin(4),[0,2],0,4],
['qSOFA',bin(3),[0,2],0,3],
['SOFA original — soma por domínio',Array.from({length:6},()=>[0,1,2,3,4]),[0],0,24],
['MEWS — original',[[3,2,1,0,2],[2,1,0,1,2,3],[2,0,1,2,3],[2,0,2],[0,1,2,3]],[0],0,14]
];
for(const [title,weights,bands,min,max] of specs)test('Respiratory and infection catalog regression: '+title,()=>{
const d=data.find(x=>x.title===title);
const actual=d.groups.map(g=>g.slice(1).map(x=>x[1]));
expect(actual).toEqual(weights);
if(bands)expect(d.bands.map(b=>b[0])).toEqual(bands);
else expect(d.kind).toBe('pram');
let totals=new Map([[0,1]]);
for(const group of actual){const next=new Map();for(const [total,count] of totals)for(const v of group)next.set(total+v,(next.get(total+v)||0)+count);totals=next;}
expect(Math.min(...totals.keys())).toBe(min);expect(Math.max(...totals.keys())).toBe(max);
expect([...totals.values()].reduce((a,b)=>a+b,0)).toBe(weights.reduce((a,b)=>a*b.length,1));
for(const total of totals.keys()){if(!Number.isInteger(total)||bands&&!bands.some(b=>total>=b))throw Error('Invalid total '+total);}
});