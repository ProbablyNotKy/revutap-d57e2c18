import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, FolderOpen, CalendarCheck } from "lucide-react";
import { Card, DataTable, ImageSlot, PageHero, Section, Todo } from "@/components/site/report";
import { team } from "@/content/team";

export const Route = createFileRoute("/team/")({
  head: () => ({ meta: [{ title: "Our Team — RevuTap" }] }),
  component: TeamPage,
});

const milestones = [
  { date: "Oct 2026", item: "Team formed, business idea chosen, BMC and pitch prepared" },
  {
    date: "Nov 2026",
    item: "Instagram and TikTok launched, prospect list of cafes near UMS built",
  },
  {
    date: "04 Nov 2026",
    item: "Quotation RT-Q-2026-001 sent to Island Rollers Legacy (50 stands)",
  },
  { date: "10 Nov 2026", item: "Purchase order IRL-PO-2026-018 received" },
  { date: "24 Nov 2026", item: "Invoice issued and 50% deposit (RM1,000) received" },
  { date: "10 Dec 2026", item: "50 programmed stands delivered" },
  { date: "12 Dec 2026", item: "Balance (RM1,000) received, order closed" },
  { date: "Dec 2026", item: "e-Portfolio website and final presentation prepared" },
];

function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="Who is in RevuTap"
        intro="Five students, each owning one part of the business. Click a member to see their individual e-portfolio."
      />

      <Section title="Company structure">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <Link
              key={m.slug}
              to="/team/$slug"
              params={{ slug: m.slug }}
              className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-elegant"
            >
              {m.photo ? (
                <img
                  src={m.photo}
                  alt={m.name}
                  className="aspect-square w-full rounded-2xl object-cover"
                />
              ) : (
                <ImageSlot label={`${m.name} photo`} aspect="aspect-square" />
              )}
              <p className="mt-4 font-bold">{m.name}</p>
              <p className="text-sm text-primary">{m.role}</p>
              <p className="mt-2 text-sm text-muted-foreground">{m.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                View portfolio{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Todo>
            Real names, student IDs and photos for members 2 to 5, in src/content/team.ts.
          </Todo>
        </div>
      </Section>

      <Section
        title="Management of group tasks"
        muted
        intro="Each member owned one area, with the founder coordinating. We split work by strength and checked progress every week."
      >
        <DataTable
          head={["Area", "Owner", "Key tasks"]}
          rows={team.map((m) => [m.role, m.name, m.responsibilities.slice(0, 2).join("; ")])}
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Card
            title={
              <span className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" /> WhatsApp group
              </span>
            }
          >
            Daily updates, quick decisions and sharing client leads.
          </Card>
          <Card
            title={
              <span className="flex items-center gap-2">
                <CalendarCheck className="h-5 w-5 text-primary" /> Weekly meeting
              </span>
            }
          >
            Reviewed sales, content and money, then set each member's tasks for the next week.
          </Card>
          <Card
            title={
              <span className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-primary" /> Shared drive
              </span>
            }
          >
            One place for designs, the prospect list, quotations, invoices and receipts.
          </Card>
        </div>
      </Section>

      <Section title="Project timeline">
        <ol className="relative space-y-6 border-l-2 border-border pl-6">
          {milestones.map((m) => (
            <li key={m.date + m.item} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-primary" />
              <p className="text-sm font-semibold text-primary">{m.date}</p>
              <p className="text-foreground">{m.item}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6">
          <Todo>
            Check the October and November dates and add any events, booths or meetings with photos.
          </Todo>
        </div>
      </Section>
    </>
  );
}
