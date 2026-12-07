const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
test('CKD-EPI equations: 504 numerical comparisons against NIDDK piecewise equations',()=>{
const s=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const expr=s.match(/const k=female\?0\.7:0\.9,x=cr\/k;let v;.*?;\$\('score'\)/)[0].split(";$('score')")[0];
const calc=new Function('female','age','cr','extra','current',expr+';return v');
let n=0;
for(const female of [0,1])for(const age of [18,25,60,120])for(const cr of [.1,.69,.7,.71,.89,.9,.91,3,100])for(const formula of ['cr','cys'])for(const cy of formula==='cr'?[1]:[.1,.79,.8,.81,3,100]){
const k=female?.7:.9;
const ref=formula==='cr'?142*(cr/k)**(cr<=k?(female?-.241:-.302):-1.2)*.9938**age*(female?1.012:1):135*(cr/k)**(cr<=k?(female?-.219:-.144):-.544)*(cy/.8)**(cy<=.8?-.323:-.778)*.9961**age*(female?.963:1);
expect(Math.abs(calc(female,age,cr,cy,{formula})-ref)).toBeLessThan(1e-9);n++;
}expect(n).toBe(504);
});