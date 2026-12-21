import { SalesCharts } from "@/components/site/Results";
import { followerTotal } from "@/content/social";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Eye, Flag, MapPin, Target } from "lucide-react";
import {
  Card,
  DataTable,
  ImageSlot,
  PageHero,
  Photo,
  Section,
  TBC,
  Todo,
} from "@/components/site/report";
import { EngagementTable } from "@/components/site/Engagement";
import { ExpoSalesTable, ExpoSummary } from "@/components/site/Expo";
import { InstagramPostGrid } from "@/components/site/InstagramPosts";
import { boothCustomerPhotos, postsOfType } from "@/content/instagram";
import { b2bSalesTotal, expoEvent, expoSalesTotal, rm } from "@/content/expo";

const expoLessons = [
  {
    title: "Best seller by revenue: special squishies",
    text: "Only 8 sold, but at RM10 each they brought in RM80, the most of any product. Customers were happy to pay more for something that felt special.",
  },
  {
    title: "Best seller by volume: stickers",
    text: "81 stickers sold in 27 bundles of three for RM1. A cheap, easy buy that got people to stop at the booth.",
  },
  {
    title: "Price to what the customer sees",
    text: "The ornaments were smaller than we expected, so we cut the price from RM6 to RM3 (mini) and RM4 (standard). We then sold 31 ornaments for RM110.",
  },
  {
    title: "Buy less, test demand first",
    text: "We bought 292 stickers and sold 81. Next time we would buy a small first batch, watch what sells, and restock only the winners.",
  },
  {
    title: "Small items open the conversation",
    text: "Cheap impulse items drew students and visitors to the booth, which gave us the chance to explain RevuTAP and show the NFC stand.",
  },
];

export const Route = createFileRoute("/achievements")({
  head: () => ({ meta: [{ title: "Achievements — RevuTAP" }] }),
  component: AchievementsPage,
});

const stats = [
  { value: "50", label: "Stands sold to our first B2B client" },
  { value: "RM2,000", label: "Revenue from the first order" },
  { value: rm(expoSalesTotal), label: "Sales at the course expo (profit RM125.52)" },
  { value: String(followerTotal), label: "Instagram + TikTok followers" },
];

function AchievementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Achievements"
        title="What we achieved"
        intro="Our results against the objectives we set, our sales, our social media reach and what customers said."
      />

      <Section title="Vision, goals and objectives">
        <div className="grid gap-6 md:grid-cols-3">
          <Card
            title={
              <span className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-primary" /> Vision
              </span>
            }
          >
            To be the go-to review tool for small businesses across Sabah.
          </Card>
          <Card
            title={
              <span className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" /> Goal
              </span>
            }
          >
            To help local businesses earn more Google reviews by making it effortless for happy
            customers to leave one.
          </Card>
          <Card
            title={
              <span className="flex items-center gap-2">
                <Flag className="h-5 w-5 text-primary" /> Objectives
              </span>
            }
          >
            <ul className="list-disc space-y-2 pl-5">
              <li>Sales: sell NFC review stands to local businesses.</li>
              <li>Social media: build engagement on Instagram and TikTok.</li>
              <li>Customer feedback: get positive feedback from clients.</li>
              <li>Learning: run a full quotation-to-receipt sales cycle.</li>
            </ul>
          </Card>
        </div>
      </Section>

      <Section title="Highlights" muted>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-6">
              <p className="text-4xl font-extrabold tracking-tight text-primary">{s.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Objectives vs results">
        <DataTable
          head={["Objective", "Result", "Achieved?"]}
          rows={[
            [
              "Sell NFC review stands to local SMEs",
              "50 stands to Island Rollers Legacy (Labuan)",
              "Yes",
            ],
            [
              "Help clients collect more Google reviews",
              "Review count before vs after for each client",
              "To confirm",
            ],
            [
              "Gain direct selling experience at the expo",
              "RM249.00 sales, RM125.52 profit from consumer products",
              "Yes",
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
            proof RevuTAP works.
          </Todo>
        </div>
      </Section>

      <Section
        id="expo"
        title="Karnival Keusahawanan APK"
        intro="RevuTAP's NFC stands are sold to businesses, not to the students and visitors at the course expo. So for the expo we sold separate, low-cost consumer products: stickers, ornaments and squishies. It let us practise direct selling, pricing and handling cash face to face."
      >
        <div className="mb-8 flex flex-wrap gap-3 text-sm font-medium">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
            <CalendarDays className="h-4 w-4 text-primary" /> {expoEvent.date}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
            <MapPin className="h-4 w-4 text-primary" /> {expoEvent.booth}
          </span>
          <span className="rounded-full border border-border bg-card px-4 py-2">
            {expoEvent.venue}
          </span>
        </div>
        <ExpoSummary />
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_320px]">
          <ExpoSalesTable />
          <Photo
            src="/photos/expo-price-list.jpg"
            alt="RevuTAP expo price list poster: stickers, ornaments and squishies"
            caption="Our expo price list poster (hard-sell). It shows ornaments at RM6, but they turned out smaller than expected, so we sold them at RM3 (mini) and RM4 (standard) on the day."
            aspect="aspect-[1/1.414]"
            fit="contain"
          />
        </div>
        <h3 className="mt-10 text-lg font-bold">Our expo stock</h3>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          <Photo
            src="/photos/expo-stock-stickers.jpg"
            alt="Packs of stickers prepared for the expo"
            caption="Stickers, sold in bundles of three for RM1."
            aspect="aspect-[3/4]"
          />
          <Photo
            src="/photos/expo-stock-ornaments.jpg"
            alt="Mini and standard ornaments packed for the expo"
            caption="Mini and standard ornaments."
            aspect="aspect-[3/4]"
          />
          <Photo
            src="/photos/expo-stock-squishies.jpg"
            alt="Box of squishies prepared for the expo"
            caption="Normal and special squishies."
            aspect="aspect-[3/4]"
          />
        </div>
        <h3 className="mt-10 text-lg font-bold">Our customers at the booth</h3>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          {boothCustomerPhotos.length} customers and groups who bought from us on the day, from our
          Instagram thank-you posts. Click a photo to open the post.
        </p>
        <div className="mt-4 grid grid-cols-3 gap-3 md:grid-cols-5 lg:grid-cols-7">
          {boothCustomerPhotos.map((p, i) => (
            <a
              key={p.src}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group block aspect-[3/4] overflow-hidden rounded-xl border border-border bg-muted"
            >
              <img
                src={p.src}
                alt={`Customer ${i + 1} at the RevuTAP booth holding what they bought`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </a>
          ))}
        </div>
        <h3 className="mt-10 text-lg font-bold">What we learned on the day</h3>
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {expoLessons.map((l) => (
            <Card key={l.title} title={l.title}>
              {l.text}
            </Card>
          ))}
        </div>
      </Section>

      <Section id="sales" title="Sales" muted>
        <DataTable
          head={["Customer", "Location", "Quantity", "Amount"]}
          rows={[
            ["Island Rollers Legacy (B2B)", "Labuan", "50 stands", rm(b2bSalesTotal)],
            ["Course expo (consumer products)", "Expo booth", "124 pieces", rm(expoSalesTotal)],
            ["Other B2B clients", "—", "—", <TBC key="t" />],
          ]}
          foot={["Total confirmed so far", "", "", rm(b2bSalesTotal + expoSalesTotal)]}
        />
        <SalesCharts />
      </Section>

      <Section
        title="Social media engagement"
        intro={
          <>
            Course formula:{" "}
            <strong className="text-foreground">
              engagement rate = total engagement ÷ total followers ÷ no. of posts × 100
            </strong>
            . Total engagement is likes + comments + shares + saves across all posts.
          </>
        }
      >
        <EngagementTable />
        <p className="mt-5 leading-relaxed">
          In our 21 December 2026 public snapshot, Instagram showed 198 followers and 12 posts, with
          48 public likes on the 10 posts whose likes are visible. TikTok showed 238 profile likes
          and 7,373 views across 11 posts. Our{" "}
          <a
            className="font-semibold text-primary underline"
            href="https://www.tiktok.com/@off.revutap/video/7715443521959873844"
            target="_blank"
            rel="noreferrer"
          >
            teaser
          </a>{" "}
          led with 2,157 views. Followers are summed across accounts and may overlap.
        </p>
        <div className="mt-6">
          <Todo>
            Add both platforms’ total interactions (likes, comments, shares and saves) from Insights
            and Analytics before calculating rates. Likes on the two 15 Nov Instagram posts are
            hidden publicly.
          </Todo>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <ImageSlot label="Instagram insights screenshot" aspect="aspect-video" />
          <ImageSlot label="TikTok analytics screenshot" aspect="aspect-video" />
        </div>
      </Section>

      <Section title="Customer feedback" muted>
        <p className="mb-6 max-w-3xl leading-relaxed text-muted-foreground">
          Customers who bought from our expo booth on 8 December 2026 were happy to pose with their
          goodies, and we thanked them publicly on Instagram.
        </p>
        <InstagramPostGrid posts={postsOfType("Customer feedback")} />
        <div className="mt-8">
          <Todo>
            Results from a feedback form sent to clients (charts or screenshots) and 1 to 3 short
            quotes from business owners.
          </Todo>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <ImageSlot label="Feedback form results" />
          <ImageSlot label="Client testimonial" />
        </div>
      </Section>
    </>
  );
}
