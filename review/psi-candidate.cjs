// Experimental candidate; not imported by public site.
// Flags must be explicitly classified by a clinician.
const first=['cancer','liver','heartFailure','stroke','renal','mental','tachypnea','hypotension','temperature','tachycardia'];
const second=['institution','acidosis','bun','sodium','glucose','hematocrit','hypoxemia','effusion'];
const weights=[30,20,10,10,10,20,20,20,15,10];
const extra=[10,30,20,20,10,10,10,10];
function psi(x={}){
 if(!x||x.eligible!==true||!Number.isInteger(x.age)||x.age<18||x.age>120||first.some(k=>typeof x[k]!=='boolean'))return {status:'blocked'};
 if(x.age<=50&&first.every(k=>!x[k]))return {status:'classified',riskClass:'I',score:null};
 if(!['male','female'].includes(x.sex)||second.some(k=>typeof x[k]!=='boolean'))return {status:'incomplete'};
 const score=x.age-(x.sex==='female'?10:0)+first.reduce((s,k,i)=>s+(x[k]?weights[i]:0),0)+second.reduce((s,k,i)=>s+(x[k]?extra[i]:0),0);
 return {status:'classified',score,riskClass:score<=70?'II':score<=90?'III':score<=130?'IV':'V'};
}
module.exports={psi};