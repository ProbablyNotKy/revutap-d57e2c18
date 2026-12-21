import type { ReactNode } from "react";
import { ImageIcon, PencilLine } from "lucide-react";

/** Page banner used at the top of every report page. */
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
    <section className="bg-muted">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
        <h1 className="mt-3 break-words text-3xl sm:text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h1>
        {intro && (
          <div className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {intro}
          </div>
        )}
      </div>
    </section>
  );
}

/** A titled block of content within a report page. */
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
    <section id={id} className={`scroll-mt-20 py-14 ${muted ? "bg-muted" : ""}`}>
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        {intro && (
          <div className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{intro}</div>
        )}
        <div className="mt-8">{children}</div>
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
    <div className={`rounded-2xl border border-border bg-card p-6 ${className}`}>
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
