import type { ReactNode } from "react";
import { ImageIcon, PencilLine } from "lucide-react";

/**
 * Dark cinematic page opener used at the top of report pages, matching the full-screen
 * heroes on Home, Product and Marketing. The header floats over it (data-dark-hero).
 */
export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
}) {
  return (
    <section
      data-dark-hero
      className="relative -mt-[65px] flex min-h-[72svh] flex-col justify-end overflow-hidden bg-[#05070d] text-white"
    >
      <div className="pointer-events-none absolute -left-[10%] top-[10%] h-[60vmin] w-[90vmin] rounded-full bg-[#1B2A6B] opacity-70 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-[20%] right-[5%] h-[40vmin] w-[60vmin] rounded-full bg-star/15 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.7)_100%)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="film-grain" />
      </div>
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-[calc(65px+12vh)] md:pb-24">
        <p className="rise text-[11px] font-semibold uppercase tracking-[0.5em] text-star">
          {eyebrow}
        </p>
        <h1
          style={{ animationDelay: "120ms" }}
          className="rise mt-5 max-w-4xl text-balance break-words text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl"
        >
          {title}
        </h1>
        <div className="draw-x mt-8 h-px w-40 bg-gradient-to-r from-star to-transparent" />
        {intro && (
          <div
            style={{ animationDelay: "260ms" }}
            className="rise mt-6 max-w-2xl text-lg leading-relaxed text-white/60"
          >
            {intro}
          </div>
        )}
      </div>
    </section>
  );
}

/** A titled block of content within a report page. Fades up as it scrolls into view. */
export function Section({
  id,
  title,
  intro,
  children,
  muted,
}: {
  id?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  muted?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 md:py-20 ${muted ? "bg-muted" : ""}`}>
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal>
          <span className="mb-4 block h-[3px] w-10 rounded-full bg-star" />
          <h2 className="text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
            {title}
          </h2>
          {intro && (
            <div className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{intro}</div>
          )}
        </div>
        <div data-reveal className="mt-10">
          {children}
        </div>
      </div>
    </section>
  );
}

export function Card({
  title,
  children,
  className = "",
}: {
  title?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`spotlight rounded-2xl border border-border bg-card p-6 ${className}`}>
      {title && <h3 className="text-lg font-bold">{title}</h3>}
      <div
        className={
          title
            ? "mt-3 leading-relaxed text-muted-foreground"
            : "leading-relaxed text-muted-foreground"
        }
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Marks content the team still has to supply. Search the code for "<Todo" to
 * find every gap before the presentation.
 */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border-2 border-dashed border-star/70 bg-star/10 p-4 text-sm text-foreground">
      <PencilLine className="mt-0.5 h-4 w-4 shrink-0 text-star" />
      <div>
        <span className="font-semibold">To add: </span>
        {children}
      </div>
    </div>
  );
}

/** Stand-in for a photo or screenshot the team still has to upload. */
export function ImageSlot({ label, aspect = "aspect-[4/3]" }: { label: string; aspect?: string }) {
  return (
    <div
      className={`flex ${aspect} w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-muted p-4 text-center text-sm text-muted-foreground`}
    >
      <ImageIcon className="h-8 w-8" />
      <span>{label}</span>
    </div>
  );
}

/** Simple table for financial and record data. */
export function DataTable({
  head,
  rows,
  foot,
}: {
  head: string[];
  rows: ReactNode[][];
  foot?: ReactNode[];
}) {
  return (
    <div className="min-w-0 max-w-full overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead className="bg-accent text-accent-foreground">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border">
              {r.map((c, j) => (
                <td key={j} className="px-4 py-3">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {foot && (
          <tfoot>
            <tr className="border-t-2 border-border font-bold">
              {foot.map((c, j) => (
                <td key={j} className="px-4 py-3">
                  {c}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}

/** Marker for a number the team still has to fill in. */
export const TBC = () => (
  <span className="rounded bg-star/15 px-1.5 py-0.5 font-semibold text-foreground">RM —</span>
);

/** A real photo or poster. Click opens the full-size image in a new tab. */
export function Photo({
  src,
  alt,
  caption,
  aspect = "aspect-[4/3]",
  fit = "cover",
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  aspect?: string;
  fit?: "cover" | "contain";
}) {
  return (
    <figure>
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        className={`group block ${aspect} w-full overflow-hidden rounded-2xl border border-border bg-muted`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${fit === "cover" ? "object-cover" : "object-contain"}`}
        />
      </a>
      {caption && <figcaption className="mt-2 text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}
