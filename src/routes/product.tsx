import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  MousePointerClick,
  Smartphone,
  Star,
  Store,
  TrendingUp,
  Users,
  Nfc,
  QrCode,
  Link2,
  Layers,
} from "lucide-react";
import { Card, ImageSlot, PageHero, Section } from "@/components/site/report";
import { Stand3D } from "@/components/site/Stand3D";
import { EMAIL } from "@/components/site/SiteLayout";
import { BusinessModelCanvas } from "@/components/site/Bmc";
import { DataTable } from "@/components/site/report";

export const Route = createFileRoute("/product")({
  head: () => ({ meta: [{ title: "Product — RevuTAP" }] }),
  component: ProductPage,
});

const steps = [
  {
    icon: Store,
    title: "Spot the Stand",
    text: "The custom RevuTAP display sits at the checkout counter or on dining tables.",
  },
  {
    icon: Smartphone,
    title: "Tap to Connect",
    text: "Customers tap their phone on the stand, or scan the QR code. No app downloads needed.",
  },
  {
    icon: Star,
    title: "Leave 5 Stars",
    text: "The business's Google review form opens instantly, ready for a rating.",
  },
];

const benefits = [
  {
    icon: MousePointerClick,
    title: "Remove the Friction",
    text: "Customers no longer need to search for the business on Google Maps.",
  },
  {
    icon: TrendingUp,
    title: "Better Local SEO",
    text: "More reviews help a business rank higher on Google Maps.",
  },
  {
    icon: Users,
    title: "Drive More Traffic",
    text: "Better ratings build trust and bring in more customers.",
  },
];

const parts = [
  {
    icon: Layers,
    title: "Acrylic stand",
    text: "A5 table stand with a printed insert in the client's branding (black or white background).",
  },
  {
    icon: Nfc,
    title: "NFC sticker",
    text: "Programmed with the client's direct Google review link. Works with most modern phones.",
  },
  { icon: QrCode, title: "QR code backup", text: "Printed on the insert for phones without NFC." },
  {
    icon: Link2,
    title: "Direct review link",
    text: "Opens the Google 'write a review' form straight away, not just the Maps listing.",
  },
];

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110";
const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary";

function ProductPage() {
  return (
    <>
      <PageHero
        eyebrow="Product"
        title="The RevuTAP NFC review stand"
        intro="A custom acrylic stand that turns a happy customer into a Google review in a few seconds."
      />

      <Section title="Meet the stand">
        <div className="grid items-center gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Stand3D />
          </div>
          <div className="lg:col-span-2">
            <p className="text-lg leading-relaxed text-muted-foreground">
              A clear acrylic stand that holds an A5 insert designed for each business, with an NFC
              tag and a QR code behind the "Tap your phone here" circle. Customers tap or scan, and
              the Google review form opens straight away.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Move over the model to tilt it, and switch between the black and white inserts.
            </p>
          </div>
        </div>
      </Section>

      <Section title="What's in the stand" muted>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map((p) => (
            <Card
              key={p.title}
              title={
                <span className="flex items-center gap-2">
                  <p.icon className="h-5 w-5 text-primary" /> {p.title}
                </span>
              }
            >
              {p.text}
            </Card>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <ImageSlot label="Product photo: stand on a counter" />
          <ImageSlot label="Product photo: black version" />
          <ImageSlot label="Product photo: white version" />
        </div>
      </Section>

      <Section
        title="What makes RevuTAP unique"
        intro="Other ways to ask for reviews exist, but none are as quick for the customer or as complete for the owner."
      >
        <DataTable
          head={["", "Asking verbally", "Printed QR poster", "Generic NFC tag online", "RevuTAP"]}
          rows={[
            [
              "Opens the review form directly",
              "No",
              "Often only the Maps page",
              "Owner must program it",
              "Yes, pre-programmed",
            ],
            ["Works with tap and scan", "—", "Scan only", "Tap only", "Tap and QR scan"],
            ["Custom branding for the shop", "—", "DIY", "No", "Yes, designed for each client"],
            ["Setup and local support", "—", "—", "No", "Done for you, in Sabah"],
            ["Price", "Free", "Low", "Low, but no setup", "From RM40, one-off"],
          ]}
        />
      </Section>

      <Section title="How it works" muted>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="rounded-2xl border border-border bg-card p-8">
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-primary">
                  <s.icon className="h-7 w-7" />
                </div>
                <span className="text-5xl font-extrabold text-border">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Why local businesses choose RevuTAP">
        <div className="grid gap-10 md:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
                <b.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-xl font-bold">{b.title}</h3>
              <p className="mx-auto mt-3 max-w-xs leading-relaxed text-muted-foreground">
                {b.text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Pricing" muted>
        <div className="grid gap-8 md:grid-cols-2">
          <PriceCard
            name="Starter Pack"
            price="RM40"
            tagline="For independent cafes and shops."
            cta="Order now"
            features={["1 custom acrylic stand", "Pre-programmed NFC tag", "Plug-and-play setup"]}
            className={btnSecondary}
          />
          <PriceCard
            featured
            name="Enterprise Package"
            price="RM350"
            tagline="For hotel chains, franchises and multi-branch businesses."
            cta="Get a quote"
            features={[
              "10 custom branded stands",
              "Premium table tents",
              "Multi-branch deployment",
            ]}
            className={btnPrimary}
          />
        </div>
        <div className="mt-6">
          <a
            className="mb-4 inline-block font-semibold text-primary underline"
            href="https://www.instagram.com/official.revutap/p/DgZD47JTC06/"
            target="_blank"
            rel="noreferrer"
          >
            View the original package announcement ↗
          </a>
        </div>
      </Section>
      <Section
        title="Business Model Canvas"
        intro="How RevuTAP creates, delivers and captures value, in nine blocks."
      >
        <BusinessModelCanvas />
      </Section>
    </>
  );
}

function PriceCard({
  name,
  price,
  tagline,
  features,
  cta,
  featured,
  className,
}: {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  cta: string;
  featured?: boolean;
  className: string;
}) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl bg-card p-10 ${featured ? "border-2 border-primary shadow-elegant" : "border border-border"}`}
    >
      {featured && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-primary px-4 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
          Best value
        </span>
      )}
      <h3 className="text-xl font-bold">{name}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{tagline}</p>
      <p className="mt-6 text-5xl font-extrabold tracking-tight">{price}</p>
      <ul className="mt-8 flex-1 space-y-4">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-primary">
              <Check className="h-3.5 w-3.5" />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <a href={`mailto:${EMAIL}`} className={`mt-10 w-full ${className}`}>
        {cta}
      </a>
    </div>
  );
}
