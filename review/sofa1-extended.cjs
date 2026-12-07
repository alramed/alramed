// Experimental literal Sepsis-3 table interpretation. Not for clinical use.
const {sofa}=require('./sofa1-candidate.cjs');
function extended(x={}){
 if(!x||x.unitsConfirmed!==true||x.drugWindowConfirmed!==true||x.urine24hConfirmed!==true||x.otherPressors!==false||![x.bilirubin,x.creatinine,x.urine,x.map,x.dopamine,x.dobutamine,x.epinephrine,x.norepinephrine].every(v=>Number.isFinite(v)&&v>=0))return {status:'blocked'};
 const b=x.bilirubin,c=x.creatinine,d=x.dopamine;
 const liver=b<1.2?0:b<=1.9?1:b>=2&&b<=5.9?2:b>=6&&b<=11.9?3:b>12?4:null;
 const cr=c<1.2?0:c<=1.9?1:c>=2&&c<=3.4?2:c>=3.5&&c<=4.9?3:c>5?4:null;
 if(liver===null||cr===null||(d>=5&&d<5.1))return {status:'source-gap'};
 const cardio=Math.max(x.map<70?1:0,d>15?4:d>=5.1?3:d>0?2:0,x.dobutamine>0?2:0,...[x.epinephrine,x.norepinephrine].map(v=>v>.1?4:v>0?3:0));
 return sofa({...x,liver,cardio,renal:Math.max(cr,x.urine<200?4:x.urine<500?3:0)});
}
module.exports={extended};