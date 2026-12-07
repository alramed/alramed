// Experimental only. Not imported by the public site.
function years({eligible,criteria,dd,unit}={}){
 if(eligible!==true||!Array.isArray(criteria)||criteria.length!==3||criteria.some(v=>typeof v!=='boolean')||typeof dd!=='number'||!Number.isFinite(dd)||dd<0||unit!=='ng/mL FEU')return {status:'blocked'};
 const threshold=criteria.some(Boolean)?500:1000;
 return {status:dd<threshold?'below-threshold':'further-evaluation',threshold};
}
module.exports={years};