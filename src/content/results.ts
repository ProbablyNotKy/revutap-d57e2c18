import { irlRevenue, irlCost, startupCapital, contributionPerStand, fixedCosts } from "./costing";
import { expoSalesTotal, expoCostTotal } from "./expo";

export const totalSales = irlRevenue + expoSalesTotal; // 2,249.00
export const costOfSales = irlCost + expoCostTotal; // 553.19
export const grossProfit = totalSales - costOfSales; // 1,695.81
// Fixed costs: demo stands RM42.95 + test prints RM10.00; marketing and software are free.
export const otherExpenses = fixedCosts; // 52.95
export const netProfit = grossProfit - otherExpenses; // 1,642.86
export const totalExpenses = costOfSales + otherExpenses; // 606.14
export const closingCash = startupCapital + totalSales - totalExpenses; // 1,962.86
/** Stands needed to cover fixed costs: 52.95 / 31.41, rounded up = 2. */
export const breakEvenStands = Math.ceil(fixedCosts / contributionPerStand);

const deposit = irlRevenue / 2;
export const receipts = [
  {
    date: "24/11/2026",
    client: "Island Rollers Legacy",
    detail: "Deposit for 50 stands",
    amount: deposit,
  },
  {
    date: "08/12/2026",
    client: "Expo customers",
    detail: "Stickers, ornaments and squishies",
    amount: expoSalesTotal,
  },
  {
    date: "12/12/2026",
    client: "Island Rollers Legacy",
    detail: "Final payment",
    amount: irlRevenue - deposit,
  },
];
export function breakEvenUnits(value: string) {
  if (!/^\d+(?:\.\d{1,2})?$/.test(value)) return null;
  const cents = Math.round(Number(value) * 100);
  if (!Number.isSafeInteger(cents * 100)) return null;
  return Math.ceil((cents * 100) / Math.round(contributionPerStand * 10000));
}
