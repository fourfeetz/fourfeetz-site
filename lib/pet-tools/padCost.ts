export type Pack = { price: number; shipping: number; discount: number; count: number };
export type PadComparisonInput = { daily: number; days: number; a: Pack; b: Pack };
export function calculatePadCost(pack: Pack, daily: number, days: number) {
  const amount = pack.price + pack.shipping - pack.discount;
  if (![pack.price,pack.shipping,pack.discount,pack.count,daily,days,amount].every(Number.isFinite)
    || pack.price < 0 || pack.shipping < 0 || pack.discount < 0 || amount < 0
    || !Number.isSafeInteger(pack.count) || pack.count < 1 || pack.count > 10000
    || daily < 0 || daily > 100 || !Number.isInteger(days) || days < 1 || days > 366) return null;
  const needed = Math.ceil(daily * days);
  const unit = amount / pack.count;
  const packages = Math.ceil(needed / pack.count);
  return { amount, needed, unit, consumption: unit * needed, packages, purchase: packages * amount, leftover: packages * pack.count - needed };
}
