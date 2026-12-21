// Business Model Canvas, shown on the Product page (matches the team's submitted BMC).
type Block = { title: string; items: string[]; area: string };

// Grid areas follow the standard canvas layout on large screens.
const blocks: Block[] = [
  {
    title: "Key Partnership",
    area: "lg:col-start-1 lg:row-start-1 lg:row-span-2",
    items: ["Wholesale NFC tag manufacturers", "Local acrylic fabricators"],
  },
  {
    title: "Key Activities",
    area: "lg:col-start-2 lg:row-start-1",
    items: [
      "NFC tag encoding and link QA",
      "Merchant cold pitching & demos",
      "Order packaging & on-site setup",
    ],
  },
  {
    title: "Key Resources",
    area: "lg:col-start-2 lg:row-start-2",
    items: [
      "Direct encoding hardware/software",
      "Acrylic display inventory stocks",
      "Brand assets & digital materials",
    ],
  },
  {
    title: "Value Proposition",
    area: "lg:col-start-3 lg:row-start-1 lg:row-span-2",
    items: [
      "Instant 5-star Google review prompt (1 tap)",
      "Boosts local SEO & Google Maps rank",
      "Cost-effective one-time payment",
    ],
  },
  {
    title: "Customer Relationship",
    area: "lg:col-start-4 lg:row-start-1",
    items: [
      "Personalized Onboarding",
      "Zero-friction after-sales tech support",
      "Review growth performance follow-ups",
    ],
  },
  {
    title: "Channels",
    area: "lg:col-start-4 lg:row-start-2",
    items: [
      "Direct sales (in-person merchant visits in KK)",
      "Official website & WhatsApp sales",
      "Social media showcases",
    ],
  },
  {
    title: "Customer Segments",
    area: "lg:col-start-5 lg:row-start-1 lg:row-span-2",
    items: [
      "Local restaurants, tourist cafes, bakeries, and bars (in KK, Tg. Aru, Gaya Street).",
      "Boutique hotels, homestays, car rental services",
      "Barbershops, spas etc.",
      "Food trucks & pop-up vendors",
    ],
  },
  {
    title: "Cost Structure",
    area: "lg:col-start-1 lg:col-span-3 lg:row-start-3",
    items: [
      "Direct material costs (NFC chips, acrylic blocks)",
      "Packaging and branded documentation materials",
      "Sales & marketing expenses (fuel and transport for in-person pitches)",
    ],
  },
  {
    title: "Revenue Streams",
    area: "lg:col-start-4 lg:col-span-2 lg:row-start-3",
    items: [
      "B2C Unit Sales: RM 40 / stand",
      "B2B Enterprise Packages: RM 350 / set",
      "Custom branding & setup charges",
      "Replacement tags & expansion packages",
    ],
  },
];

export function BusinessModelCanvas() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:grid-rows-[auto_auto_auto]">
      {blocks.map((b) => (
        <div key={b.title} className={`rounded-2xl border border-border bg-card p-5 ${b.area}`}>
          <h3 className="text-sm font-bold uppercase tracking-wide text-primary">{b.title}</h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
            {b.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
