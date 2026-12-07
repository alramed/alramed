// Experimental conversion of raw inputs to existing PSI candidate flags.
// Thresholds inherited from catalog; primary source not verified.
const {psi}=require('./psi-candidate.cjs');
const num=(v,min,max=Infinity)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
function rawPsi(x={}){
 if(!x||x.capConfirmed!==true||x.unitsConfirmed!==true||!num(x.rr,1)||!num(x.sbp,1)||!num(x.temp,20,50)||!num(x.hr,1))return {status:'blocked'};
 const a={...x,tachypnea:x.rr>=30,hypotension:x.sbp<90,temperature:x.temp<35||x.temp>=40,tachycardia:x.hr>=125};
 const first=psi({...a,sex:undefined});
 if(first.status==='blocked'||first.riskClass==='I')return first;
 if(!num(x.ph,0,14)||!num(x.bunMgDl,0)||!num(x.sodiumMmolL,0)||!num(x.glucoseMgDl,0)||!num(x.hematocritPct,0,100)||!num(x.pao2MmHg,0)||!num(x.spo2Pct,0,100))return {status:'incomplete'};
 return psi({...a,acidosis:x.ph<7.35,bun:x.bunMgDl>=30,sodium:x.sodiumMmolL<130,glucose:x.glucoseMgDl>=250,hematocrit:x.hematocritPct<30,hypoxemia:x.pao2MmHg<60||x.spo2Pct<90});
}
module.exports={rawPsi};