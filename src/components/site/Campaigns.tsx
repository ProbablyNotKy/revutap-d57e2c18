import { Photo } from "@/components/site/report";
import { campaigns } from "@/content/social";

/** TikTok campaign cards and the two posters. Pass cards/posters={false} to show only one part. */
export function Campaigns({
  cards = true,
  posters = true,
}: {
  cards?: boolean;
  posters?: boolean;
}) {
  return (
    <>
      {cards && (
        <div className="grid gap-5 md:grid-cols-3">
          {campaigns.map((post) => (
            <a
              key={post.path}
              href={"https://www.tiktok.com/@off.revutap/" + post.path}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col rounded-2xl border border-border bg-card p-6 transition hover:border-primary hover:shadow-elegant"
            >
              <h3 className="text-lg font-bold">{post.title}</h3>
              <p className="mt-2 mb-6 grow text-muted-foreground">{post.text}</p>
              <span className="text-sm font-semibold text-primary">
                {post.views.toLocaleString("en-MY")} views · Open TikTok ↗
              </span>
            </a>
          ))}
        </div>
      )}
      {posters && (
        <div className={`grid gap-6 sm:grid-cols-2 ${cards ? "mx-auto mt-8 max-w-3xl" : ""}`}>
          <Photo
            src="/photos/meet-revutap-poster.jpg"
            alt="Meet RevuTAP poster explaining the NFC review stand"
            caption="Soft-sell · How a tap opens the Google review form."
            aspect="aspect-[1/1.414]"
            fit="contain"
          />
          <Photo
            src="/photos/expo-price-list.jpg"
            alt="Original price list for Booth D20 L"
            caption="Hard-sell · The poster listed ornaments at RM6. We sold mini ornaments for RM3 and standard ones for RM4."
            aspect="aspect-[1/1.414]"
            fit="contain"
          />
        </div>
      )}
    </>
  );
}
