// Experimental literal interpretation of Subbe 2003 table 1.
// Unspecified integer boundaries are blocked, not silently assigned.
function mews(x={}){
 if(!x||x.eligible!==true||![x.sbp,x.hr,x.rr].every(v=>Number.isInteger(v)&&v>0)||typeof x.temp!=='number'||!Number.isFinite(x.temp)||x.temp<=0||!['A','V','P','U'].includes(x.avpu))return {status:'blocked'};
 const {sbp,hr,rr,temp,avpu}=x;
 if(sbp===70||hr===40||temp>38.4&&temp<38.5)return {status:'source-gap'};
 const parts=[sbp<70?3:sbp<=80?2:sbp<=100?1:sbp<200?0:2,hr<40?2:hr<=50?1:hr<=100?0:hr<=110?1:hr<=129?2:3,rr<9?2:rr<=14?0:rr<=20?1:rr<=29?2:3,temp<35||temp>=38.5?2:0,['A','V','P','U'].indexOf(avpu)];
 const score=parts.reduce((a,b)=>a+b,0);return {status:'calculated',score,parts,thresholdReached:score>=5};
}
module.exports={mews};