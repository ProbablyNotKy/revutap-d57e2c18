import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Star,
  AlertCircle,
  Lightbulb,
  Coffee,
  Stethoscope,
  Scissors,
  Car,
  Palmtree,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import { Card, ImageSlot, Section, Todo } from "@/components/site/report";
import { navItems } from "@/components/site/SiteLayout";
import { TeaserHero } from "@/components/site/TeaserHero";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RevuTAP — Business Report" },
      {
        name: "description",
        content:
          "RevuTAP business report: custom NFC stands that send customers straight to a Google Review page. A student venture from Kota Kinabalu, Sabah.",
      },
      { property: "og:title", content: "RevuTAP — Five stars, one tap away" },
      {
        property: "og:description",
        content:
          "Our entrepreneurship project report: product, achievements, marketing, financials, BMC and reflection.",
      },
    ],
  }),
  component: Index,
});

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110";
const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary";

const industries = [
  { icon: Coffee, label: "Cafes & restaurants" },
  { icon: Stethoscope, label: "Clinics" },
  { icon: Scissors, label: "Salons" },
  { icon: Car, label: "Car rentals" },
  { icon: Palmtree, label: "Tourism operators" },
];

function Index() {
  return (
    <>
      <TeaserHero />
      <section
        id="intro"
        className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-24"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-foreground">
            <Star className="h-3.5 w-3.5 fill-star text-star" /> APK Section 13 · Entrepreneurship
            2026
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
            Five Stars,{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">One Tap Away!</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            We’re eight students from Universiti Malaysia Sabah in Kota Kinabalu. We make custom NFC
            stands that send customers straight to a business's Google review page with one tap,
            with no app needed. This site is our project report.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link to="/achievements" className={btnPrimary}>
              See our results <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/product" className={btnSecondary}>
              Our product
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-primary opacity-15 blur-3xl" />
          <img
            src={hero}
            alt="Smartphone tapping a RevuTAP acrylic NFC stand on a cafe counter"
            width={1200}
            height={1200}
            className="w-full rounded-3xl object-cover shadow-elegant"
          />
          <img
            src="/brand/revutap-logo-192.png"
            alt="RevuTap logo: 5 stars, one tap away"
            width={144}
            height={144}
            className="absolute -bottom-6 -left-3 h-24 w-24 md:-bottom-8 md:-left-8 rotate-[-8deg] rounded-full shadow-elegant md:h-36 md:w-36"
          />
        </div>
      </section>

      <Section
        title="About RevuTAP"
        muted
        intro="Most happy customers never leave a review because finding the business on Google Maps takes too many steps. RevuTAP removes those steps."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <Card
            title={
              <span className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" /> The problem
              </span>
            }
          >
            Local SMEs depend on Google reviews to be found and trusted, but customers rarely bother
            to search for the business, open the listing and find the review button.
          </Card>
          <Card
            title={
              <span className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" /> Our solution
              </span>
            }
          >
            An acrylic stand with an NFC tag and a QR code, placed at the counter or on tables. One
            tap opens the business's Google review form directly.
          </Card>
        </div>
        <h3 className="mt-10 text-lg font-bold">Industry and target customers</h3>
        <p className="mt-2 text-muted-foreground">
          B2B service for small and medium businesses in Sabah that rely on walk-in customers.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {industries.map((it) => (
            <span
              key={it.label}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium"
            >
              <it.icon className="h-4 w-4 text-primary" /> {it.label}
            </span>
          ))}
        </div>
      </Section>

      <Section
        title="Our business practicum"
        intro="What kind of business we ran, in which industry, and what we sold."
      >
        <div className="grid gap-6 md:grid-cols-3">
          <Card title="Type of practicum">
            A real student-run company. We sold a physical product to local businesses (B2B), with
            quotations, invoices and receipts for every order.
          </Card>
          <Card title="Industry">
            Retail technology and digital marketing services for small businesses: tools that help
            SMEs win customers online.
          </Card>
          <Card title="Product and service">
            Custom NFC and QR review stands, plus setup: we find each client's Google Place ID and
            program the stand with their direct review link.
          </Card>
        </div>
      </Section>

      <Section title="Our presentation video" muted>
        <ImageSlot label="YouTube video of our group presentation" aspect="aspect-video" />
        <div className="mt-6">
          <Todo>
            Upload the group presentation video to YouTube and share the link, so it can be embedded
            here.
          </Todo>
        </div>
      </Section>

      <Section title="Explore the report">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {navItems
            .filter((n) => n.to !== "/")
            .map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="group flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 font-semibold transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                {n.label}{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
        </div>
      </Section>
    </>
  );
}
