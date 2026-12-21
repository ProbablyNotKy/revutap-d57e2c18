import { DataTable } from "@/components/site/report";
import {
  expoCostTotal,
  expoCosts,
  expoProfit,
  expoSales,
  expoSalesTotal,
  rm,
} from "@/content/expo";

export function ExpoSalesTable() {
  return (
    <DataTable
      head={["Product", "Quantity sold", "Unit price", "Total"]}
      rows={expoSales.map((s) => [s.product, s.quantity, rm(s.unitPrice), rm(s.total)])}
      foot={["Total sales", "", "", rm(expoSalesTotal)]}
    />
  );
}

export function ExpoCostTable() {
  return (
    <DataTable
      head={["Item", "Quantity bought", "Amount"]}
      rows={expoCosts.map((c) => [c.item, c.quantity, rm(c.amount)])}
      foot={["Total expenses", "", rm(expoCostTotal)]}
    />
  );
}

export function ExpoSummary() {
  const margin = (expoProfit / expoSalesTotal) * 100;
  const items = [
    { value: rm(expoSalesTotal), label: "Expo sales" },
    { value: rm(expoCostTotal), label: "Expo costs" },
    { value: rm(expoProfit), label: "Expo profit" },
    { value: `${margin.toFixed(1)}%`, label: "Profit margin" },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((i) => (
        <div key={i.label} className="rounded-2xl border border-border bg-card p-5">
          <p className="text-3xl font-extrabold tracking-tight text-primary">{i.value}</p>
          <p className="mt-1 text-sm text-muted-foreground">{i.label}</p>
        </div>
      ))}
    </div>
  );
}
