import { useState } from "react";
import { Instagram } from "lucide-react";
import { engagementRate, platformRate, platforms } from "@/content/social";
import { TikTokIcon } from "@/components/site/SiteLayout";

const fmt = (n: number | null) => (n == null ? "—" : n.toLocaleString("en-MY"));
const pct = (n: number | null) => (n == null ? "—" : `${n.toFixed(2)}%`);

export function EngagementTable() {
  const rates = platforms.map(platformRate);
  const known = rates.filter((r): r is number => r != null);
  const average: number | null =
    known.length === platforms.length ? known.reduce((a, b) => a + b, 0) / known.length : null;

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-accent text-accent-foreground">
          <tr>
            {["Platform", "Total engagement", "Followers", "Posts", "Engagement rate"].map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {platforms.map((p, i) => (
            <tr key={p.name} className="border-t border-border">
              <td className="px-4 py-3">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-semibold hover:text-primary"
                >
                  {p.name === "Instagram" ? (
                    <Instagram className="h-4 w-4" />
                  ) : (
                    <TikTokIcon className="h-4 w-4" />
                  )}
                  {p.handle}
                </a>
              </td>
              <td className="px-4 py-3">{fmt(p.totalEngagement)}</td>
              <td className="px-4 py-3">{fmt(p.followers)}</td>
              <td className="px-4 py-3">{fmt(p.posts)}</td>
              <td className="px-4 py-3 font-bold text-primary">{pct(rates[i] ?? null)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-border font-bold">
            <td className="px-4 py-3" colSpan={4}>
              Average engagement rate
            </td>
            <td className="px-4 py-3 text-primary">{pct(average)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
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
