import { createFileRoute } from "@tanstack/react-router";
import { ImageSlot, PageHero, Section, Todo } from "@/components/site/report";

export const Route = createFileRoute("/individual-assignments")({
  head: () => ({ meta: [{ title: "Individual Assignments — RevuTap" }] }),
  component: IndividualPage,
});

const members = Array.from({ length: 6 }, (_, i) => i + 1);

function IndividualPage() {
  return (
    <>
      <PageHero
        eyebrow="Individual Assignments"
        title="Individual work"
        intro="Each team member's individual assignment and personal contribution to RevuTap."
      />

      <Section title="Team members">
        <Todo>
          For each member: name, student ID, the individual assignment (link or screenshot) and
          their main contribution. Add or remove cards to match the team size.
        </Todo>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {members.map((n) => (
            <div key={n} className="rounded-2xl border border-border bg-card p-5">
              <ImageSlot label={`Member ${n}: assignment preview`} />
              <p className="mt-4 font-bold">Member {n} name</p>
              <p className="text-sm text-muted-foreground">Student ID</p>
              <p className="mt-2 text-sm text-muted-foreground">Contribution: —</p>
              <p className="mt-1 text-sm font-semibold text-primary">Assignment link</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
