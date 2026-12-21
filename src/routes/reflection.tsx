import { createFileRoute } from "@tanstack/react-router";
import { Card, PageHero, Section, Todo } from "@/components/site/report";

export const Route = createFileRoute("/reflection")({
  head: () => ({ meta: [{ title: "Reflection — RevuTap" }] }),
  component: ReflectionPage,
});

const prompts = [
  {
    title: "What went well",
    text: "For example: landing a 50-stand B2B order, and running a full quotation-to-receipt sales cycle.",
  },
  {
    title: "Challenges we faced",
    text: "For example: convincing owners to try a new tool, sourcing stands at a low cost, and finding time around classes.",
  },
  {
    title: "What we learned",
    text: "About selling to businesses, pricing, teamwork and managing money.",
  },
  {
    title: "What we would do differently",
    text: "And where RevuTap could go next, such as more industries or subscription add-ons.",
  },
];

const members = Array.from({ length: 6 }, (_, i) => i + 1);

function ReflectionPage() {
  return (
    <>
      <PageHero
        eyebrow="Reflection"
        title="Looking back"
        intro="What running RevuTap taught us as a team and as individuals."
      />

      <Section title="Group reflection">
        <div className="grid gap-6 md:grid-cols-2">
          {prompts.map((p) => (
            <Card key={p.title} title={p.title}>
              {p.text}
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <Todo>
            Replace the example text in each card with the team's own reflection (a short paragraph
            each).
          </Todo>
        </div>
      </Section>

      <Section title="Individual reflections" muted>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {members.map((n) => (
            <Card key={n} title={`Member ${n} name`}>
              A few sentences on what this member learned and how they grew during the project.
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
