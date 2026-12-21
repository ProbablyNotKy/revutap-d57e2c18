import { Campaigns } from "@/components/site/Campaigns";
import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { ImageSlot, PageHero, Photo, Section, Todo } from "@/components/site/report";

export const Route = createFileRoute("/appendix")({
  head: () => ({ meta: [{ title: "Appendix — RevuTAP" }] }),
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
            Add redacted PDFs with personal contact details removed.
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

      <Section title="Social media postings">
        <Campaigns />
      </Section>

      <Section title="Customer and local business feedback" muted>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ImageSlot label="Feedback form results" />
          <ImageSlot label="Client testimonial (Island Rollers Legacy)" />
          <ImageSlot label="Feedback from other local businesses" />
        </div>
      </Section>

      <Section title="Photo gallery">
        <div className="mb-6 flex flex-wrap gap-5 font-semibold text-primary underline">
          <a
            href="https://www.instagram.com/official.revutap/p/DhN79JQSMMW/"
            target="_blank"
            rel="noreferrer"
          >
            Customer appreciation ↗
          </a>
          <a
            href="https://www.instagram.com/official.revutap/p/DhN7ysDksS1/"
            target="_blank"
            rel="noreferrer"
          >
            Booth visitors ↗
          </a>
          <a
            href="https://www.instagram.com/official.revutap/p/DhN7fCTkhhe/"
            target="_blank"
            rel="noreferrer"
          >
            Merchandise purchases ↗
          </a>
        </div>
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
            <ImageSlot key={n} label={`Photo ${n}: booth, deliveries, installs or team`} />
          ))}
        </div>
      </Section>
    </>
  );
}
