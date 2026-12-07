// Research only. No treatment recommendations or method defaults.
module.exports = function correctedSodium(x) {
  const block = reason => ({status:'blocked', reason});
  if (!x || x.adult !== true || x.pairedSample !== true || x.unitsReviewed !== true)
    return block('context');
  if (!['mmol/L','mEq/L'].includes(x.sodiumUnit) ||
      !['mg/dL','mmol/L'].includes(x.glucoseUnit)) return block('unit');
  if (!Number.isFinite(x.sodium) || x.sodium <= 0 ||
      !Number.isFinite(x.glucose) || x.glucose <= 0) return block('input');
  const factor = x.method === 'Katz' ? 1.6 : x.method === 'Hillier' ? 2.4 : null;
  if (!factor) return block('method');
  const glucoseMgDl = x.glucose * (x.glucoseUnit === 'mmol/L' ? 18 : 1);
  if (glucoseMgDl < 100) return block('below-reference');
  if (glucoseMgDl > 400) return block('outside-prototype');
  const delta = factor * ((glucoseMgDl - 100)/100);
  const corrected = x.sodium + delta;
  if (delta > 0 && corrected === x.sodium) return block('precision');
  return {status:'experimental', method:x.method, factor, glucoseMgDl,
    measuredMmolL:x.sodium, correctedMmolL:corrected};
};
