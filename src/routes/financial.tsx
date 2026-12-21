import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Card, DataTable, ImageSlot, PageHero, Section, TBC, Todo } from "@/components/site/report";
import { team } from "@/content/team";
import { ExpoCostTable, ExpoSalesTable, ExpoSummary } from "@/components/site/Expo";
import { expoCostTotal, expoSalesTotal, rm } from "@/content/expo";
import {
  contributionPerStand,
  CONTRIBUTION_PER_MEMBER,
  costPerStand,
  MEMBERS,
  startupCapital,
  MARKETING_COST,
  SOFTWARE_COST,
  irlCost,
  irlGrossProfit,
  irlRevenue,
  SELLING_PRICE,
  unitCosts,
} from "@/content/costing";

const totalSales = irlRevenue + expoSalesTotal; // 2,249.00
const costOfSales = irlCost + expoCostTotal; // 553.19
const grossProfit = totalSales - costOfSales; // 1,695.81
const otherExpenses = MARKETING_COST + SOFTWARE_COST; // 0.00, both free
const netProfit = grossProfit - otherExpenses; // 1,695.81
const totalExpenses = costOfSales + otherExpenses; // 553.19
const closingCash = startupCapital + totalSales - totalExpenses; // 2,015.81
const pct = (n: number) => `${n.toFixed(1)}%`;

export const Route = createFileRoute("/financial")({
  head: () => ({ meta: [{ title: "Financial — RevuTap" }] }),
  component: FinancialPage,
});

function FinancialPage() {
  return (
    <>
      <PageHero
        eyebrow="Financial"
        title="Financial report"
        intro="Capital, costs, pricing, sales and the financial statements for the RevuTap project."
      />
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <Todo>
          Fixed costs for the break-even point (marked "RM —"). Stand costs, sales and expo figures
          are filled in and calculate automatically.
        </Todo>
      </div>

      <Section title="Start-up capital">
        <DataTable
          head={["Source", "Amount"]}
          rows={[
            [
              `Member contributions (${MEMBERS} members × ${rm(CONTRIBUTION_PER_MEMBER)})`,
              rm(startupCapital),
            ],
            ["Grants, loans or sponsors", rm(0)],
          ]}
          foot={["Total capital", rm(startupCapital)]}
        />
      </Section>

      <Section
        title="Product costing and pricing"
        muted
        intro="Cost to make one stand compared with the selling price."
      >
        <DataTable
          head={["Item", "Cost per stand", "Note"]}
          rows={unitCosts.map((c) => [c.item, rm(c.cost), c.note])}
          foot={["Total cost per stand", rm(costPerStand), ""]}
        />
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Card title="Starter Pack">
            RM40 for 1 stand. Profit {rm(SELLING_PRICE - costPerStand)} per stand (
            {pct(((SELLING_PRICE - costPerStand) / SELLING_PRICE) * 100)} margin).
          </Card>
          <Card title="Enterprise Package">
            RM350 for 10 stands (RM35 each). Profit {rm(350 - costPerStand * 10)} per package (
            {pct(((350 - costPerStand * 10) / 350) * 100)} margin).
          </Card>
          <Card title="Bulk B2B order (Island Rollers Legacy)">
            50 stands for {rm(irlRevenue)}. Cost {rm(irlCost)} (RM360.00 acrylic + RM19.71 NFC +
            RM50.00 inserts). Gross profit {rm(irlGrossProfit)} (
            {pct((irlGrossProfit / irlRevenue) * 100)} margin).
          </Card>
        </div>
      </Section>

      <Section title="Break-even analysis">
        <Card>
          <p className="font-mono text-foreground">
            Break-even units = Fixed costs ÷ (Selling price − Cost per stand)
          </p>
          <p className="mt-3">
            Selling price RM40.00 − cost per stand {rm(costPerStand)} = {rm(contributionPerStand)}{" "}
            towards fixed costs from every stand sold.
          </p>
          <p className="mt-2">
            Fixed costs (demo stands, marketing, etc.): RM — · Break-even: RM — ÷{" "}
            {rm(contributionPerStand)} = — stands
          </p>
        </Card>
        <div className="mt-6">
          <Todo>
            Fixed costs (anything not tied to a single stand, e.g. demo stands, marketing, printing
            tests). The break-even number of stands follows from it.
          </Todo>
        </div>
      </Section>

      <Section title="Sales" muted>
        <DataTable
          head={["Date", "Client", "Description", "Amount"]}
          rows={[
            ["24/11/2026", "Island Rollers Legacy", "50% deposit, 50 stands", "RM1,000.00"],
            ["12/12/2026", "Island Rollers Legacy", "Balance on delivery", "RM1,000.00"],
            ["Expo", "Expo customers", "Stickers, ornaments and squishies", rm(expoSalesTotal)],
            ["—", "—", "Other sales", <TBC key="a" />],
          ]}
          foot={["", "", "Total sales so far", rm(totalSales)]}
        />
      </Section>

      <Section
        title="Expo sales and costs"
        intro="For the course expo we sold separate consumer products, because RevuTap's stands are a B2B product. Costs are everything bought for the expo, including stock left over."
      >
        <ExpoSummary />
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-3 text-lg font-bold">Sales</h3>
            <ExpoSalesTable />
          </div>
          <div>
            <h3 className="mb-3 text-lg font-bold">Costs</h3>
            <ExpoCostTable />
          </div>
        </div>
      </Section>

      <Section title="Expenses">
        <DataTable
          head={["Date", "Item", "Amount"]}
          rows={[
            [
              "Nov 2026",
              "Island Rollers order: 50 acrylic stands, 50 NFC stickers, 50 inserts",
              rm(irlCost),
            ],
            ["Expo", "Expo stock and packaging", rm(expoCostTotal)],
            ["—", "Marketing: FREE (phone calls and personal connections)", rm(MARKETING_COST)],
            ["—", "Software and website: FREE (built in-house by the team)", rm(SOFTWARE_COST)],
          ]}
          foot={["", "Total expenses", rm(totalExpenses)]}
        />
      </Section>

      <Section title="Financial statements" muted>
        <div className="grid gap-6 md:grid-cols-3">
          <Card title="Income statement">
            <p>
              Sales: {rm(totalSales)} · Cost of sales: {rm(costOfSales)} · Gross profit:{" "}
              {rm(grossProfit)} · Marketing and software: {rm(MARKETING_COST + SOFTWARE_COST)}{" "}
              (free) · <strong className="text-foreground">Net profit: {rm(netProfit)}</strong>
            </p>
          </Card>
          <Card title="Cash flow statement">
            <p>
              Opening cash (capital): {rm(startupCapital)} · Cash in from sales: {rm(totalSales)} ·
              Cash out: {rm(totalExpenses)} · Net cash flow: {rm(totalSales - totalExpenses)} ·{" "}
              <strong className="text-foreground">Closing cash: {rm(closingCash)}</strong>
            </p>
          </Card>
          <Card title="Balance sheet">
            <p>
              Assets (cash): {rm(closingCash)} · Liabilities: {rm(0)} · Owners' equity: capital{" "}
              {rm(startupCapital)} + retained profit {rm(netProfit)} ={" "}
              <strong className="text-foreground">{rm(startupCapital + netProfit)}</strong>
            </p>
          </Card>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <ImageSlot label="Income statement" />
          <ImageSlot label="Cash flow statement" />
          <ImageSlot label="Balance sheet" />
        </div>
      </Section>

      <Section title="Transaction record">
        <p className="text-muted-foreground">
          Full documents for each transaction are on the Appendix page.
        </p>
        <div className="mt-6">
          <DataTable
            head={["Date", "Document", "Reference"]}
            rows={[
              ["04/11/2026", "Quotation to Island Rollers Legacy", "RT-Q-2026-001"],
              ["10/11/2026", "Purchase order received", "IRL-PO-2026-018"],
              ["24/11/2026", "Invoice and deposit receipt", "RT-INV-2026-001 · RT-OR-2026-001"],
              ["12/12/2026", "Balance receipt", "RT-OR-2026-002"],
            ]}
          />
        </div>
      </Section>
      <Section
        title="eUsahawan portal"
        muted
        intro="Screenshots of each member's eUsahawan portal records."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <div key={m.slug}>
              <ImageSlot label={`eUsahawan screenshot: ${m.name}`} aspect="aspect-video" />
              <Link
                to="/team/$slug"
                params={{ slug: m.slug }}
                className="mt-2 inline-block text-sm font-semibold text-primary"
              >
                {m.name}
              </Link>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
