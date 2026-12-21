import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Card, DataTable, ImageSlot, PageHero, Section, TBC, Todo } from "@/components/site/report";
import { team } from "@/content/team";
import { ExpoCostTable, ExpoSalesTable, ExpoSummary } from "@/components/site/Expo";
import { expoCostTotal, expoSalesTotal, rm } from "@/content/expo";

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
          Every amount marked "RM —". Replace it with your real figures, or upload screenshots of
          your spreadsheet in the slots instead.
        </Todo>
      </div>

      <Section title="Start-up capital">
        <DataTable
          head={["Source", "Amount"]}
          rows={[
            ["Member contributions", <TBC key="a" />],
            ["Other (grant, loan, sponsor)", <TBC key="b" />],
          ]}
          foot={["Total capital", <TBC key="c" />]}
        />
      </Section>

      <Section
        title="Product costing and pricing"
        muted
        intro="Cost to make one stand compared with the selling price."
      >
        <DataTable
          head={["Item", "Cost per stand"]}
          rows={[
            ["Acrylic stand", <TBC key="a" />],
            ["NFC sticker", <TBC key="b" />],
            ["Printed insert", <TBC key="c" />],
            ["Packaging", <TBC key="d" />],
          ]}
          foot={["Total cost per stand", <TBC key="e" />]}
        />
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Card title="Starter Pack">RM40 for 1 stand</Card>
          <Card title="Enterprise Package">RM350 for 10 stands (RM35 each)</Card>
          <Card title="Bulk B2B order">
            RM40 per stand, 50 stands for RM2,000 (Island Rollers Legacy)
          </Card>
        </div>
      </Section>

      <Section title="Break-even analysis">
        <Card>
          <p className="font-mono text-foreground">
            Break-even units = Fixed costs ÷ (Selling price − Cost per stand)
          </p>
          <p className="mt-3">
            Fixed costs: RM — · Selling price: RM40 · Cost per stand: RM — · Break-even: — stands
          </p>
        </Card>
      </Section>

      <Section title="Sales" muted>
        <DataTable
          head={["Date", "Client", "Description", "Amount"]}
          rows={[
            ["24/11/2026", "Island Rollers Legacy", "50% deposit, 50 stands", "RM1,000"],
            ["12/12/2026", "Island Rollers Legacy", "Balance on delivery", "RM1,000"],
            ["Expo", "Expo customers", "Stickers, ornaments and squishies", rm(expoSalesTotal)],
            ["—", "—", "Other sales", <TBC key="a" />],
          ]}
          foot={["", "", "Total sales", <TBC key="b" />]}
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
            ["—", "Materials (acrylic, NFC, printing)", <TBC key="a" />],
            ["Expo", "Expo stock and packaging", rm(expoCostTotal)],
            ["—", "Marketing", <TBC key="b" />],
            ["—", "Delivery / postage", <TBC key="c" />],
          ]}
          foot={["", "Total expenses", <TBC key="d" />]}
        />
      </Section>

      <Section title="Financial statements" muted>
        <div className="grid gap-6 md:grid-cols-3">
          <Card title="Income statement">
            <p>
              Sales: RM — · Cost of sales: RM — · Gross profit: RM — · Expenses: RM — · Net profit:
              RM —
            </p>
          </Card>
          <Card title="Cash flow statement">
            <p>Opening cash: RM — · Cash in: RM — · Cash out: RM — · Closing cash: RM —</p>
          </Card>
          <Card title="Balance sheet">
            <p>Assets: RM — · Liabilities: RM — · Owners' equity: RM —</p>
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
