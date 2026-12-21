import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Star,
  Target,
  Eye,
  Flag,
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RevuTap — Business Report" },
      {
        name: "description",
        content:
          "RevuTap business report: custom NFC stands that send customers straight to a Google Review page. A student venture from Kota Kinabalu, Sabah.",
      },
      { property: "og:title", content: "RevuTap — Five stars, one tap away" },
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

const objectives = [
  "Sell RevuTap NFC review stands to local SMEs in Sabah.",
  "Help each client collect more Google reviews with less effort from their customers.",
  "Build an online presence on Instagram and TikTok to support B2B sales.",
  "Practise the full sales cycle: prospecting, quotation, purchase order, invoice, delivery and receipt.",
];

const teamSlots = Array.from({ length: 6 }, (_, i) => i + 1);

function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-foreground">
            <Star className="h-3.5 w-3.5 fill-star text-star" /> Entrepreneurship project report
            2026
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
            Five stars,{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">one tap away.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            RevuTap is a student venture from Kota Kinabalu, Sabah. We make custom NFC stands that
            send customers straight to a business's Google review page with one tap, with no app
            needed. This site is our project report.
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
            alt="Smartphone tapping a RevuTap acrylic NFC stand on a cafe counter"
            width={1200}
            height={1200}
            className="w-full rounded-3xl object-cover shadow-elegant"
          />
        </div>
      </section>

      <Section
        title="About RevuTap"
        muted
        intro="Most happy customers never leave a review because finding the business on Google Maps takes too many steps. RevuTap removes those steps."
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

      <Section title="Vision, mission and objectives">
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
                <Target className="h-5 w-5 text-primary" /> Mission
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
              {objectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </Card>
        </div>
        <div className="mt-6">
          <Todo>
            Check the vision, mission and objectives above with the team. They are drafts and can be
            reworded.
          </Todo>
        </div>
      </Section>

      <Section title="Meet the team" muted>
        <Todo>
          For each member: photo, full name, student ID, role (for example CEO, Finance, Marketing,
          Operations) and a one-line bio. Add or remove cards to match the team size.
        </Todo>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamSlots.map((n) => (
            <div key={n} className="rounded-2xl border border-border bg-card p-5">
              <ImageSlot label={`Member ${n} photo`} aspect="aspect-square" />
              <p className="mt-4 font-bold">Member {n} name</p>
              <p className="text-sm text-primary">Role</p>
              <p className="mt-1 text-sm text-muted-foreground">Student ID · short bio</p>
            </div>
          ))}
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
