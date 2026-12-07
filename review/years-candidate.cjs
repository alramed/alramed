// Experimental only. Not imported by the public site.
function years(x={}){
 if(!x||typeof x!=='object')return {status:'blocked'};
 const {eligible,criteria,dd,unit}=x;
 if(eligible!==true||!Array.isArray(criteria)||criteria.length!==3||[0,1,2].some(i=>!Object.hasOwn(criteria,i)||typeof criteria[i]!=='boolean')||typeof dd!=='number'||!Number.isFinite(dd)||dd<0||unit!=='ng/mL FEU')return {status:'blocked'};
 const threshold=criteria.some(Boolean)?500:1000;
 return {status:dd<threshold?'below-threshold':'further-evaluation',threshold};
}
module.exports={years};
// Study-population checks plus conservative project safety gates, not a clinical protocol.
function screenedYears(x={}){
 if(!x||!Number.isInteger(x.age)||x.age<18||x.acuteSuspected!==true||x.pregnant!==false||x.anticoag24h!==false||x.lifeUnder3Months!==false||x.followupPossible!==true||x.contrastAllergy!==false||x.stable!==true||x.assayConfirmed!==true)return {status:'blocked'};
 return years(x);
}
module.exports.screenedYears=screenedYears;