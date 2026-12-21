import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { DataTable, ImageSlot, PageHero, Photo, Section, Todo } from "@/components/site/report";
import { formatPostDate, instagramPosts } from "@/content/instagram";

export const Route = createFileRoute("/appendix")({
  head: () => ({ meta: [{ title: "Appendix — RevuTap" }] }),
  component: AppendixPage,
});

const documents = [
  { name: "Quotation", ref: "RT-Q-2026-001", date: "04/11/2026" },
  { name: "Purchase order from Island Rollers Legacy", ref: "IRL-PO-2026-018", date: "10/11/2026" },
  { name: "Invoice", ref: "RT-INV-2026-001", date: "24/11/2026" },
  { name: "Payment advice (deposit)", ref: "IRL-PA-2026-041", date: "24/11/2026" },
  { name: "Official receipt (deposit)", ref: "RT-OR-2026-001", date: "24/11/2026" },
  { name: "Payment advice (balance)", ref: "IRL-PA-2026-047", date: "12/12/2026" },
  { name: "Official receipt (balance)", ref: "RT-OR-2026-002", date: "12/12/2026" },
];

const igLog = [
  {
    date: "2026-11-15",
    title: "Meet RevuTap!",
    type: "Soft-sell",
    format: "Post",
    url: "https://www.instagram.com/p/DfwxRfqy9Mb/",
    likes: null,
    comments: null,
  },
  {
    date: "2026-11-15",
    title: "Meet our team",
    type: "Team introduction",
    format: "Post",
    url: "https://www.instagram.com/p/DfwwDCSyCLU/",
    likes: null,
    comments: null,
  },
  ...[...instagramPosts]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((p) => ({
      date: p.date,
      title: p.title,
      type: p.type,
      format: p.format,
      url: p.url,
      likes: p.likes as number | null,
      comments: p.comments as number | null,
    })),
  {
    date: "2026-12-06",
    title: "Little finds, big happiness (expo price list)",
    type: "Hard-sell",
    format: "Post",
    url: "https://www.instagram.com/p/DgopO0Jv60E/",
    likes: 3,
    comments: 0,
  },
].sort((a, b) => a.date.localeCompare(b.date));

function AppendixPage() {
  return (
    <>
      <PageHero
        eyebrow="Appendix"
        title="Supporting documents"
        intro="Transaction records, social media posts and photos from the project."
      />

      <Section title="Transaction documents">
        <ul className="grid gap-4 md:grid-cols-2">
          {documents.map((d) => (
            <li
              key={d.ref}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold">{d.name}</p>
                <p className="text-sm text-muted-foreground">
                  {d.ref} · {d.date}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Todo>
            Link each document to its PDF. The PDFs are ready, but they show a personal phone
            number, so decide whether to publish them or a redacted copy.
          </Todo>
        </div>
      </Section>

      <Section title="Social media platforms and insights" muted>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ImageSlot label="Instagram profile and insights" />
          <ImageSlot label="TikTok profile and analytics" />
          <ImageSlot label="WhatsApp outreach and group chats" />
        </div>
      </Section>

      <Section
        title="Social media postings"
        intro="Every Instagram post on @official.revutap up to 21 Dec 2026, oldest first. Likes and comments are the public counts on that day."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Photo
            src="/photos/meet-revutap-poster.jpg"
            alt="Meet RevuTap poster"
            caption="Soft-sell: Meet RevuTap! (15 Nov 2026)"
            aspect="aspect-[4/5]"
            fit="contain"
          />
          {[...instagramPosts]
            .filter((p) => p.type !== "Customer feedback")
            .sort((a, b) => a.date.localeCompare(b.date))
            .map((p) => (
              <Photo
                key={p.id}
                src={p.image}
                alt={p.alt}
                caption={`${p.type}: ${p.title} (${formatPostDate(p.date)})`}
                aspect="aspect-[4/5]"
                fit="contain"
              />
            ))}
          <Photo
            src="/photos/expo-price-list.jpg"
            alt="Expo price list poster"
            caption="Hard-sell: expo price list (6 Dec 2026; ornaments later reduced to RM3/RM4)"
            aspect="aspect-[4/5]"
            fit="contain"
          />
        </div>
        <div className="mt-8">
          <DataTable
            head={["Date", "Post", "Type", "Format", "Likes", "Comments"]}
            rows={igLog.map((r) => [
              formatPostDate(r.date),
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                {r.title}
              </a>,
              r.type,
              r.format,
              r.likes ?? "Hidden",
              r.comments ?? "—",
            ])}
          />
          <p className="mt-2 text-sm text-muted-foreground">
            Likes on the two 15 Nov posts are hidden on the public profile, so they need Instagram
            Insights.
          </p>
        </div>
      </Section>

      <Section title="Customer and local business feedback" muted>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {instagramPosts
            .filter((p) => p.type === "Customer feedback")
            .map((p) => (
              <Photo
                key={p.id}
                src={p.image}
                alt={p.alt}
                caption={`Instagram, ${formatPostDate(p.date)}: "${p.caption}"`}
                aspect="aspect-[4/5]"
                fit="contain"
              />
            ))}
          <ImageSlot label="Feedback form results" />
          <ImageSlot label="Client testimonial (Island Rollers Legacy)" />
          <ImageSlot label="Feedback from other local businesses" />
        </div>
      </Section>

      <Section title="Photo gallery">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Photo
            src="/photos/expo-stock-stickers.jpg"
            alt="Stickers prepared for the expo"
            caption="Expo stock: stickers"
          />
          <Photo
            src="/photos/expo-stock-ornaments.jpg"
            alt="Ornaments prepared for the expo"
            caption="Expo stock: ornaments"
          />
          <Photo
            src="/photos/expo-stock-squishies.jpg"
            alt="Squishies prepared for the expo"
            caption="Expo stock: squishies"
          />
          {[4, 5, 6].map((n) => (
            <ImageSlot key={n} label={`Photo ${n}: booth, team, events`} />
          ))}
        </div>
      </Section>
    </>
  );
}
