// Research only. No fluid orders, correction rates or treatment targets.
const positive = n => Number.isFinite(n) && n > 0;
const block = reason => ({status:'blocked',reason});
module.exports = function deficit(x) {
  if (!x || !Number.isInteger(x.ageYears) || x.ageYears < 18 ||
      x.unitsReviewed !== true || x.contextReviewed !== true) return block('context');
  if (!['mmol/L','mEq/L'].includes(x.naUnit) || !positive(x.na) || x.na <= 145 ||
      x.naSource !== 'measured') return block('sodium');
  if (x.durationHours !== 'unknown' && !(Number.isFinite(x.durationHours) && x.durationHours >= 0))
    return block('duration');
  const duration = x.durationHours === 'unknown' ? 'unknown' : x.durationHours <= 48 ? 'acute' : 'chronic';
  let tbwL, fraction;
  if (x.method === 'reviewed') {
    if (!positive(x.tbwL) || x.tbwReviewed !== true || 'weightKg' in x ||
        'fraction' in x || 'profile' in x) return block('tbw');
    tbwL = x.tbwL;
  } else if (x.method === 'weight') {
    if (x.obesity !== false || x.markedDepletion !== false || x.profileReviewed !== true ||
        !positive(x.weightKg) || 'tbwL' in x || 'fraction' in x ||
        !['male','female'].includes(x.sex) || !['adult','older'].includes(x.profile))
      return block('weight');
    fraction = x.profile === 'older' ? (x.sex === 'male' ? .55 : .45)
      : (x.sex === 'male' ? .60 : .50);
    tbwL = fraction*x.weightKg;
  } else return block('method');
  const deficitL = tbwL*((x.na-140)/140);
  if (!positive(deficitL)) return block('precision');
  return {status:'experimental',method:x.method,duration,tbwL,deficitL,
    ...(fraction ? {fraction} : {}),
    warning:'Estimativa estática. Não inclui perdas em curso ou insensíveis. Não prescreve reposição.'};
};
