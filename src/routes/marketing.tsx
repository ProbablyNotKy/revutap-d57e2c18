import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MessageCircle, Handshake } from "lucide-react";
import { Card, ImageSlot, PageHero, Section, Todo } from "@/components/site/report";
import { INSTAGRAM_URL, TIKTOK_URL, TikTokIcon } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/marketing")({
  head: () => ({ meta: [{ title: "Marketing — RevuTap" }] }),
  component: MarketingPage,
});

const salesSteps = [
  {
    title: "Prospect",
    text: "Build a list of local businesses near UMS and around Kota Kinabalu, with their Google rating and review count.",
  },
  { title: "Reach out", text: "Send a short WhatsApp message or walk in with a demo stand." },
  { title: "Demo", text: "Let the owner tap the stand and see their own review page open." },
  { title: "Quotation", text: "Send a formal quotation with a 30-day validity." },
  {
    title: "Purchase order and deposit",
    text: "Client confirms with a PO and pays a 50% deposit.",
  },
  {
    title: "Deliver and collect",
    text: "Program the NFC tags, deliver the stands and collect the balance with a receipt.",
  },
];

function MarketingPage() {
  return (
    <>
      <PageHero
        eyebrow="Marketing"
        title="How we reached customers"
        intro="RevuTap sells to businesses, not consumers, so our marketing mixes social media for awareness with direct, personal B2B sales."
      />

      <Section title="Marketing channels">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card
            title={
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-primary"
              >
                <Instagram className="h-5 w-5 text-primary" /> Instagram
              </a>
            }
          >
            Product photos, client installs and how-to posts at @official.revutap.
          </Card>
          <Card
            title={
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-primary"
              >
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
            Direct outreach to business owners, the main way Malaysian SMEs prefer to be contacted.
          </Card>
          <Card
            title={
              <span className="flex items-center gap-2">
                <Handshake className="h-5 w-5 text-primary" /> Face to face
              </span>
            }
          >
            Walk-in visits to cafes and shops with a demo stand.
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
      </Section>

      <Section title="Content and promotions">
        <Todo>
          Your best Instagram posts and TikTok videos (screenshots or links), any promo or discount
          you ran, and the WhatsApp message you used for outreach.
        </Todo>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <ImageSlot label="Instagram post" aspect="aspect-[4/5]" />
          <ImageSlot label="TikTok video" aspect="aspect-[4/5]" />
          <ImageSlot label="Promo poster" aspect="aspect-[4/5]" />
        </div>
      </Section>

      <Section title="Hard-sell activities" muted>
        <Todo>
          Photos and a short write-up of any booth, expo day, pitching event or business visits.
        </Todo>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <ImageSlot label="Event photo 1" />
          <ImageSlot label="Event photo 2" />
          <ImageSlot label="Event photo 3" />
        </div>
      </Section>
    </>
  );
}
