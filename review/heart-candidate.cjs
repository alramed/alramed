// Experimental OPAS-described HEART variant, not public or clinically approved.
// Compare canonical decimal representations without binary division rounding.
function decimal(n){const [mant,e='0']=String(n).split('e');const [a,b='']=mant.split('.');return [BigInt(a+b),Number(e)-b.length];}
function leMultiple(a,b,m){const [x,p]=decimal(a),[y,q]=decimal(b);const k=Math.min(p,q);return x*10n**BigInt(p-k)<=BigInt(m)*y*10n**BigInt(q-k);}
function heart(x={}){
 if(!x||x.eligible!==true||x.assay!=='conventional'||![x.history,x.ecg,x.risk].every(v=>[0,1,2].includes(v))||!Number.isInteger(x.age)||x.age<18||x.age>120||typeof x.troponin!=='number'||!Number.isFinite(x.troponin)||x.troponin<0||typeof x.limit!=='number'||!Number.isFinite(x.limit)||x.limit<=0||x.sameUnit!==true)return {status:'blocked'};
 const ratio=x.troponin/x.limit;if(!Number.isFinite(ratio))return {status:'blocked'};
 const t=leMultiple(x.troponin,x.limit,1)?0:leMultiple(x.troponin,x.limit,3)?1:2;
 const score=x.history+x.ecg+x.risk+(x.age<45?0:x.age<65?1:2)+t;
 return {status:'calculated',score,t,band:score<=3?'low':score<=6?'intermediate':'high'};
}
module.exports={heart};