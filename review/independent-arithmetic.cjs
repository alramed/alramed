// Research only. Numeric operations on previously assessed components.
// No clinical descriptors, triage decisions, probability or treatment.
function bounded(value,max) {
  if (!Number.isInteger(value) || value<0 || value>max) throw RangeError('component');
  return value;
}
function dvt(positiveCount,alternative) {
  if (typeof alternative !== 'boolean') throw TypeError('alternative');
  return bounded(positiveCount,9) - (alternative ? 2 : 0);
}
function curb65(confusion,ureaMmolL,breathsPerMin,systolic,diastolic,ageYears) {
  if(typeof confusion!=='boolean' || !Number.isInteger(ageYears) || ageYears<18 ||
    ![ureaMmolL,breathsPerMin,systolic,diastolic].every(v=>Number.isFinite(v)&&v>0) ||
    systolic<=diastolic) throw RangeError('inputs');
  return [confusion,ureaMmolL>7,breathsPerMin>=30,systolic<90||diastolic<=60,ageYears>=65]
    .filter(Boolean).length;
}
function abcd2(agePoints,pressurePoints,clinicalPoints,durationPoints,diabetesPoints) {
  return bounded(agePoints,1)+bounded(pressurePoints,1)+bounded(clinicalPoints,2)
    +bounded(durationPoints,2)+bounded(diabetesPoints,1);
}
module.exports={dvt,curb65,abcd2};
