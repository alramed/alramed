function liver(x){return typeof x==='number'&&Number.isFinite(x)&&x>=0?(x<=1.2?0:x<=3?1:x<=6?2:x<=12?3:4):null}
function platelets(x){return typeof x==='number'&&Number.isFinite(x)&&x>=0?(x<=50?4:x<=80?3:x<=100?2:x<=150?1:0):null}
module.exports={liver,platelets};
const valid=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0;
function respiratory(pf,support,ceiling,ecmo){
 if(![support,ceiling,ecmo].every(x=>typeof x==='boolean'))return null;
 if(ecmo)return 4;
 if(!valid(pf))return null;
 return support||ceiling?(pf<=75?4:pf<=150?3:pf<=225?2:pf<=300?1:0):(pf<=225?2:pf<=300?1:0);
}
// Restricted to clinician-confirmed qualifying infusions, doses expressed as base.
// Dopamine combinations and unclassified treatment contexts are not supported.
function cardiovascular(map,ne,epi,other,mechanical,ceiling,dopamine){
 if(![other,mechanical,ceiling].every(x=>typeof x==='boolean')||![ne,epi,dopamine].every(valid))return null;
 if(mechanical)return 4;
 const sum=ne+epi;
 if(!Number.isFinite(sum)||dopamine>0&&(sum>0||other)||ceiling&&(sum>0||other||dopamine>0))return null;
 if(dopamine>0)return dopamine<=20?2:dopamine<=40?3:4;
 if(sum>0)return sum>0.4?4:sum>0.2?(other?4:3):other?3:2;
 if(other)return 2;
 if(!valid(map))return null;
 return ceiling?(map>=70?0:map>=60?1:map>=50?2:map>=40?3:4):map>=70?0:1;
}
module.exports.respiratory=respiratory;
module.exports.cardiovascular=cardiovascular;
