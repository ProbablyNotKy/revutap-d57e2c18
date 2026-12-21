import { Campaigns } from "@/components/site/Campaigns";
import { MarketingHero } from "@/components/site/MarketingHero";
import { InstagramPostCard } from "@/components/site/InstagramPosts";
import { postsOfType } from "@/content/instagram";
import { expoProfit, expoSalesTotal, rm } from "@/content/expo";
import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MessageCircle, Handshake, Globe, Printer, Store } from "lucide-react";
import { Card, Photo, Section } from "@/components/site/report";
import { INSTAGRAM_URL, TIKTOK_URL, TikTokIcon } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/marketing")({
  head: () => ({ meta: [{ title: "Marketing — RevuTAP" }] }),
  component: MarketingPage,
});

const salesSteps = [
  {
    title: "Prospect",
    text: "List local businesses near UMS and around Kota Kinabalu, with their location and priority.",
  },
  {
    title: "Reach out",
    text: "Send a short WhatsApp message in English or Bahasa Melayu, or walk in with a demo stand.",
  },
  { title: "Demo", text: "Let the owner tap the stand and watch their own review page open." },
  { title: "Quotation", text: "Send a formal quotation with a 30-day validity." },
  {
    title: "Purchase order and deposit",
    text: "The client confirms with a PO and pays a 50% deposit.",
  },
  {
    title: "Deliver and collect",
    text: "Program the NFC tags, deliver the stands and collect the balance with a receipt.",
  },
];

const linkTitle = "flex items-center gap-2 hover:text-primary";

function MarketingPage() {
  return (
    <>
      <MarketingHero />

      <Section
        id="content"
        title="Our channels"
        intro="RevuTAP sells to businesses, so we combined digital channels for awareness with traditional, face-to-face selling to close deals. Our marketing cost was RM0: everything ran on free social media, phone calls and personal connections."
      >
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Digital
        </h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card
            title={
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className={linkTitle}>
                <Instagram className="h-5 w-5 text-primary" /> Instagram
              </a>
            }
          >
            Product packages, review tips and booth photos at @official.revutap.
          </Card>
          <Card
            title={
              <a href={TIKTOK_URL} target="_blank" rel="noreferrer" className={linkTitle}>
                <TikTokIcon className="h-5 w-5 text-primary" /> TikTok
              </a>
            }
          >
            Product introductions and event videos at @off.revutap.
          </Card>
          <Card
            title={
              <span className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" /> WhatsApp
              </span>
            }
          >
            Direct B2B outreach and follow-ups, the way most Malaysian SME owners prefer to be
            contacted.
          </Card>
          <Card
            title={
              <span className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" /> Website
              </span>
            }
          >
            This site, with our product, pricing and contact email in one place.
          </Card>
        </div>
        <h3 className="mb-4 mt-10 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Traditional
        </h3>
        <div className="grid gap-6 md:grid-cols-3">
          <Card
            title={
              <span className="flex items-center gap-2">
                <Handshake className="h-5 w-5 text-primary" /> Walk-in demos
              </span>
            }
          >
            Visiting cafes and shops with a demo stand so owners could try it themselves.
          </Card>
          <Card
            title={
              <span className="flex items-center gap-2">
                <Printer className="h-5 w-5 text-primary" /> Printed materials
              </span>
            }
          >
            The stand itself works as a poster: every client's counter shows the RevuTAP look to
            their customers.
          </Card>
          <Card
            title={
              <span className="flex items-center gap-2">
                <Store className="h-5 w-5 text-primary" /> Referrals
              </span>
            }
          >
            Family and campus networks introduced us to business owners, including our first bulk
            client.
          </Card>
        </div>
      </Section>

      <Section title="Our B2B sales process" muted>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {salesSteps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="text-sm font-bold text-primary">Step {i + 1}</span>
              <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold">Outreach in practice</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Two real WhatsApp pitches. In the first, we kept it casual and local, said who the
              product is for (restaurants and shops), shared our website so they could see the
              stand, and set up a video call to walk them through it. In the second, we pitched the
              idea of UMS Beach Club collecting more reviews from UMS students, with free games as a
              possible reward for reviews.
            </p>
          </div>
          <div className="grid items-start gap-6 sm:grid-cols-5 lg:col-span-3">
            <div className="md:col-span-3">
              <Photo
                src="/photos/whatsapp-outreach.jpg"
                alt="WhatsApp chat pitching RevuTAP to a business contact, with the contact's name hidden"
                caption="Pitch to a business contact. Name and photo hidden for privacy."
                aspect="aspect-[2/1]"
                fit="contain"
              />
            </div>
            <div className="md:col-span-2">
              <Photo
                src="/photos/whatsapp-outreach-beach-club.jpg"
                alt="WhatsApp message about helping UMS Beach Club get more reviews from UMS students, with the name hidden"
                caption="Pitch about UMS Beach Club reviews. Name hidden for privacy."
                aspect="aspect-square"
                fit="contain"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Teaser, soft-sell and hard-sell content"
        intro="Our three TikTok campaigns, the two posters we used, and what the numbers told us."
      >
        <Campaigns posters={false} />
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 leading-relaxed sm:p-8">
            <h3 className="text-xl font-bold">What drew attention</h3>
            <p className="mt-3">
              In our 21 December public snapshot, the TikTok teaser drew 2,157 views, compared with
              442 for the package offer and 172 for the educational post. In the 28 days ending 20
              December, the same teaser recorded 2,143 views. These counts overlap.
            </p>
            <p className="mt-3">
              Reels accounted for 55.1% of Instagram views. Short videos are a good format to test
              for product demos. We still need to track which posts lead to enquiries.
            </p>
            <a
              className="mt-4 inline-block font-semibold text-primary underline"
              href="/achievements#insights"
            >
              Compare the dashboard results →
            </a>
          </div>
          <Campaigns cards={false} />
        </div>
      </Section>

      <Section
        muted
        title="Our Instagram posts"
        intro="The posts we published on @official.revutap, grouped by type. Likes and comments are the public counts on 21 Dec 2026. Click a post to open it on Instagram."
      >
        <div className="grid gap-8 lg:grid-cols-3">
          {(["Teaser", "Soft-sell", "Hard-sell"] as const).map((t) => (
            <div key={t}>
              <h3 className="mb-4 flex items-baseline justify-between text-xl font-bold">
                {t}
                <span className="text-sm font-medium text-muted-foreground">
                  {postsOfType(t).length} posts
                </span>
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                {postsOfType(t).map((p) => (
                  <InstagramPostCard key={p.id} post={p} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Karnival Keusahawanan APK"
        intro="8 December 2026 · Booth D20 L · Foyer PPIB, UMS"
      >
        <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="leading-relaxed">
              We promoted our NFC stand to business owners and offered small items for students and
              visitors. Our Instagram caption advertised stickers at RM1 each, car ornaments at RM5
              and squishies at RM10. The printed price list showed RM6 for ornaments. When the
              ornaments arrived smaller than expected, we lowered the price to RM3 for mini
              ornaments and RM4 for standard ones. We sold stickers in bundles of three for RM1 and
              squishies at RM8 or RM10, depending on the type.
            </p>
            <div className="mt-5 flex flex-wrap gap-6 font-semibold text-primary underline">
              <a
                href="https://www.instagram.com/official.revutap/p/DgooaS0PapS/"
                target="_blank"
                rel="noreferrer"
              >
                Booth announcement ↗
              </a>
              <a
                href="https://www.instagram.com/official.revutap/p/DgopO0Jv60E/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram prices ↗
              </a>
              <a href="/achievements#expo">Actual sales and profit →</a>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border">
            {[
              ["Date", "8 Dec 2026"],
              ["Booth", "D20 L, Foyer PPIB"],
              ["Sales", rm(expoSalesTotal)],
              ["Profit", rm(expoProfit)],
            ].map(([k, v]) => (
              <div key={k} className="bg-card p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {k}
                </dt>
                <dd className="mt-1 text-xl font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Photo
            src="/photos/instagram/thanks-dr-thara.jpg"
            alt="Dr Thara with RevuTAP team members at the booth"
            caption="Dr Thara buying goodies at our booth"
            fit="contain"
          />
          <Photo
            src="/photos/instagram/thanks-booth-support.jpg"
            alt="Two customers at the RevuTAP booth"
            caption="Customers at Booth D20 L"
            fit="contain"
          />
          <Photo
            src="/photos/instagram/thanks-goodies.jpg"
            alt="A customer holding goodies bought at the RevuTAP booth"
            caption="A happy customer with her goodies"
            fit="contain"
          />
        </div>
      </Section>
    </>
  );
}
