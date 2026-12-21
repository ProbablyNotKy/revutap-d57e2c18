import { expect, it } from "vitest";
import {
  breakEvenUnits,
  receipts,
  totalSales,
  netProfit,
  totalExpenses,
  closingCash,
} from "@/content/results";
import { platforms, platformRate } from "@/content/social";
it("counts the two instalments and booth sales once", () => {
  expect(receipts.map((r) => r.amount)).toEqual([1000, 249, 1000]);
  expect(receipts.reduce((sum, r) => sum + r.amount, 0)).toBe(totalSales);
  expect(totalSales).toBe(2249);
  expect(totalExpenses).toBeCloseTo(553.19);
  expect(netProfit).toBeCloseTo(1695.81);
  expect(closingCash).toBeCloseTo(2015.81);
});
it("keeps missing figures distinct from zero", () => {
  expect(platforms.map(platformRate)).toEqual([null, null]);
  for (const invalid of ["", "-1", "abc", "0.001"]) expect(breakEvenUnits(invalid)).toBeNull();
  expect(breakEvenUnits("0")).toBe(0);
});
it("rounds up using the exact NFC unit cost", () => {
  expect(breakEvenUnits("31.41")).toBe(2);
  expect(breakEvenUnits("1570.29")).toBe(50);
});
