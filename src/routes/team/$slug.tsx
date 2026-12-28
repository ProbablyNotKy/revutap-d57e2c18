import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AlertTriangle, ArrowLeft, CheckCircle2, Lightbulb } from "lucide-react";
import { Card, ImageSlot, Photo, Section, Todo } from "@/components/site/report";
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
      <section
        data-dark-hero
        className="relative -mt-[65px] overflow-hidden bg-[#05070d] text-white"
      >
        <div className="pointer-events-none absolute -left-[10%] top-[10%] h-[60vmin] w-[90vmin] rounded-full bg-[#1B2A6B] opacity-70 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-[20%] right-[5%] h-[40vmin] w-[60vmin] rounded-full bg-star/15 blur-[120px]" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="film-grain" />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-[calc(65px+7vh)] md:grid-cols-[260px_1fr] md:pb-20">
          {m.photo ? (
            <img
              src={m.photo}
              alt={m.name}
              className="rise aspect-[3/4] w-full rounded-3xl object-cover shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/15"
            />
          ) : (
            <ImageSlot label="Photo" aspect="aspect-square" />
          )}
          <div>
            <Link
              to="/team"
              className="inline-flex items-center gap-1 text-sm font-semibold text-white/60 transition hover:text-star"
            >
              <ArrowLeft className="h-4 w-4" /> All members
            </Link>
            <p className="rise mt-6 text-[11px] font-semibold uppercase tracking-[0.5em] text-star">
              Individual e-Portfolio
            </p>
            <h1
              style={{ animationDelay: "120ms" }}
              className="rise mt-4 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl"
            >
              {m.name}
            </h1>
            <p className="mt-3 text-lg font-semibold text-star">{m.role}</p>
            <p className="text-sm text-white/45">Student ID: {m.studentId || "—"}</p>
            <p className="mt-5 max-w-2xl leading-relaxed text-white/65">{m.summary}</p>
          </div>
        </div>
      </section>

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
        <div className="grid gap-6 md:grid-cols-2">
          {!m.contributions.length && <Todo>Add personal contributions.</Todo>}
          {m.contributions.map((c) => (
            <Card
              key={c.title}
              title={c.title}
              className="md:[&:last-child:nth-child(odd)]:col-span-2"
            >
              {c.detail}
            </Card>
          ))}
        </div>
      </Section>

      <Section title="A challenge I faced">
        <div className="grid gap-6 md:grid-cols-2">
          <Card
            title={
              <span className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" /> The problem
              </span>
            }
          >
            {m.challenge.problem}
          </Card>
          <Card
            title={
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" /> How I handled it
              </span>
            }
          >
            {m.challenge.solution}
          </Card>
        </div>
      </Section>

      <Section title="Skills gained and lessons learned" muted>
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
        <ul className="mt-8 grid gap-3 md:grid-cols-3">
          {m.learned.map((l) => (
            <li
              key={l}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
            >
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-star" /> {l}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="eUsahawan portal">
        <div className="max-w-3xl">
          <Photo
            src="/photos/eusahawan-team-dashboard.jpg"
            alt="Go-eCommerce dashboard showing yearly sales RM2,249.00, yearly expenses RM606.14 and total profit RM1,642.86"
            caption="Dashboard from one member's account. All 8 of us entered the same team figures in our own accounts, so each dashboard shows the same totals."
            aspect="aspect-[2/1]"
            fit="contain"
          />
        </div>
      </Section>

      <Section title="My reflection" muted>
        <blockquote className="whitespace-pre-line border-l-4 border-star pl-5 text-lg leading-relaxed text-muted-foreground">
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
