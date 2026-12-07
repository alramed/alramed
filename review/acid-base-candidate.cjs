// Research only. No diagnosis or treatment output.
const positive = n => Number.isFinite(n) && n > 0;
const blocked = reason => ({status:'blocked', reason});
function position(v,lo,hi) {
  // Ignore binary noise from decimal inputs at inclusive endpoints.
  const eps = 1e-12;
  return v < lo-eps ? 'below' : v > hi+eps ? 'above' : 'within';
}
function ready(x) {
  return x?.adult === true && x.sameSample === true && x.unitsReviewed === true &&
    x.ionUnit === 'mmol/L' && positive(x.hco3);
}
function gap(x) {
  if (!ready(x) || !positive(x.na) || !positive(x.cl)) return blocked('inputs');
  if (typeof x.includeK !== 'boolean' || (x.includeK && !positive(x.k))) return blocked('potassium');
  const raw = x.na + (x.includeK ? x.k : 0) - (x.cl + x.hco3);
  if (!Number.isFinite(raw)) return blocked('overflow');
  const out = {status:'experimental',unit:'mmol/L',includeK:x.includeK,raw};
  if ('albumin' in x || 'albuminUnit' in x) {
    if (!positive(x.albumin) || !['g/L','g/dL'].includes(x.albuminUnit)) return blocked('albumin');
    const gL = x.albumin * (x.albuminUnit === 'g/dL' ? 10 : 1);
    if (gL > 40) return blocked('outside-hypoalbuminemia-prototype');
    out.adjusted = raw + (40-gL)*0.25;
    if (!Number.isFinite(out.adjusted)) return blocked('overflow');
  }
  if ('reference' in x) {
    const r = x.reference;
    if (!r || r.includeK !== x.includeK || r.unit !== out.unit || r.type !== 'raw' ||
        !Number.isFinite(r.low) || !Number.isFinite(r.high) || r.low >= r.high)
      return blocked('reference');
    out.rawPosition = position(raw,r.low,r.high);
  }
  return out;
}
function winter(x) {
  if (!ready(x) || x.metabolicAcidosis !== true) return blocked('context');
  const expected = 1.5*x.hco3+8;
  const low = expected-2, high = expected+2;
  if (!Number.isFinite(expected) || low >= high) return blocked('range');
  const out = {status:'experimental',unit:'mmHg',expected,low,high};
  if (['pco2','pressureUnit','source'].some(key=>key in x)) {
    if (x.source !== 'arterial' || x.pressureUnit !== 'mmHg' || !positive(x.pco2))
      return blocked('arterial-pressure');
    out.position = position(x.pco2,low,high);
  }
  return out;
}
module.exports = {gap,winter};
