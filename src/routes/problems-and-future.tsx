import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, CircleDot, Lightbulb, Rocket } from "lucide-react";
import { Card, PageHero, Section } from "@/components/site/report";

export const Route = createFileRoute("/problems-and-future")({
  head: () => ({ meta: [{ title: "Problems, Solutions & Future — RevuTAP" }] }),
  component: ProblemsPage,
});

type Problem = {
  tag: string;
  title: string;
  happened: string;
  impact: string;
  solution: string;
  learned: string;
};

const problems: Problem[] = [
  {
    tag: "Expo · Pricing",
    title: "Our ornaments were smaller than we expected",
    happened:
      "We priced the car ornaments before the stock arrived. The price list poster said RM6 each and an Instagram caption said RM5. When we opened the boxes on expo day, the ornaments were noticeably smaller than the pictures we ordered from.",
    impact:
      "At RM6 the ornaments looked poor value next to the stickers and squishies. Visitors picked them up and put them back, and the printed poster could not be changed in time.",
    solution:
      "We cut the price on the spot to RM3 for mini ornaments and RM4 for standard ones, told every customer at the booth, and kept the poster as it was. We sold 31 ornaments for RM110, the most items of any line after stickers.",
    learned:
      "Check the actual stock before setting and printing prices, and price from what the customer sees in their hand, not from what we hoped to earn.",
  },
  {
    tag: "Expo · Stock",
    title: "We bought far more stock than we sold",
    happened:
      "For the expo we bought 292 stickers, 53 ornaments and 15 squishies. We sold 81 stickers, 31 ornaments and 12 squishies on the day.",
    impact:
      "Unsold stock tied up money. The RM123.48 cost includes everything we bought, so the expo profit of RM125.52 would have been higher with smaller orders.",
    solution:
      "We kept the leftover stickers and ornaments for future booths and giveaways with stand orders, instead of discounting them to nothing.",
    learned:
      "Buy small first, watch what sells in the first hour, and restock the best sellers. Our best seller by revenue was the special squishy (RM80 from just 8 pieces).",
  },
  {
    tag: "Sales",
    title: "Business owners did not know or trust NFC",
    happened:
      "When we explained the stand, many owners had never heard of NFC. Some were unsure about buying from a student company they had not heard of.",
    impact:
      "Explaining the technology in words took a long time and rarely led to a decision in the same conversation.",
    solution:
      "We stopped explaining and started demonstrating: we brought a working stand so owners could tap it with their own phone and watch their own Google review form open. We also sent formal paperwork (quotation, invoice and receipts) so we looked like a real supplier.",
    learned:
      "Show, don't tell. A ten-second demo convinced people faster than any pitch, and professional documents build trust for a new brand.",
  },
  {
    tag: "Product",
    title: "Some phones could not read the NFC tag",
    happened:
      "Some customers' phones did not support NFC, and on others NFC was switched off in the settings.",
    impact:
      "For those customers the stand did nothing when tapped, which made the product look broken.",
    solution:
      'We added a QR code to every insert as a backup, so any phone with a camera can still reach the review page. The insert says "tap or scan".',
    learned:
      "Always design a fallback. A product for the public has to work on every customer's phone, not just the newest ones.",
  },
  {
    tag: "Product",
    title: "Normal Google Maps links made customers hunt for the review button",
    happened:
      "Our first test tags opened the business's Google Maps listing. Customers then had to scroll and find the 'Write a review' button themselves.",
    impact:
      "Every extra step loses reviewers. Many people closed the page before they found the button.",
    solution:
      "We switched every tag and QR code to Google's direct review link, which uses the business's Place ID and opens the star rating straight away.",
    learned:
      "The whole value of RevuTAP is removing steps. Test the full journey on a real phone, from tap to posted review, before delivering.",
  },
  {
    tag: "Operations",
    title: "Setting up each stand took longer than planned",
    happened:
      "For every client we had to find their Google Place ID, design their insert, write the NTAG215 tag with the NFC Tools app and test it. For a 50-stand order that adds up.",
    impact:
      "Mistakes, such as a wrong link or an untested tag, would only show up after delivery, in front of the client's customers.",
    solution:
      "We wrote a step-by-step checklist: look up the Place ID, build the direct link, write the tag, lock it, then test-tap and scan every stand before packing.",
    learned:
      "A simple checklist turns a fiddly job into a repeatable process anyone in the team can do, and quality checks belong before delivery, not after.",
  },
  {
    tag: "Finance",
    title: "We had to pay for materials before the client paid",
    happened:
      "Acrylic stands, NFC stickers and printing all had to be bought before we could deliver the 50-stand order, but our only cash was the RM320 the eight of us put in.",
    impact: "Without money up front we could not have bought materials for a large order.",
    solution:
      "We asked for a 50% deposit (RM1,000) when the client confirmed with a purchase order, and the balance (RM1,000) on delivery, each backed by an invoice or receipt.",
    learned:
      "Deposits protect a small business's cash flow. Our quotation terms now always state 50% deposit and balance on delivery.",
  },
  {
    tag: "Sales",
    title: "Most of our sales came from one client",
    happened:
      "Island Rollers Legacy's 50-stand order (RM2,000) made up about 89% of our RM2,249 total sales. Walk-in sales to cafes did not close during the project.",
    impact:
      "Relying on one big order is risky: if it had fallen through, we would have had almost no stand sales.",
    solution:
      "We built a list of 21 cafes around UMS (1Borneo, Alamesra, Kingfisher and Telipok) to visit with a demo stand, and used the expo and social media to reach more businesses.",
    learned:
      "Spread sales across many small customers as well as big orders. Regular small orders are steadier than one large one.",
  },
  {
    tag: "Team",
    title: "Balancing classes with sales, content and production",
    happened:
      "All eight of us are full-time students. Sales visits, Instagram and TikTok posts, production and paperwork all competed with lectures and assignments.",
    impact: "Without a plan, tasks overlapped or were forgotten, and work piled up near deadlines.",
    solution:
      "We split the business into clear roles (manager, finance, marketing, operations and so on), used a WhatsApp group for daily updates and met weekly to set and check tasks.",
    learned:
      "Clear owners for each task, short daily updates and one weekly check-in keep a part-time team moving.",
  },
];

type Plan = { title: string; why: string; how: string };

const better: Plan[] = [
  {
    title: "Start marketing earlier",
    why: "We only began posting regularly once sales had started, so prospects had little proof to look at when we approached them.",
    how: "Post teasers and demo videos weeks before selling, build followers first, and keep a highlight of real installs to show owners.",
  },
  {
    title: "Show the tap first in every video",
    why: "Our TikTok teaser drew the most views of any post, and it opened with the product in action.",
    how: "Open every video with the tap in the first two seconds, try two openings for the same demo, and compare which one brings more enquiries.",
  },
  {
    title: "Collect proof from every client",
    why: "We could not show in numbers how much RevuTAP increased a client's reviews.",
    how: "Note each client's Google review count on installation day and again after one and three months, and ask satisfied owners for a short testimonial.",
  },
  {
    title: "Track which posts lead to sales",
    why: "Most of our Instagram views came from people who did not follow us, but we did not record which posts made someone message us.",
    how: "Ask every enquiry where they found us and keep a simple spreadsheet linking posts to enquiries and orders.",
  },
  {
    title: "Do more walk-in demos",
    why: "Our one big order came through a personal connection, and the cafe list was not fully visited.",
    how: "Block two afternoons a week to visit cafes on the prospect list with a demo stand, and follow up on WhatsApp the next day.",
  },
  {
    title: "Test stock before the event",
    why: "The ornament price cut and leftover stickers both came from buying and pricing before seeing the stock.",
    how: "Order a small sample first, price from the real item, then buy the main stock.",
  },
];

const roadmap: { when: string; items: Plan[] }[] = [
  {
    when: "Next 3 months",
    items: [
      {
        title: "Close the first cafe orders",
        why: "Cafes near UMS are on our doorstep and depend on Google reviews.",
        how: "Visit the 21 cafes on our list with a demo stand and offer the Starter Pack (RM40 per stand).",
      },
      {
        title: "Build a review-results case study",
        why: "Numbers sell better than claims.",
        how: "Track one client's review count before and after RevuTAP and turn it into a post and a one-page flyer.",
      },
    ],
  },
  {
    when: "6 to 12 months",
    items: [
      {
        title: "More industries across Sabah",
        why: "Clinics, salons, car rentals and tour operators also live on Google reviews.",
        how: "Make a ready-made insert design and pitch message for each industry, starting with tourism businesses in Kota Kinabalu.",
      },
      {
        title: "More NFC products",
        why: "One customer visit can sell more than one product.",
        how: "Add NFC cards and stickers for staff, Instagram-follow stands and bundles for businesses with several branches.",
      },
    ],
  },
  {
    when: "Long term",
    items: [
      {
        title: "Recurring income",
        why: "One-off sales end when the stand is delivered.",
        how: "Offer a small yearly plan with review-count reports, link changes and replacement inserts.",
      },
      {
        title: "Run RevuTAP as a real business",
        why: "We have a working product, a paying client and a full sales process.",
        how: "Register the business, keep proper accounts from day one and reinvest profit into stock and marketing.",
      },
    ],
  },
];

function ProblemsPage() {
  return (
    <>
      <PageHero
        eyebrow="Problems & Future"
        title="Problems, solutions and the way forward"
        intro="Every problem we hit while running RevuTAP, what it cost us, how we fixed it and what we learned. Then what we would do better and where we take the business next."
      />

      <Section
        title="Problems we faced and how we solved them"
        intro="Nine real problems from the expo, sales, the product, operations, money and teamwork."
      >
        <div className="space-y-6">
          {problems.map((p, i) => (
            <article
              key={p.title}
              className="spotlight grid gap-6 rounded-3xl border border-border bg-card p-6 md:p-8 lg:grid-cols-[260px_1fr]"
            >
              <header>
                <span className="text-5xl font-extrabold tracking-tight text-star/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  {p.tag}
                </p>
                <h3 className="mt-2 text-xl font-bold leading-snug">{p.title}</h3>
              </header>
              <div className="grid gap-5 sm:grid-cols-2">
                <Part icon={<CircleDot className="h-4 w-4" />} label="What happened">
                  {p.happened}
                </Part>
                <Part
                  icon={<AlertTriangle className="h-4 w-4 text-destructive" />}
                  label="Why it mattered"
                >
                  {p.impact}
                </Part>
                <Part icon={<CheckCircle2 className="h-4 w-4 text-primary" />} label="What we did">
                  {p.solution}
                </Part>
                <Part icon={<Lightbulb className="h-4 w-4 text-star" />} label="What we learned">
                  {p.learned}
                </Part>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        title="What we would do better or differently"
        intro="If we ran RevuTAP again tomorrow, these are the changes we would make, and why."
        muted
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {better.map((f) => (
            <Card
              key={f.title}
              title={
                <span className="flex items-center gap-2">
                  <Rocket className="h-5 w-5 text-primary" /> {f.title}
                </span>
              }
            >
              <p>
                <span className="font-semibold text-foreground">Why: </span>
                {f.why}
              </p>
              <p className="mt-3">
                <span className="font-semibold text-foreground">How: </span>
                {f.how}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        title="Future plans"
        intro="Where we would take RevuTAP next, step by step, while staying lean and bootstrapped."
      >
        <ol className="relative space-y-10 border-l border-border pl-8">
          {roadmap.map((r) => (
            <li key={r.when} className="relative">
              <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-background bg-star ring-1 ring-star" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
                {r.when}
              </p>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                {r.items.map((f) => (
                  <Card key={f.title} title={f.title}>
                    <p>
                      <span className="font-semibold text-foreground">Why: </span>
                      {f.why}
                    </p>
                    <p className="mt-3">
                      <span className="font-semibold text-foreground">How: </span>
                      {f.how}
                    </p>
                  </Card>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}

function Part({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div>
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
        {icon} {label}
      </p>
      <p className="mt-2 leading-relaxed">{children}</p>
    </div>
  );
}
