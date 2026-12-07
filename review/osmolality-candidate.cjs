// Research only. Sodium must be measured, never glucose-corrected.
module.exports = function estimate(x) {
  const block = reason => ({status:'blocked', reason});
  const positive = v => Number.isFinite(v) && v > 0;
  const nonnegative = v => Number.isFinite(v) && v >= 0;
  if (!x || x.adult !== true || x.sameSample !== true || x.unitsReviewed !== true ||
      x.sodiumSource !== 'measured') return block('context');
  if (!positive(x.naMmolL) || !positive(x.glucose) ||
      !['mg/dL','mmol/L'].includes(x.glucoseUnit)) return block('input');
  const keys = ['bunMgDl','ureaMgDl','ureaMmolL'].filter(k => Object.hasOwn(x,k));
  if (keys.length !== 1 || !nonnegative(x[keys[0]])) return block('urea');
  const urea = keys[0] === 'bunMgDl' ? x.bunMgDl/2.8 :
    keys[0] === 'ureaMgDl' ? x.ureaMgDl*0.1665 : x.ureaMmolL;
  const glucose = x.glucoseUnit === 'mg/dL' ? x.glucose/18 : x.glucose;
  const effective = 2*x.naMmolL + glucose;
  const total = effective + urea;
  const iowa = 2*x.naMmolL + 1.15*glucose + urea;
  if (![effective,total,iowa].every(positive)) return block('overflow');
  const out = {status:'experimental', unit:'mOsm/kg', effective, total, iowa};
  if (!Object.hasOwn(x,'measured')) {
    if (['measuredUnit','ethanol','ethanolUnit'].some(k=>Object.hasOwn(x,k))) return block('missing-measurement');
    return out;
  }
  if (x.measuredUnit !== 'mOsm/kg' || !positive(x.measured)) return block('measurement');
  out.iowaGap = x.measured-iowa;
  out.warning = 'O gap não exclui intoxicação por álcoois tóxicos.';
  out.iowaResidual = null;
  if (Object.hasOwn(x,'ethanol') || Object.hasOwn(x,'ethanolUnit')) {
    if (x.ethanolUnit !== 'mg/dL' || !nonnegative(x.ethanol)) return block('ethanol');
    out.iowaResidual = out.iowaGap-x.ethanol/3.8;
    if (!Number.isFinite(out.iowaResidual)) return block('overflow');
  }
  return out;
};
