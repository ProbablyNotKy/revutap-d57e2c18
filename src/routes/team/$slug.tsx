import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Card, ImageSlot, Section, Todo } from "@/components/site/report";
import { getMember, team } from "@/content/team";

export const Route = createFileRoute("/team/$slug")({
  loader: ({ params }) => {
    const member = getMember(params.slug);
    if (!member) throw notFound();
    return member;
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.name ?? "Portfolio"} — RevuTAP e-Portfolio` }],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const m = Route.useLoaderData();
  const idx = team.findIndex((t) => t.slug === m.slug);
  const next = team[(idx + 1) % team.length] ?? m;

  return (
    <>
      <section className="bg-muted">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 md:grid-cols-[240px_1fr]">
          {m.photo ? (
            <img
              src={m.photo}
              alt={m.name}
              className="aspect-[3/4] w-full rounded-3xl object-cover"
            />
          ) : (
            <ImageSlot label="Photo" aspect="aspect-square" />
          )}
          <div>
            <Link
              to="/team"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
            >
              <ArrowLeft className="h-4 w-4" /> All members
            </Link>
            <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Individual e-Portfolio
            </p>
            <h1 className="mt-2 text-balance text-3xl font-extrabold tracking-tight md:text-5xl">
              {m.name}
            </h1>
            <p className="mt-2 text-lg font-semibold">{m.role}</p>
            <p className="text-sm text-muted-foreground">Student ID: {m.studentId || "—"}</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{m.summary}</p>
          </div>
        </div>
      </section>

      {m.draft && (
        <div className="mx-auto max-w-6xl px-6 pt-10">
          <Todo>
            This portfolio is a draft. The tasks and reflection are based on the role and still need{" "}
            {m.name}’s review.
          </Todo>
        </div>
      )}

      <Section title="Responsibilities">
        <ul className="grid gap-3 md:grid-cols-2">
          {!m.responsibilities.length && <Todo>Responsibilities to confirm.</Todo>}
          {m.responsibilities.map((r) => (
            <li
              key={r}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> {r}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="What I did" muted>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {!m.contributions.length && (
            <Todo>Add personal contributions and supporting evidence.</Todo>
          )}
          {m.contributions.map((c) => (
            <Card key={c.title} title={c.title}>
              {c.detail}
            </Card>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {m.evidence.map((label) => (
            <ImageSlot key={label} label={label} />
          ))}
        </div>
      </Section>

      <Section title="eUsahawan portal">
        <ImageSlot label={`eUsahawan portal screenshot for ${m.name}`} aspect="aspect-video" />
      </Section>

      <Section title="Skills gained" muted>
        <div className="flex flex-wrap gap-3">
          {!m.skills.length && <Todo>Add skills developed during the project.</Todo>}
          {m.skills.map((s) => (
            <span
              key={s}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium"
            >
              {s}
            </span>
          ))}
        </div>
      </Section>

      <Section title="My reflection">
        <blockquote className="border-l-4 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">
          {m.reflection || "Personal reflection pending."}
        </blockquote>
        <div className="mt-10">
          <Link
            to="/team/$slug"
            params={{ slug: next.slug }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 font-semibold transition-all hover:border-primary hover:text-primary"
          >
            Next: {next.name}
          </Link>
        </div>
      </Section>
    </>
  );
}
