import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { rm, expoSalesTotal, expoSales, expoCostTotal } from "@/content/expo";
import { irlRevenue, irlCost, startupCapital, fixedCosts } from "@/content/costing";
import {
  totalSales,
  totalExpenses,
  netProfit,
  closingCash,
  receipts,
  breakEvenUnits,
} from "@/content/results";

type Row = [string, number];
function Bars({ title, rows, note }: { title: string; rows: Row[]; note: string }) {
  const max = Math.max(...rows.map(([, amount]) => amount), 1);
  return (
    <figure className="min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-6">
      <figcaption className="mb-5 text-lg font-bold">{title}</figcaption>
      <ul className="space-y-5">
        {rows.map(([label, amount]) => (
          <li key={label}>
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-2 text-sm">
              <span>{label}</span>
              <strong className="tabular-nums">{rm(amount)}</strong>
            </div>
            <div aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: (amount / max) * 100 + "%" }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{note}</p>
    </figure>
  );
}
export function SalesCharts() {
  const months = new Map<string, number>();
  for (const r of receipts) {
    const [day, month, year] = r.date.split("/");
    const label = new Date(+year, +month - 1, +day).toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
    });
    months.set(label, (months.get(label) ?? 0) + r.amount);
  }
  return (
    <div className="mt-6">
      <div className="grid gap-5 md:grid-cols-2">
        <Bars
          title="Payments received by month"
          rows={[...months]}
          note="November includes the deposit. December includes the balance and the carnival takings."
        />
        <Bars
          title="Sales by customer"
          rows={[
            ["Island Rollers Legacy", irlRevenue],
            ["Carnival visitors", expoSalesTotal],
          ]}
          note={
            "The 50-stand order accounted for " +
            ((100 * irlRevenue) / totalSales).toFixed(1) +
            "% of confirmed sales."
          }
        />
      </div>
      <Link className="mt-5 inline-block font-semibold text-primary underline" to="/financial">
        See costs and profit →
      </Link>
    </div>
  );
}
export function FinancialCharts() {
  const share = (100 * netProfit) / totalSales;
  return (
    <>
      <figure className="mb-6 rounded-2xl border border-border bg-card p-5 sm:p-7">
        <figcaption className="text-sm font-semibold text-muted-foreground">
          Confirmed sales
        </figcaption>
        <p className="mt-1 text-3xl font-extrabold tabular-nums">{rm(totalSales)}</p>
        <div aria-hidden="true" className="my-5 flex h-6 gap-1 overflow-hidden rounded-lg">
          <div className="bg-primary" style={{ flex: netProfit }} />
          <div className="bg-amber-400" style={{ flex: totalExpenses }} />
        </div>
        <div className="flex flex-wrap justify-between gap-3 text-sm tabular-nums">
          <span>
            <span className="mr-2 inline-block size-3 rounded-sm bg-primary" />
            Net profit <strong>{rm(netProfit)}</strong> ({share.toFixed(1)}%)
          </span>
          <span>
            <span className="mr-2 inline-block size-3 rounded-sm bg-amber-400" />
            Expenses <strong>{rm(totalExpenses)}</strong> ({(100 - share).toFixed(1)}%)
          </span>
        </div>
      </figure>
      <div className="grid gap-5 md:grid-cols-2">
        <Bars
          title="Where we spent the money"
          rows={[
            ["Stand production", irlCost],
            ["Expo stock and packaging", expoCostTotal],
            ["Fixed costs (demo stands, test prints)", fixedCosts],
          ]}
          note="The expo cost includes all stock purchased, including unsold items. Marketing and software cost nothing."
        />
        <Bars
          title="Cash balance"
          rows={[
            ["Opening capital", startupCapital],
            ["Closing cash", closingCash],
          ]}
          note={
            "The team contributed " +
            rm(startupCapital) +
            ". Sales after expenses added " +
            rm(netProfit) +
            "."
          }
        />
      </div>
    </>
  );
}
export function ExpoChart() {
  const rows: Row[] = expoSales.map((s) => [s.product, s.total]);
  rows.sort((a, b) => b[1] - a[1]);
  return (
    <Bars
      title="Expo sales by product"
      rows={rows}
      note={rows[0][0] + " brought in the most revenue at " + rm(rows[0][1]) + "."}
    />
  );
}
export function BreakEven() {
  const [value, setValue] = useState(fixedCosts.toFixed(2));
  const result = breakEvenUnits(value);
  return (
    <div className="mt-5 border-t border-border pt-5">
      <label className="block text-sm font-semibold">
        Fixed costs (RM)
        <input
          className="mt-2 block w-full max-w-xs rounded-xl border border-input bg-background px-3 py-2 text-base"
          type="text"
          inputMode="decimal"
          placeholder="e.g. 52.95"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      <p aria-live="polite" className="mt-3 font-bold text-primary">
        {result === null
          ? value
            ? "Enter a non-negative amount with up to two decimal places."
            : "Break-even point pending"
          : "Break-even at " + result + (result === 1 ? " stand" : " stands")}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Our fixed costs are {rm(fixedCosts)}. Change the figure to see how the break-even point
        moves. We use the full cost per stand and round up to whole stands.
      </p>
    </div>
  );
}
