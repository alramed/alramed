const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const s=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const data=new Function(s.slice(0,s.indexOf('const $=id=>'))+'return data')();
const bin=n=>Array.from({length:n},()=>[0,1]);
const specs=[
['BISAP',bin(5),[0,3],0,5],
['Child-Pugh',Array.from({length:5},()=>[1,2,3]),[5,7,10],5,15],
['Glasgow-Blatchford',[[0,2,3,4,6],[0,1,3,6],[0,1,2,3],...bin(2),[0,2],[0,2],[0,2]],[0],0,23],
['Rockall — pré-endoscópico',[[0,1,2],[0,1,2],[0,2,3]],[0],0,7],
['Rockall — completo',[[0,1,2],[0,1,2],[0,2,3],[0,1,2],[0,2]],[0],0,11],
['AIMS65',bin(5),[0],0,5],
['Alvarado',[[0,1],[0,1],[0,1],[0,2],[0,1],[0,1],[0,2],[0,1]],[0,5,7],0,10],
['AIR — apendicite',[[0,1],[0,1],[0,1,2,3],[0,1],[0,1,2],[0,1,2],[0,1,2]],[0,4,9],0,12]
];
for(const [title,weights,bands,min,max] of specs)test('Digestive catalog regression: '+title,()=>{
const d=data.find(x=>x.title===title);
const actual=d.groups.map(g=>g.slice(1).map(x=>x[1]));
expect(actual).toEqual(weights);expect(d.bands.map(b=>b[0])).toEqual(bands);
let lo=Infinity,hi=-Infinity,count=0;
function walk(i,total){if(i===actual.length){lo=Math.min(lo,total);hi=Math.max(hi,total);count++;if(!Number.isInteger(total)||!d.bands.some(b=>total>=b[0]))throw Error('Invalid total '+total);return;}for(const v of actual[i])walk(i+1,total+v);}
walk(0,0);expect(lo).toBe(min);expect(hi).toBe(max);expect(count).toBe(weights.reduce((a,b)=>a*b.length,1));
});