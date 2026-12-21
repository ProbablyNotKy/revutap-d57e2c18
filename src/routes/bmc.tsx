import { createFileRoute } from "@tanstack/react-router";
import { ImageSlot, PageHero, Section, Todo } from "@/components/site/report";

export const Route = createFileRoute("/bmc")({
  head: () => ({ meta: [{ title: "Business Model Canvas — RevuTap" }] }),
  component: BmcPage,
});

type Block = { title: string; items: string[]; area: string };

// Grid areas follow the standard canvas layout on large screens.
const blocks: Block[] = [
  {
    title: "Key Partners",
    area: "lg:col-start-1 lg:row-start-1 lg:row-span-2",
    items: [
      "Acrylic stand supplier",
      "NFC sticker supplier",
      "Local print shop",
      "UMS and campus entrepreneurship programme",
    ],
  },
  {
    title: "Key Activities",
    area: "lg:col-start-2 lg:row-start-1",
    items: [
      "Designing branded inserts",
      "Programming NFC tags with each client's review link",
      "B2B prospecting and outreach",
      "Social media content",
    ],
  },
  {
    title: "Key Resources",
    area: "lg:col-start-2 lg:row-start-2",
    items: [
      "Team skills in design, sales and finance",
      "NFC programming phone app",
      "Instagram and TikTok accounts",
      "Demo stands",
    ],
  },
  {
    title: "Value Propositions",
    area: "lg:col-start-3 lg:row-start-1 lg:row-span-2",
    items: [
      "One tap opens the Google review form, with no app",
      "More reviews and a better Google Maps ranking",
      "Custom branding for each business",
      "Affordable one-off price from RM40",
    ],
  },
  {
    title: "Customer Relationships",
    area: "lg:col-start-4 lg:row-start-1",
    items: [
      "Personal service through WhatsApp",
      "Free setup and NFC programming",
      "After-sales support and replacement",
    ],
  },
  {
    title: "Channels",
    area: "lg:col-start-4 lg:row-start-2",
    items: ["WhatsApp outreach", "Walk-in demos", "Instagram and TikTok", "Website"],
  },
  {
    title: "Customer Segments",
    area: "lg:col-start-5 lg:row-start-1 lg:row-span-2",
    items: [
      "Cafes and restaurants",
      "Clinics and salons",
      "Car rentals",
      "Hotels and tourism operators in Sabah",
    ],
  },
  {
    title: "Cost Structure",
    area: "lg:col-start-1 lg:col-span-3 lg:row-start-3",
    items: [
      "Acrylic stands, NFC stickers and printing",
      "Marketing and content",
      "Delivery and transport",
    ],
  },
  {
    title: "Revenue Streams",
    area: "lg:col-start-4 lg:col-span-2 lg:row-start-3",
    items: [
      "One-off sale of stands (Starter RM40, Enterprise RM350)",
      "Bulk B2B orders",
      "Future: replacement inserts and multi-branch packages",
    ],
  },
];

function BmcPage() {
  return (
    <>
      <PageHero
        eyebrow="BMC"
        title="Business Model Canvas"
        intro="How RevuTap creates, delivers and captures value, in nine blocks."
      />

      <Section title="Our canvas">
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
        <div className="mt-6">
          <Todo>
            Check this canvas against the BMC your team submitted and update any block that differs.
          </Todo>
        </div>
      </Section>

      <Section title="Business pitching" muted>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-bold">Before the pitch</h3>
            <p className="mt-2 text-muted-foreground">Our first pitch deck and BMC report.</p>
            <div className="mt-4">
              <ImageSlot label="Pre-pitch slides (embed or screenshot)" aspect="aspect-video" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold">After the pitch</h3>
            <p className="mt-2 text-muted-foreground">
              Our final presentation after feedback from the panel.
            </p>
            <div className="mt-4">
              <ImageSlot label="Final presentation (embed or screenshot)" aspect="aspect-video" />
            </div>
          </div>
        </div>
        <div className="mt-6">
          <Todo>
            Links to both pitch decks (Canva or Google Slides), who presented, and what changed
            after feedback.
          </Todo>
        </div>
      </Section>
    </>
  );
}
