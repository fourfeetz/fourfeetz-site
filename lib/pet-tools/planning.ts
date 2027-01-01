export const monthlyKeys = ["food","treats","supplies","grooming","routineCare","reserve","other"] as const;
export type MonthlyKey = typeof monthlyKeys[number];
export type MonthlyInputs = Record<MonthlyKey, number>;
const validMoney = (n: number) => Number.isFinite(n) && n >= 0 && n <= 100_000_000;
export function planMonthlyCare(costs: MonthlyInputs, budget: number) {
  if (!validMoney(budget) || monthlyKeys.some(key => !validMoney(costs[key]))) throw new RangeError("Invalid amount");
  const monthly = monthlyKeys.reduce((sum,key)=>sum+costs[key],0);
  return { monthly, yearly: monthly*12, remaining: budget-monthly };
}
export function compareFoodPack(price: number, kg: number, gramsPerDay: number) {
  if (!validMoney(price) || !Number.isFinite(kg) || kg < 0.01 || kg > 1000 || !Number.isFinite(gramsPerDay) || gramsPerDay < 1 || gramsPerDay > 10000) throw new RangeError("Invalid pack");
  const unitPrice = price / kg;
  const days = kg*1000/gramsPerDay;
  const monthly = unitPrice*gramsPerDay*30/1000;
  const packs = Math.ceil(gramsPerDay*30/(kg*1000)-1e-10);
  return { unitPrice, days, monthly, packs, purchase: packs*price };
}
