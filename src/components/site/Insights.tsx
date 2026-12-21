import { useState } from "react";
import { Photo, Section } from "./report";
import { followerTotal } from "@/content/social";

const ig = "21 Nov – 20 Dec 2026 · 30 days";
const tt = "23 Nov – 20 Dec 2026 · 28 days";
const pink = "bg-pink-600";
const teal = "bg-teal-600";
type Bar = [string, number, string?, string?];
export function Chart({ title, rows, note }: { title: string; rows: Bar[]; note: string }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <figure className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <figcaption className="mb-5 text-lg font-bold">{title}</figcaption>
      <ul className="space-y-3">
        {rows.map(([label, n, display, color]) => (
          <li key={label}>
            <div className="mb-1.5 flex flex-wrap justify-between gap-x-3 text-sm">
              <span>{label}</span>
              <strong className="tabular-nums">{display ?? n.toLocaleString("en-MY")}</strong>
            </div>
            <div aria-hidden="true" className="h-2.5 rounded-full bg-muted">
              <div
                className={"h-full rounded-full " + (color ?? "bg-primary")}
                style={{ width: (n / max) * 100 + "%" }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{note}</p>
    </figure>
  );
}

const interactions: Bar[] = [
  ["Likes", 213],
  ["Shares", 57],
  ["Comments", 21],
];
const top: Bar[] = [
  ["Unexpected moment teaser", 2143],
  ["Carnival invitation", 919],
  ["Look Left", 763],
  ["NFC comedy clip", 527],
  ["Meet the team", 487],
  ["Meet RevuTAP", 477],
];
const metrics: Record<string, Bar[]> = {
  Views: [
    ["Instagram", 1741, "1,741", pink],
    ["TikTok", 7300, "≈7,300", teal],
  ],
  Viewers: [
    ["Instagram", 635, "635", pink],
    ["TikTok", 3800, "≈3,800", teal],
  ],
  "Net followers": [
    ["Instagram", 45, "+45", pink],
    ["TikTok", 65, "+65", teal],
  ],
};
export function Insights() {
  const [metric, select] = useState("Views");
  const rows = metrics[metric];
  const sum = rows.reduce((total, row) => total + row[1], 0);
  return (
    <Section
      id="insights"
      title="Social media performance"
      intro="Both dashboards end on 20 December. Instagram covers two extra days. TikTok rounds its view and viewer counts, and the same person may appear on both platforms."
    >
      <div className="grid items-center gap-6 lg:grid-cols-2">
        <div>
          <p className="text-4xl font-extrabold text-primary">{followerTotal} followers</p>
          <p className="mt-2">198 on Instagram and 159 on TikTok</p>
          <p className="mt-5 text-sm">
            <span className="font-bold text-pink-700">Instagram</span> · {ig}
          </p>
          <p className="mt-1 text-sm">
            <span className="font-bold text-teal-700">TikTok</span> · {tt}
          </p>
          <div
            className="mt-5 flex flex-wrap gap-2"
            role="group"
            aria-label="Compare platform metrics"
          >
            {Object.keys(metrics).map((k) => (
              <button
                type="button"
                key={k}
                aria-pressed={metric === k}
                onClick={() => select(k)}
                className="rounded-full border border-border px-4 py-2 text-sm font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {k}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite">
          <Chart
            title={metric + " across both platforms"}
            rows={rows}
            note={
              "Combined count " +
              (metric === "Net followers" ? "+" : "≈") +
              sum.toLocaleString("en-MY") +
              ". " +
              (metric === "Viewers"
                ? "This sum may include repeat viewers across platforms."
                : "The totals cover the periods shown.")
            }
          />
        </div>
      </div>
      <h3 className="mt-10 text-2xl font-bold">Instagram</h3>
      <p className="mt-2 mb-5 text-muted-foreground">
        We gained 58 followers and lost 13. Our follower count grew by 29.4%. Views rose 38.9% and
        viewers rose 317.8% in the dashboard comparison.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        <Chart
          title="Views by format"
          rows={[
            ["Reels", 960, "960 · 55.1%", pink],
            ["Posts", 643, "643 · 36.9%", pink],
            ["Stories", 138, "138 · 7.9%", pink],
          ]}
          note="Reels drew more views than posts and stories combined. Features and live videos recorded no views."
        />
        <Chart
          title="Who watched"
          rows={[
            ["Non-followers", 1030, "1,030 · 59.2%", pink],
            ["Followers", 711, "711 · 40.8%", pink],
          ]}
          note="Non-follower views rose 125.9% while follower views fell 10.8%. The audience was 66.2% women and 33.8% men. Ages 18–24 accounted for 75.3% and ages 13–17 for 1.3%."
        />
      </div>
      <h3 className="mt-10 text-2xl font-bold">TikTok</h3>
      <p className="mt-2 mb-5 text-muted-foreground">
        Post views rose 620%. TikTok reported about 3,700 new viewers and 436 profile views, up
        251.6% for profile views.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        <Chart
          title="Recorded interactions"
          rows={interactions.map(([label, n]): Bar => [label, n, undefined, teal])}
          note={
            interactions.reduce((a, r) => a + r[1], 0) +
            " interactions before saves. The dashboard did not show saves, so the total is incomplete."
          }
        />
        <Chart
          title="Top posts by views"
          rows={top.map(([label, n]): Bar => [label, n, undefined, teal])}
          note="Views during the 28-day period include posts published earlier. The team introduction went up on 18 November."
        />
      </div>
      <a
        href="/appendix#insights"
        className="mt-6 inline-block font-semibold text-primary underline"
      >
        View the original dashboard screenshots →
      </a>
    </Section>
  );
}
const galleries = [
  {
    title: "Instagram",
    dates: ig,
    items: [
      ["ig-summary", "Views and follower growth"],
      ["ig-formats", "Viewers and content formats"],
      ["ig-views", "Follower and non-follower views"],
      ["ig-audience", "Audience age and gender"],
      ["ig-growth", "Follows and unfollows"],
    ],
  },
  {
    title: "TikTok",
    dates: tt,
    items: [
      ["tt-overview", "Post views, profile visits and interactions"],
      ["tt-followers", "Total and net followers"],
      ["tt-viewers", "Total and new viewers"],
      ["tt-posts", "Top posts by views"],
    ],
  },
];
export function Evidence() {
  return (
    <Section
      id="insights"
      title="Social media insights"
      muted
      intro="Select a screenshot to open the original at full size."
    >
      {galleries.map((g) => (
        <div key={g.title} className="mb-8">
          <h3 className="text-xl font-bold">{g.title}</h3>
          <p className="mb-4 text-sm text-muted-foreground">{g.dates}</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {g.items.map(([file, caption]) => (
              <Photo
                key={file}
                src={"/insights/" + file + ".jpg"}
                caption={caption}
                alt={g.title + " · " + caption + " · " + g.dates}
                aspect="aspect-[591/1280]"
                fit="contain"
              />
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
