import { createFileRoute } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { Card, DataTable, ImageSlot, PageHero, Section, TBC, Todo } from "@/components/site/report";
import { INSTAGRAM_URL, TIKTOK_URL, TikTokIcon } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/achievements")({
  head: () => ({ meta: [{ title: "Achievements — RevuTap" }] }),
  component: AchievementsPage,
});

const stats = [
  { value: "50", label: "Stands sold to our first B2B client" },
  { value: "RM2,000", label: "Revenue from the first order" },
  { value: "—", label: "Total stands sold (all clients)" },
  { value: "—", label: "Instagram + TikTok followers" },
];

function AchievementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Achievements"
        title="What we achieved"
        intro="Our results against the objectives we set, our sales, our social media reach and what customers said."
      />

      <Section title="Highlights">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-6">
              <p className="text-4xl font-extrabold tracking-tight text-primary">{s.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Todo>Fill in the totals marked "—" once all sales and follower counts are in.</Todo>
        </div>
      </Section>

      <Section title="Objectives vs results" muted>
        <DataTable
          head={["Objective", "Result", "Achieved?"]}
          rows={[
            [
              "Sell NFC review stands to local SMEs",
              "50 stands to Island Rollers Legacy (Labuan), plus other sales",
              "Yes",
            ],
            [
              "Help clients collect more Google reviews",
              "Review count before vs after for each client",
              "To confirm",
            ],
            ["Build an online presence", "Instagram and TikTok accounts launched", "Yes"],
            [
              "Practise the full sales cycle",
              "Quotation → PO → invoice → delivery → receipts completed",
              "Yes",
            ],
          ]}
        />
        <div className="mt-6">
          <Todo>
            Before and after Google review counts for at least one client. This is the strongest
            proof RevuTap works.
          </Todo>
        </div>
      </Section>

      <Section title="Sales">
        <DataTable
          head={["Client", "Location", "Stands", "Amount"]}
          rows={[
            ["Island Rollers Legacy", "Labuan", "50", "RM2,000"],
            ["Next client", "—", "—", <TBC key="t" />],
          ]}
          foot={["Total", "", "—", <TBC key="t" />]}
        />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <ImageSlot label="Chart: sales by month" />
          <ImageSlot label="Chart: sales by client or package" />
        </div>
      </Section>

      <Section title="Social media engagement" muted>
        <div className="grid gap-6 md:grid-cols-2">
          <Card
            title={
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-primary"
              >
                <Instagram className="h-5 w-5 text-primary" /> @official.revutap
              </a>
            }
          >
            <p>Followers: — · Views: — · Engagement rate: —</p>
            <div className="mt-4">
              <ImageSlot label="Instagram insights screenshot" aspect="aspect-video" />
            </div>
          </Card>
          <Card
            title={
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-primary"
              >
                <TikTokIcon className="h-5 w-5 text-primary" /> @off.revutap
              </a>
            }
          >
            <p>Followers: — · Views: — · Engagement rate: —</p>
            <div className="mt-4">
              <ImageSlot label="TikTok analytics screenshot" aspect="aspect-video" />
            </div>
          </Card>
        </div>
      </Section>

      <Section title="Customer feedback">
        <Todo>
          Results from a feedback form sent to clients (charts or screenshots) and 1 to 3 short
          quotes from business owners.
        </Todo>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <ImageSlot label="Feedback result 1" />
          <ImageSlot label="Feedback result 2" />
          <ImageSlot label="Client testimonial" />
        </div>
      </Section>
    </>
  );
}
