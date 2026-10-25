import { createFileRoute } from "@tanstack/react-router";
import {
  Store, Smartphone, Star, MousePointerClick, TrendingUp, Users, Check, ArrowRight,
  Instagram, Facebook, Linkedin, Mail,
} from "lucide-react";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RevuTap — Five stars, one tap away" },
      { name: "description", content: "Custom NFC stands that send customers straight to your Google Review page. Built for cafes, restaurants and hotels." },
      { property: "og:title", content: "RevuTap — Five stars, one tap away" },
      { property: "og:description", content: "Collect more 5-star Google Reviews with a single tap. Zero apps required." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const btnPrimary = "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110";
const btnSecondary = "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary";

const steps = [
  { icon: Store, title: "Spot the Stand", text: "Place your custom RevuTap display at your checkout counter or dining tables." },
  { icon: Smartphone, title: "Tap to Connect", text: "Customers simply tap their phone against the stand. No app downloads needed." },
  { icon: Star, title: "Leave 5 Stars", text: "Your exact Google Review page auto-opens instantly for frictionless submission." },
];
const benefits = [
  { icon: MousePointerClick, title: "Remove the Friction", text: "Stop asking customers to manually search for your business online." },
  { icon: TrendingUp, title: "Dominate Local SEO", text: "Higher review volumes push you to the top of Google Maps." },
  { icon: Users, title: "Drive More Traffic", text: "Better ratings equal more trust and more foot traffic." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-2xl font-extrabold tracking-tight text-primary">RevuTap</a>
          <div className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#how" className="transition-colors hover:text-primary">How it Works</a>
            <a href="#pricing" className="transition-colors hover:text-primary">Pricing</a>
            <a href="#contact" className="transition-colors hover:text-primary">Contact</a>
          </div>
          <a href="#pricing" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-elegant">Get Started</a>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-foreground">
              <Star className="h-3.5 w-3.5 fill-star text-star" /> NFC review stands for local businesses
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
              Five stars, <span className="bg-gradient-primary bg-clip-text text-transparent">one tap away.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Boost your local Google Maps ranking effortlessly. RevuTap provides custom NFC displays that send customers straight to your review page with a single tap. Zero friction, zero apps required.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#pricing" className={btnPrimary}>Order Your Stand <ArrowRight className="h-4 w-4" /></a>
              <a href="#how" className={btnSecondary}>See How It Works</a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-primary opacity-15 blur-3xl" />
            <img src={hero} alt="Smartphone tapping a RevuTap acrylic NFC stand on a cafe counter" width={1200} height={1200} className="w-full rounded-3xl object-cover shadow-elegant" />
          </div>
        </section>

        <section id="how" className="scroll-mt-20 bg-muted py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-center text-sm font-semibold uppercase tracking-widest text-primary">How it works</p>
            <h2 className="mt-3 text-center text-4xl font-bold tracking-tight">Three steps to more reviews</h2>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {steps.map((s, i) => (
                <div key={s.title} className="rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant">
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-primary"><s.icon className="h-7 w-7" /></div>
                    <span className="text-5xl font-extrabold text-border">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-center text-4xl font-bold tracking-tight">Why local businesses love RevuTap</h2>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant"><b.icon className="h-7 w-7" /></div>
                <h3 className="mt-6 text-xl font-bold">{b.title}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="scroll-mt-20 bg-muted py-24">
          <div className="mx-auto max-w-5xl px-6">
            <p className="text-center text-sm font-semibold uppercase tracking-widest text-primary">Pricing</p>
            <h2 className="mt-3 text-center text-4xl font-bold tracking-tight">Simple packages, real results</h2>
            <div className="mt-16 grid gap-8 md:grid-cols-2">
              <PriceCard name="Starter Pack" price="RM40" tagline="Perfect for independent cafes." cta="Buy Now"
                features={["1 custom acrylic stand", "Pre-programmed NFC tag", "Plug-and-play setup"]} />
              <PriceCard featured name="Enterprise Package" price="RM350" tagline="Perfect for hotel chains and franchises." cta="Get a Quote"
                features={["10 custom branded stands", "Premium table tents", "Multi-branch deployment"]} />
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-border py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div>
            <span className="text-xl font-extrabold text-primary">RevuTap</span>
            <p className="mt-1 text-sm text-muted-foreground">© 2026 RevuTap. All rights reserved.</p>
          </div>
          <a href="mailto:revutapkk@gmail.com" className="inline-flex items-center gap-2 font-medium transition-colors hover:text-primary"><Mail className="h-4 w-4" /> revutapkk@gmail.com</a>
          <div className="flex gap-3">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social link" className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-primary hover:text-primary"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function PriceCard({ name, price, tagline, features, cta, featured }: { name: string; price: string; tagline: string; features: string[]; cta: string; featured?: boolean }) {
  return (
    <div className={`relative flex flex-col rounded-2xl bg-card p-10 transition-all duration-300 hover:-translate-y-1 ${featured ? "border-2 border-primary shadow-elegant" : "border border-border hover:shadow-elegant"}`}>
      {featured && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-primary px-4 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">Most Popular</span>}
      <h3 className="text-xl font-bold">{name}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{tagline}</p>
      <p className="mt-6 text-5xl font-extrabold tracking-tight">{price}</p>
      <ul className="mt-8 flex-1 space-y-4">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-3"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-primary"><Check className="h-3.5 w-3.5" /></span>{f}</li>
        ))}
      </ul>
      <a href="mailto:revutapkk@gmail.com" className={`mt-10 w-full ${featured ? btnPrimary : btnSecondary}`}>{cta}</a>
    </div>
  );
}
