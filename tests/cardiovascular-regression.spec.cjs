const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const s=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const data=new Function(s.slice(0,s.indexOf('const $=id=>'))+'return data')();
const binary=n=>Array.from({length:n},()=>[0,1]);
const specs=[
['HEART',Array.from({length:5},()=>[0,1,2]),[0,4,7],0,10],
['HAS-BLED',binary(9),[0,3],0,9],
['RCRI — Lee',binary(6),[0,1,2,3],0,6],
['TIMI — SCA sem supra',binary(7),[0],0,7],
['TIMI — STEMI',[[0,2,3],[0,1],[0,3],[0,2],[0,2],[0,1],[0,1],[0,1]],[0],0,14],
['GRACE — escore original',[[0,8,25,41,58,75,91,100],[0,3,9,15,24,38,46],[58,53,43,34,24,10,0],[1,4,7,10,13,21,28],[0,20,39,59],[0,39],[0,14],[0,28]],[0],1,372]
];
for(const [title,weights,bands,min,max] of specs)test('Cardiovascular catalog regression: '+title,()=>{
const d=data.find(x=>x.title===title);
const actual=d.groups.map(g=>g.slice(1).map(x=>x[1]));
expect(actual).toEqual(weights);
expect(d.bands.map(b=>b[0])).toEqual(bands);
let lo=Infinity,hi=-Infinity,count=0;
function walk(i,total){if(i===actual.length){lo=Math.min(lo,total);hi=Math.max(hi,total);count++;if(!Number.isInteger(total)||!d.bands.some(b=>total>=b[0]))throw Error('Invalid total '+total);return;}for(const v of actual[i])walk(i+1,total+v);}
walk(0,0);
expect(lo).toBe(min);expect(hi).toBe(max);expect(count).toBe(weights.reduce((a,b)=>a*b.length,1));
});