const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const s=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const data=new Function(s.slice(0,s.indexOf('const $=id=>'))+'return data')();
test('Wells and PERC: exhaustive catalog weight and threshold checks',()=>{
for(const [title,weights,cut] of [['Wells — TEP',[3,3,1.5,1.5,1.5,1,1],4],['Wells — TVP',[1,1,1,1,1,1,1,1,1,-2],1],['PERC — Exclusão de TEP',Array(8).fill(1),0]]){
const d=data.find(x=>x.title===title);
expect(d.items.map(x=>x[1])).toEqual(weights);
if(d.kind!=='perc')expect(d.cut).toBe(cut);
for(let mask=0;mask<2**weights.length;mask++){
const selected=weights.map((_,i)=>Boolean(mask&(1<<i)));
const actual=d.items.reduce((a,x,i)=>a+(selected[i]?x[1]:0),0);
const expected=weights.filter((_,i)=>selected[i]).reduce((a,b)=>a+b,0);
expect(actual).toBe(expected);
expect(actual>cut).toBe(expected>cut);
}
}
});
test('Cockcroft-Gault numerical regression',()=>{
const expr=s.match(/else v=\(140-age\)\*extra\/\(72\*cr\)\*\(female\?0\.85:1\)/)[0].slice(7);
const calc=new Function('female','age','cr','extra','return '+expr);
for(const sex of [0,1])for(const age of [18,40,65,120])for(const cr of [.1,1,2,10])for(const weight of [40,70,100,150]){
const ref=(140-age)*weight*(sex?.85:1)/(72*cr);
expect(Math.abs(calc(sex,age,cr,weight)-ref)).toBeLessThan(1e-9);
}
});
test('MELD 3.0 arithmetic and clamp regression',()=>{
const expr=s.split('const lb=Math.log(Math.max(1,b))')[1].split(";$('score')")[0];
const calc=new Function('female','b','i','c','n','a','dial','const lb=Math.log(Math.max(1,b))'+expr+';return v');
for(const sex of [0,1])for(const b of [.5,1,4,20])for(const i of [.5,1,2,5])for(const c of [.5,1,3,5])for(const n of [120,125,137,145])for(const a of [1,1.5,3.5,5])for(const dial of [0,1]){
const B=Math.log(b<1?1:b),I=Math.log(i<1?1:i),C=Math.log(dial?3:c<1?1:c>3?3:c),N=137-(n<125?125:n>137?137:n),A=3.5-(a<1.5?1.5:a>3.5?3.5:a);
const raw=6+1.33*sex+(4.56-.24*N)*B+.82*N+9.09*I+(11.14-1.83*A)*C+1.85*A;
expect(calc(sex,b,i,c,n,a,dial)).toBe(Math.max(6,Math.min(40,Math.round(raw))));
}
});