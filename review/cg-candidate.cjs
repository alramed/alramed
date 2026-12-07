// Experimental only; no dosing recommendations.
function cg(x={}){
 if(!x||x.stable!==true||x.weightReviewed!==true||x.specialPopulationReviewed!==true||!Number.isInteger(x.age)||x.age<18||x.age>92||!['male','female'].includes(x.sex)||!['actual','ideal','adjusted'].includes(x.weightType)||!Number.isFinite(x.weightKg)||x.weightKg<=0||!Number.isFinite(x.creatinine)||x.creatinine<=0||x.unit!=='mg/dL')return {status:'blocked'};
 const clearance=(140-x.age)*x.weightKg/(72*x.creatinine)*(x.sex==='female'?0.85:1);
 if(!Number.isFinite(clearance)||clearance<=0)return {status:'blocked'};
 return {status:'calculated',clearance,unit:'mL/min',weightType:x.weightType};
}
module.exports={cg};