import { useState } from "react";
import { engagementRate, platforms, platformRate, rateLabel } from "@/content/social";
import { Chart } from "./Insights";

const pct = (n: number | null) => (n === null ? "Pending" : n.toFixed(2) + "%");

export function EngagementTable() {
  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-left text-sm tabular-nums">
          <caption className="sr-only">Cumulative public interactions on 22 December 2026</caption>
          <thead className="bg-accent">
            <tr>
              {[
                "Platform",
                "Followers",
                "Posts",
                "Likes",
                "Comments",
                "Shares",
                "Saves",
                "Interactions",
                "Rate per post",
              ].map((h) => (
                <th key={h} scope="col" className="whitespace-nowrap px-4 py-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {platforms.map((p) => (
              <tr key={p.name} className="border-t border-border">
                <th scope="row" className="px-4 py-4">
                  <a
                    className="text-primary hover:underline"
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {p.handle}
                  </a>
                </th>
                {[
                  p.followers,
                  p.posts,
                  (p.minimum ? "≥ " : "") + p.likes,
                  p.comments,
                  p.shares ?? "Hidden",
                  p.saves ?? "Hidden",
                  (p.minimum ? "≥ " : "") + p.totalEngagement,
                  rateLabel(p),
                ].map((value, i) => (
                  <td
                    className="whitespace-nowrap px-4 py-3 last:font-bold last:text-primary"
                    key={i}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="my-6 grid gap-5 md:grid-cols-2">
        <Chart
          title="Average engagement per post"
          rows={platforms.map((p) => [
            p.name,
            platformRate(p) ?? 0,
            rateLabel(p),
            p.minimum ? "bg-pink-600" : "bg-teal-600",
          ])}
          note="Instagram’s bar shows the minimum we could verify. Its actual rate may be higher."
        />
        <Chart
          title="Public interactions"
          rows={platforms.map((p) => [
            p.name,
            p.totalEngagement,
            (p.minimum ? "≥ " : "") + p.totalEngagement,
            p.minimum ? "bg-pink-600" : "bg-teal-600",
          ])}
          note="Hidden counts are excluded. Views and profile visits do not count as interactions."
        />
      </div>
      <h3 className="mb-3 text-lg font-bold">How we calculated the rates</h3>
      <div className="grid gap-5 md:grid-cols-2">
        {platforms.map((p) => (
          <div key={p.name} className="rounded-2xl border border-border bg-card p-5">
            <h4 className="font-bold">
              {p.name} · {p.minimum ? "Minimum verified" : "All public posts"}
            </h4>
            <p className="my-2 text-sm leading-relaxed">
              {p.likes} likes + {p.comments} comments
              {p.shares !== null && p.saves !== null && (
                <>
                  {" "}
                  + {p.shares} shares + {p.saves} saves
                </>
              )}{" "}
              = {p.minimum ? "at least " : ""}
              {p.totalEngagement} interactions
            </p>
            <p className="tabular-nums">
              {p.totalEngagement} ÷ {p.followers} ÷ {p.posts} × 100 ≈{" "}
              <strong>{platformRate(p)?.toFixed(2)}%</strong>
              {p.minimum ? " minimum" : ""}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-sm font-medium">
      {label}
      <input
        type="number"
        min={0}
        inputMode="numeric"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-w-0 rounded-xl border border-input bg-background px-3 py-2 text-base focus:border-primary focus:outline-none"
      />
    </label>
  );
}

/** Interactive version of the course formula, for the presentation. */
export function EngagementCalculator() {
  const [engagement, setEngagement] = useState("");
  const [followers, setFollowers] = useState("");
  const [posts, setPosts] = useState("");
  const rate = [engagement, followers, posts].some(
    (v) => v === "" || Number(v) < 0 || !Number.isSafeInteger(Number(v)),
  )
    ? null
    : engagementRate(Number(engagement) || 0, Number(followers) || 0, Number(posts) || 0);

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <h3 className="text-lg font-bold">Try the formula</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <NumberField label="Total engagement" value={engagement} onChange={setEngagement} />
        <NumberField label="Total followers" value={followers} onChange={setFollowers} />
        <NumberField label="No. of posts" value={posts} onChange={setPosts} />
      </div>
      <p className="mt-5 text-muted-foreground">
        {engagement || "—"} ÷ {followers || "—"} ÷ {posts || "—"} × 100 ={" "}
        <span className="text-2xl font-extrabold text-primary">{pct(rate)}</span>
      </p>
    </div>
  );
}
