// Experimental PRAM; CPS 2021 table 1 weights; age supported by Ducharme 2008; room-air gate conservative.
function pram(x={}){
 if(!x||typeof x!=='object')return {status:'blocked'};
 if(x.danger===true)return {status:'urgent-assessment'};
 if(x.danger!==false||x.asthmaExacerbation!==true||!Number.isInteger(x.age)||x.age<2||x.age>17||x.roomAirAvailable!==true||!Number.isInteger(x.spo2)||x.spo2<0||x.spo2>100||typeof x.retraction!=='boolean'||typeof x.scalene!=='boolean'||![0,1,2,3].includes(x.air)||![0,1,2,3].includes(x.wheeze))return {status:'blocked'};
 const parts=[x.spo2<92?2:x.spo2<95?1:0,x.retraction?2:0,x.scalene?2:0,x.air,x.wheeze];
 const score=parts.reduce((a,b)=>a+b,0);
 return {status:'calculated',score,parts,band:score<=3?'mild':score<=7?'moderate':'severe'};
}
// Explicitly distinguish silent chest from ordinary absent wheeze.
function assessedPram(x={}){
 if(!x||typeof x!=='object')return {status:'blocked'};
 if(x.danger===true||x.wheezeFinding==='silent-chest')return {status:'urgent-assessment'};
 const findings={absent:0,expiratory:1,inspiratory:2,audible:3};
 if(!Object.hasOwn(findings,x.wheezeFinding)||x.asymmetryReviewed!==true)return {status:'blocked'};
 if(x.air===3&&x.wheezeFinding==='absent')return {status:'review-required'};
 return pram({...x,wheeze:findings[x.wheezeFinding]});
}
module.exports={pram,assessedPram};