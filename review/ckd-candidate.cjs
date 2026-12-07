// Experimental. Standardized serum assays only. No dose recommendation.
module.exports = function estimate(x) {
  const blocked = {status:'blocked'};
  const valid = n => Number.isFinite(n) && n >= .01 && n <= 100;
  if (!x || x.stable !== true || x.assaysVerified !== true ||
      !Number.isInteger(x.age) || x.age < 18 || x.age > 120 ||
      !['female','male'].includes(x.sex) || !['cr','combined'].includes(x.method) ||
      !valid(x.cr) || x.crUnit !== 'mg/dL') return blocked;
  const combined = x.method === 'combined';
  if (combined && (!valid(x.cys) || x.cysUnit !== 'mg/L')) return blocked;
  const f = x.sex === 'female';
  const r = x.cr / (f ? .7 : .9);
  const s = combined ? x.cys / .8 : 1;
  const indexed = combined
    ? 135 * r ** (r > 1 ? -.544 : f ? -.219 : -.144)
      * s ** (s > 1 ? -.778 : -.323) * .9961 ** x.age * (f ? .963 : 1)
    : 142 * r ** (r > 1 ? -1.2 : f ? -.241 : -.302)
      * .9938 ** x.age * (f ? 1.012 : 1);
  const result = {status:'experimental', egfrMlMinPer173m2:indexed};
  if (x.bsaM2 !== undefined) {
    if (x.bsaVerified !== true || !Number.isFinite(x.bsaM2) || x.bsaM2 <= 0) return blocked;
    const absolute = indexed * (x.bsaM2 / 1.73);
    if (!Number.isFinite(absolute) || absolute <= 0) return blocked;
    result.egfrMlMin = absolute;
  }
  return result;
};
