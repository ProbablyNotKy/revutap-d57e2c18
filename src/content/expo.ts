/**
 * Course expo: real figures from the team (21 Dec 2026).
 * RevuTap's NFC stands are B2B, so for the student expo the team sold
 * separate consumer products instead.
 */
export const expoEvent = {
  date: "8 December 2026",
  booth: "Booth D20 L",
  venue: "Foyer PPIB, Universiti Malaysia Sabah (UMS)",
};

export const expoSales = [
  { product: "Stickers", quantity: "27 bundles (81 pieces)", unitPrice: 1, total: 27 },
  { product: "Mini ornaments", quantity: "14 pieces", unitPrice: 3, total: 42 },
  { product: "Standard ornaments", quantity: "17 pieces", unitPrice: 4, total: 68 },
  { product: "Normal squishies", quantity: "4 pieces", unitPrice: 8, total: 32 },
  { product: "Special squishies", quantity: "8 pieces", unitPrice: 10, total: 80 },
];

export const expoCosts = [
  { item: "Stickers", quantity: "292 pieces", amount: 18.33 },
  { item: "Ornaments", quantity: "53 pieces", amount: 47.34 },
  { item: "Squishies", quantity: "15 pieces", amount: 55.31 },
  { item: "Packaging", quantity: "100 pieces (1 set)", amount: 2.5 },
];

export const expoSalesTotal = expoSales.reduce((sum, s) => sum + s.total, 0); // 249.00
export const expoCostTotal =
  Math.round(expoCosts.reduce((sum, c) => sum + c.amount, 0) * 100) / 100; // 123.48
export const expoProfit = Math.round((expoSalesTotal - expoCostTotal) * 100) / 100; // 125.52

/** B2B stand sales confirmed so far (Island Rollers Legacy). */
export { irlRevenue as b2bSalesTotal } from "./costing";

export const rm = (n: number) =>
  `RM${n.toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
