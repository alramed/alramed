const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const s=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const data=new Function(s.slice(0,s.indexOf('const $=id=>'))+'return data')();
const specs=[
['ABCD²',[[0,1],[0,1],[0,1,2],[0,1,2],[0,1]],[0],0,7],
['ICH Score',[[0,1,2],[0,1],[0,1],[0,1],[0,1]],[0],0,6],
['Rankin modificada — mRS',[[0,1,2,3,4,5,6]],[0,1,2,3,4,5,6],0,6],
['Fisher modificada',[[0,1,2,3,4]],[0,1,2,3,4],0,4],
['Hunt-Hess',[[1,2,3,4,5]],[1,2,3,4,5],1,5],
['Katz — independência',Array.from({length:6},()=>[0,1]),[0],0,6]
];
for(const [title,weights,bands,min,max] of specs)test('Neurological catalog regression: '+title,()=>{
const d=data.find(x=>x.title===title);
const actual=d.groups.map(g=>g.slice(1).map(x=>x[1]));
expect(actual).toEqual(weights);expect(d.bands.map(b=>b[0])).toEqual(bands);
let lo=Infinity,hi=-Infinity,count=0;
function walk(i,total){if(i===actual.length){lo=Math.min(lo,total);hi=Math.max(hi,total);count++;if(!Number.isInteger(total)||!d.bands.some(b=>total>=b[0]))throw Error('Invalid total '+total);return;}for(const v of actual[i])walk(i+1,total+v);}
walk(0,0);expect(lo).toBe(min);expect(hi).toBe(max);expect(count).toBe(weights.reduce((a,b)=>a*b.length,1));
});