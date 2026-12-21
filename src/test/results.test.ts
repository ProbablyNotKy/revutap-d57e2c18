import { expect, it } from "vitest";
import {
  breakEvenUnits,
  receipts,
  totalSales,
  netProfit,
  totalExpenses,
  closingCash,
  breakEvenStands,
} from "@/content/results";
import { fixedCosts } from "@/content/costing";
import { platforms, platformRate, rateLabel, engagementRate } from "@/content/social";
it("counts the two instalments and booth sales once", () => {
  expect(receipts.map((r) => r.amount)).toEqual([1000, 249, 1000]);
  expect(receipts.reduce((sum, r) => sum + r.amount, 0)).toBe(totalSales);
  expect(totalSales).toBe(2249);
  expect(totalExpenses).toBeCloseTo(606.14);
  expect(netProfit).toBeCloseTo(1642.86);
  expect(closingCash).toBeCloseTo(1962.86);
  expect(closingCash).toBeCloseTo(320 + netProfit);
});
it("keeps missing figures distinct from zero", () => {
  expect(engagementRate(54, 198, 0)).toBeNull();
  for (const invalid of ["", "-1", "abc", "0.001"]) expect(breakEvenUnits(invalid)).toBeNull();
  expect(breakEvenUnits("0")).toBe(0);
});
it("rounds up using the exact NFC unit cost", () => {
  expect(breakEvenUnits("31.41")).toBe(2);
  expect(breakEvenUnits("1570.29")).toBe(50);
});

it("breaks even at 2 stands with RM52.95 of fixed costs", () => {
  expect(fixedCosts).toBeCloseTo(52.95);
  expect(breakEvenStands).toBe(2);
  expect(breakEvenUnits("52.95")).toBe(2);
});

it("reports public engagement with a lower bound for Instagram", () => {
  expect(platforms.map((p) => p.totalEngagement)).toEqual([54, 356]);
  expect(platforms.map(rateLabel)).toEqual(["≥ 2.27%", "20.35%"]);
  expect(platforms[0].saves).toBeNull();
  expect(platformRate(platforms[1])).toBeCloseTo(20.35);
});
