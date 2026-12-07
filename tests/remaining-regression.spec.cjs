const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const s=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const data=new Function(s.slice(0,s.indexOf('const $=id=>'))+'return data')();
const bin=n=>Array.from({length:n},()=>[0,1]);
const quad=n=>Array.from({length:n},()=>[0,1,2,3]);
const specs=[
['sPESI',bin(6),[0,1]],['Killip',[[1,2,3,4]],[1,2,3,4]],['GAD-7',quad(7),[0,5,10,15]],['YEARS',bin(3),[0,1]],['PHQ-9',quad(9),[0,5,10,15,20]],['4Ts',Array.from({length:4},()=>[0,1,2]),[0,4,6]],['Geneva revisado',[[0,1],[0,3],[0,2],[0,2],[0,3],[0,2],[0,3,5],[0,4]],[0,4,11]],['Bishop — original',[...quad(3),[0,1,2],[0,1,2]],[0]],['Ottawa — joelho',bin(5),[0,1]],['Ottawa — tornozelo',bin(3),[0,1]],['Ottawa — mediopé',bin(3),[0,1]],['Centor — original',bin(4),[0]],['McIsaac',[...bin(4),[1,0,-1]],[-1]],['H₂FPEF',[[0,2],[0,1],[0,3],[0,1],[0,1],[0,1]],[0]],['PESI',[Array.from({length:103},(_,i)=>i+18),...[10,30,10,10,20,30,20,20,60,20].map(v=>[0,v])],[18,66,86,106,126]]
];
for(const [title,weights,bands] of specs)test('Remaining catalog: '+title,()=>{
const d=data.find(x=>x.title===title);const actual=d.groups.map(g=>g.slice(1).map(x=>x[1]));
expect(actual).toEqual(weights);expect(d.bands.map(b=>b[0])).toEqual(bands);
let totals=new Set([0]);for(const group of actual)totals=new Set([...totals].flatMap(t=>group.map(v=>t+v)));
expect(Math.min(...totals)).toBe(weights.reduce((a,g)=>a+Math.min(...g),0));expect(Math.max(...totals)).toBe(weights.reduce((a,g)=>a+Math.max(...g),0));
for(const total of totals)if(!Number.isInteger(total)||!bands.some(b=>total>=b))throw Error('Invalid total');
});
test('Shock index arithmetic',()=>{const expr=s.match(/const v=hr\/sbp;/)[0];const calc=new Function('hr','sbp',expr+'return v');for(const [hr,sbp,expected] of [[60,120,.5],[90,100,.9],[120,80,1.5],[100,100,1]])expect(calc(hr,sbp)).toBe(expected);});
test('Robson branch examples',()=>{const expr=s.match(/const group=m\?'8':.*?;/)[0];const calc=new Function('p','c','m','f','g','l',expr+'return group');for(const [args,expected] of [[[0,0,0,0,1,0],'1'],[[0,0,0,0,1,1],'2a'],[[0,0,0,0,1,2],'2b'],[[1,0,0,0,1,0],'3'],[[1,0,0,0,1,1],'4a'],[[1,0,0,0,1,2],'4b'],[[1,1,0,0,1,0],'5.1'],[[1,2,0,0,1,0],'5.2'],[[0,0,0,1,1,0],'6'],[[1,0,0,1,1,0],'7'],[[0,0,1,2,0,0],'8'],[[0,0,0,2,0,0],'9'],[[0,0,0,0,0,0],'10']])expect(calc(...args)).toBe(expected);});