import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Rocket } from "lucide-react";
import { Card, PageHero, Section } from "@/components/site/report";

export const Route = createFileRoute("/problems-and-future")({
  head: () => ({ meta: [{ title: "Problems, Solutions & Future — RevuTAP" }] }),
  component: ProblemsPage,
});

const problems = [
  {
    problem:
      "At the expo, the ornaments we received were smaller than we expected, so RM6 each (the price on our poster) felt too high for what customers got.",
    solution:
      "We cut the price on the day to RM3 for mini and RM4 for standard ornaments, and told customers at the booth. We sold 31 ornaments (RM110), the most items of any product line after stickers.",
  },
  {
    problem: "Business owners did not know what NFC was, and some did not trust a student company.",
    solution:
      "We brought a working demo stand so owners could tap it with their own phone, and sent formal quotations and invoices to look professional.",
  },
  {
    problem: "Some customers' phones did not support NFC or had it switched off.",
    solution: "We added a QR code to every stand insert, so any phone can open the review page.",
  },
  {
    problem: "Ordinary Google Maps links made customers search for the review button.",
    solution:
      "We used the direct 'write a review' link with each business's Place ID, so the star rating opens straight away.",
  },
  {
    problem: "Finding each client's Google Place ID and programming tags took time.",
    solution:
      "We made a step-by-step checklist for looking up Place IDs, writing NTAG215 tags and testing each stand before delivery.",
  },
  {
    problem: "Balancing classes with sales visits, content and production.",
    solution:
      "We split the business into clear roles, used a WhatsApp group for daily updates and met weekly to set tasks.",
  },
  {
    problem: "Cash flow: we had to pay for materials before the client paid in full.",
    solution: "We asked for a 50% deposit on confirmation and the balance on delivery.",
  },
];

const future = [
  {
    title: "Show the tap first",
    text: "Our teaser led TikTok views. Next time, we’ll try two openings for the same demo and compare how many viewers ask for a quote.",
  },
  {
    title: "Follow up with local businesses",
    text: "Most Instagram views came from non-followers. We’ll invite café owners to message us for a demo and record which posts lead to enquiries and orders.",
  },
  {
    title: "Do better: start marketing earlier",
    text: "Post teasers and build followers before selling, so prospects can see proof when we visit.",
  },
  {
    title: "Do better: collect proof",
    text: "Record each client's Google review count before and after installing RevuTAP, to show results in numbers.",
  },
  {
    title: "Do better: target more walk-in sales",
    text: "Visit the cafes on our prospect list in person instead of relying on one large order.",
  },
  {
    title: "Future: more industries",
    text: "Package RevuTAP for clinics, salons, car rentals and tour operators across Sabah.",
  },
  {
    title: "Future: more products",
    text: "NFC cards and stickers for staff, Instagram follow stands and multi-branch bundles.",
  },
  {
    title: "Future: recurring income",
    text: "A small yearly fee for review-count reports, link changes and replacement inserts.",
  },
];

function ProblemsPage() {
  return (
    <>
      <PageHero
        eyebrow="Problems & Future"
        title="Problems, solutions and the way forward"
        intro="What went wrong, how we fixed it, and what we would do better or differently in a future business."
      />

      <Section title="Problems we faced and how we solved them">
        <div className="space-y-4">
          {problems.map((p) => (
            <div
              key={p.problem}
              className="grid gap-4 rounded-2xl border border-border bg-card p-6 md:grid-cols-2"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    Problem
                  </p>
                  <p className="mt-1">{p.problem}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    Solution
                  </p>
                  <p className="mt-1">{p.solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="What we could do better or differently" muted>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {future.map((f) => (
            <Card
              key={f.title}
              title={
                <span className="flex items-center gap-2">
                  <Rocket className="h-5 w-5 text-primary" /> {f.title}
                </span>
              }
            >
              {f.text}
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
