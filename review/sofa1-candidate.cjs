// Experimental partial SOFA-1 automation; not clinical use.
// Cardiovascular, hepatic and renal remain clinician-classified pending source gaps.
function sofa(x={}){
 if(!x||x.eligible!==true||x.windowConfirmed!==true||typeof x.support!=='boolean'||!Number.isFinite(x.pf)||x.pf<=0||!Number.isFinite(x.platelets)||x.platelets<0||!Number.isInteger(x.gcs)||x.gcs<3||x.gcs>15||![x.liver,x.cardio,x.renal].every(v=>Number.isInteger(v)&&v>=0&&v<=4))return {status:'blocked'};
 const respiratory=x.support&&x.pf<100?4:x.support&&x.pf<200?3:x.pf<300?2:x.pf<400?1:0;
 const coagulation=x.platelets<20?4:x.platelets<50?3:x.platelets<100?2:x.platelets<150?1:0;
 const neurological=x.gcs<6?4:x.gcs<10?3:x.gcs<13?2:x.gcs<15?1:0;
 const parts=[respiratory,coagulation,x.liver,x.cardio,neurological,x.renal];
 return {status:'calculated',parts,score:parts.reduce((a,b)=>a+b,0)};
}
module.exports={sofa};