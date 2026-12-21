import {
  irlRevenue,
  irlCost,
  MARKETING_COST,
  SOFTWARE_COST,
  startupCapital,
  contributionPerStand,
} from "./costing";
import { expoSalesTotal, expoCostTotal } from "./expo";

export const totalSales = irlRevenue + expoSalesTotal; // 2,249.00
export const costOfSales = irlCost + expoCostTotal; // 553.19
export const grossProfit = totalSales - costOfSales; // 1,695.81
export const otherExpenses = MARKETING_COST + SOFTWARE_COST; // 0.00, both free
export const netProfit = grossProfit - otherExpenses; // 1,695.81
export const totalExpenses = costOfSales + otherExpenses; // 553.19
export const closingCash = startupCapital + totalSales - totalExpenses; // 2,015.81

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
