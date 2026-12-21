import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MessageCircle, Handshake, Globe, Printer, Store } from "lucide-react";
import { Card, ImageSlot, PageHero, Photo, Section, Todo } from "@/components/site/report";
import { INSTAGRAM_URL, TIKTOK_URL, TikTokIcon } from "@/components/site/SiteLayout";
import { InstagramPostGrid } from "@/components/site/InstagramPosts";
import { postsOfType } from "@/content/instagram";

export const Route = createFileRoute("/marketing")({
  head: () => ({ meta: [{ title: "Marketing — RevuTap" }] }),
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

const contentTypes = [
  {
    title: "Teaser",
    image: {
      src: "/photos/instagram/reel-coming-to-you.jpg",
      alt: "Cover of the 'RevuTap is coming to you!' reel",
    },
    text: "Short reels that build curiosity before the expo, like 'RevuTap is coming to you!' (3 Dec 2026) and 'It started with an unexpected moment…' (5 Dec 2026).",
  },
  {
    title: "Soft-sell",
    image: {
      src: "/photos/meet-revutap-poster.jpg",
      alt: "Meet RevuTap poster explaining the NFC review stand",
    },
    text: "Educational posts that explain the idea, like our 'Meet RevuTap!' poster: what the stand does and why Google reviews matter.",
  },
  {
    title: "Hard-sell",
    image: { src: "/photos/expo-price-list.jpg", alt: "RevuTap expo price list poster" },
    text: "Direct offers with prices and a call to action, like our expo price list poster for Booth D20 L on 8 Dec 2026.",
  },
];

const linkTitle = "flex items-center gap-2 hover:text-primary";

function MarketingPage() {
  return (
    <>
      <PageHero
        eyebrow="Marketing"
        title="How we promoted RevuTap"
        intro="RevuTap sells to businesses, so we combined digital channels for awareness with traditional, face-to-face selling to close deals. Our marketing cost was RM0: everything ran on free social media, phone calls and personal connections."
      />

      <Section title="Digital channels">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card
            title={
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className={linkTitle}>
                <Instagram className="h-5 w-5 text-primary" /> Instagram
              </a>
            }
          >
            Product photos, client installs and how-to posts at @official.revutap.
          </Card>
          <Card
            title={
              <a href={TIKTOK_URL} target="_blank" rel="noreferrer" className={linkTitle}>
                <TikTokIcon className="h-5 w-5 text-primary" /> TikTok
              </a>
            }
          >
            Short videos of the one-tap demo at @off.revutap.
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
      </Section>

      <Section title="Traditional channels" muted>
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
            The stand itself works as a poster: every client's counter shows the RevuTap look to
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

      <Section title="Our B2B sales process">
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {salesSteps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="text-sm font-bold text-primary">Step {i + 1}</span>
              <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Teaser, soft-sell and hard-sell content" muted>
        <div className="grid gap-6 md:grid-cols-3">
          {contentTypes.map((c) => (
            <div key={c.title}>
              {c.image ? (
                <Photo src={c.image.src} alt={c.image.alt} aspect="aspect-[4/5]" fit="contain" />
              ) : (
                <ImageSlot label={`${c.title} post`} aspect="aspect-[4/5]" />
              )}
              <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
              <p className="mt-1 text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Todo>The WhatsApp message used for outreach (screenshot or text).</Todo>
        </div>
      </Section>

      <Section
        title="Our Instagram posts"
        intro="The posts we published on @official.revutap, grouped by type. Likes and comments are the public counts on 21 Dec 2026. Click a post to open it on Instagram."
      >
        {(["Teaser", "Soft-sell", "Hard-sell"] as const).map((t) => (
          <div key={t} className="mt-8 first:mt-0">
            <h3 className="mb-4 text-xl font-bold">{t}</h3>
            <InstagramPostGrid posts={postsOfType(t)} />
          </div>
        ))}
      </Section>

      <Section title="Stalls, events and visits" muted>
        <p className="max-w-3xl leading-relaxed text-muted-foreground">
          On 8 December 2026 we ran Booth D20 L at the Karnival Keusahawanan APK, Foyer PPIB, UMS.
          We promoted it on Instagram beforehand with teaser reels, a site map and a price list, and
          afterwards thanked our customers in a series of posts.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Photo
            src="/photos/instagram/thanks-dr-thara.jpg"
            alt="Dr Thara with RevuTap team members at the booth"
            caption="Dr Thara buying goodies at our booth"
          />
          <Photo
            src="/photos/instagram/thanks-booth-support.jpg"
            alt="Two customers at the RevuTap booth"
            caption="Customers at Booth D20 L"
            fit="contain"
          />
          <Photo
            src="/photos/instagram/thanks-goodies.jpg"
            alt="A customer holding goodies bought at the RevuTap booth"
            caption="A happy customer with her goodies"
            fit="contain"
          />
        </div>
        <div className="mt-6">
          <Todo>Photos and a short write-up of any pitching event or business visit.</Todo>
        </div>
      </Section>
    </>
  );
}
