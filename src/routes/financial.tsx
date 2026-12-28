import { FinancialCharts, ExpoChart } from "@/components/site/Results";
import {
  totalSales,
  costOfSales,
  grossProfit,
  totalExpenses,
  netProfit,
  closingCash,
  receipts,
  breakEvenStands,
} from "@/content/results";
import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Card, DataTable, ImageSlot, Photo, Section, Todo } from "@/components/site/report";
import { DarkHero } from "@/components/site/DarkHero";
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
  fixedCostItems,
  demoStandsCost,
  TEST_PRINTS_COST,
  fixedCosts,
} from "@/content/costing";

const pct = (n: number) => `${n.toFixed(1)}%`;

export const Route = createFileRoute("/financial")({
  head: () => ({ meta: [{ title: "Financial — RevuTAP" }] }),
  component: FinancialPage,
});

function FinancialPage() {
  return (
    <>
      <DarkHero
        eyebrow="Financial"
        title={
          <>
            Profitable from the{" "}
            <span className="inline-block bg-gradient-to-b from-white to-white/45 bg-clip-text text-transparent">
              second stand.
            </span>
          </>
        }
        feature={{ value: netProfit, prefix: "RM", decimals: 2, label: "Net profit" }}
        stats={[
          { value: totalSales, prefix: "RM", decimals: 2, label: "Total sales" },
          {
            value: breakEvenStands,
            suffix: " stands",
            label: `To break even on ${rm(fixedCosts)} of fixed costs`,
          },
          {
            value: startupCapital,
            prefix: "RM",
            label: `Start-up capital, ${MEMBERS} members × ${rm(CONTRIBUTION_PER_MEMBER)}`,
          },
          { value: closingCash, prefix: "RM", decimals: 2, label: "Closing cash" },
        ]}
      />
      <Section
        id="content"
        title="Sales, expenses and profit"
        intro="Based on the Island Rollers Legacy order, our December expo, and our fixed costs."
      >
        <FinancialCharts />
      </Section>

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
          <div className="mt-5">
            <DataTable
              head={["Fixed cost", "Amount"]}
              rows={fixedCostItems.map((f) => [f.item, rm(f.amount)])}
              foot={["Total fixed costs", rm(fixedCosts)]}
            />
          </div>
          <p className="mt-5 text-foreground">
            Break-even = {rm(fixedCosts)} ÷ {rm(contributionPerStand)} ={" "}
            {(fixedCosts / contributionPerStand).toFixed(2)}, rounded up to{" "}
            <strong className="text-primary">{breakEvenStands} stands</strong>. Selling just 2
            stands covers our fixed costs; the 50-stand order covered them many times over.
          </p>
        </Card>
      </Section>

      <Section title="Sales receipts" muted>
        <DataTable
          head={["Date", "Client", "Description", "Amount"]}
          rows={receipts.map((r) => [r.date, r.client, r.detail, rm(r.amount)])}
          foot={["", "", "Total sales so far", rm(totalSales)]}
        />
      </Section>

      <Section
        title="Expo sales and costs"
        intro="At Booth D20 L on 8 December 2026, we sold separate consumer products, because RevuTAP's stands are a B2B product. Costs are everything bought for the expo, including stock left over."
      >
        <ExpoSummary />
        <div className="mt-6">
          <ExpoChart />
        </div>
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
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
            ["Nov 2026", "Fixed: 5 demo stands for pitches and the expo", rm(demoStandsCost)],
            ["Nov 2026", "Fixed: test prints of the insert design", rm(TEST_PRINTS_COST)],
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
              {rm(grossProfit)} · Fixed costs (demo stands, test prints): {rm(fixedCosts)} ·
              Marketing and software: {rm(MARKETING_COST + SOFTWARE_COST)} (free) ·{" "}
              <strong className="text-foreground">Net profit: {rm(netProfit)}</strong>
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
      </Section>

      <Section title="Transaction record">
        <p className="text-muted-foreground">
          See the{" "}
          <Link className="text-primary underline" to="/appendix">
            document register
          </Link>
          . Redacted PDFs are pending.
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
        intro="Each member has their own eUsahawan (Go-eCommerce) account, and we all entered the same team sales and expenses, so every member's dashboard shows the same figures."
      >
        <div className="grid items-center gap-8 lg:grid-cols-[1.6fr_1fr]">
          <Photo
            src="/photos/eusahawan-team-dashboard.jpg"
            alt="Go-eCommerce dashboard showing yearly sales RM2,249.00, yearly expenses RM606.14 and total profit RM1,642.86"
            caption="eUsahawan dashboard from one member's account. Every member recorded the same team figures."
            aspect="aspect-[2/1]"
            fit="contain"
          />
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border">
            {[
              ["Yearly sales", "RM2,249.00"],
              ["Yearly expenses", "RM606.14"],
              ["Total profit", "RM1,642.86"],
            ].map(([k, v]) => (
              <div key={k} className="bg-card p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {k}
                </dt>
                <dd className="mt-1 text-2xl font-bold">{v}</dd>
              </div>
            ))}
            <div className="bg-card p-5 text-sm text-muted-foreground">
              The portal matches this report&apos;s figures.
            </div>
          </dl>
        </div>
        <h3 className="mb-4 mt-12 text-lg font-bold">Each member&apos;s dashboard</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
