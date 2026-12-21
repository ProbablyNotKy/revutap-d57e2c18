# RevuTap e-Portfolio website: context for AI agents and teammates

Read this whole file before changing anything. The lecturer's full rubric is in [docs/RUBRIC.md](docs/RUBRIC.md).

## What this is

RevuTap is a student entrepreneurship venture from Kota Kinabalu, Sabah, Malaysia, run as a university course practicum (the "Business e-Portfolio" assessment). It sells custom acrylic NFC + QR stands that open a business's Google review form with one tap. Customers are local SMEs: cafes, restaurants, clinics, salons, car rentals and tourism operators.

This repository is the team's **report website**. It started as a one-page sales landing page and is being turned into the graded e-Portfolio report described in docs/RUBRIC.md.

- Live site: Vercel (auto-deploys from `main`) and https://revutap.lovable.app (Lovable's copy)
- Instagram: https://www.instagram.com/official.revutap/
- TikTok: https://www.tiktok.com/@off.revutap
- Business email: revutapkk@gmail.com
- Past-year example the lecturer accepts as a model: https://meowmochi.wixsite.com/meowmochi

## Deadlines

- Website report: Week 13 to 14 (21 Dec 2026 to 2 Jan 2027).
- Presentation: Week 14 (28 Dec 2026 to 2 Jan 2027), 5 to 10 minutes plus Q&A. The team presents this website instead of slides (or submits a YouTube video).

## Standing rules (from the project owner)

- Keep recommendations lean and practical for a bootstrapped student startup in Sabah. Flag anything that overcomplicates things or belongs in a later phase.
- Tailor any pitch, WhatsApp outreach or pricing to local Malaysian SMEs.
- Google review links must use the direct review form format, never a normal Google Maps listing link:
  `https://search.google.com/local/writereview?placeid=<PLACE_ID>`
- Give copy-paste-ready scripts, messages and checklists without unnecessary preamble.
- Hosting is free only: Vercel's Hobby plan, with Lovable's own free hosting as the backup. No paid plans.
- The individual portfolios were drafted on purpose ("make it up but realistic"), based on the real work of the project. They stay marked as drafts until each member has checked their own page. Never remove a draft marker on someone's behalf.
- Never invent numbers for sales, costs, followers or engagement. Real figures come from the team. Until then, leave the placeholder.
- This repository is shared. Do not commit personal phone numbers, IC numbers, home addresses or other private details of members or clients.

## Business facts the site already uses

- Product: A5 acrylic stand with an NTAG215 NFC tag and a QR code backup, insert designed per client (black or white version), tagline "Five stars, one tap away". Tags are programmed with the NFC Tools app using the direct review URL above.
- Pricing: Starter Pack RM40 (1 stand). Enterprise Package RM350 (10 stands). Bulk B2B at RM40 per stand.
- First B2B client: Island Rollers Legacy (Labuan), 50 stands, RM2,000.
  - 04/11/2026 quotation RT-Q-2026-001
  - 10/11/2026 purchase order IRL-PO-2026-018
  - 24/11/2026 invoice RT-INV-2026-001, 50% deposit RM1,000, payment advice IRL-PA-2026-041, receipt RT-OR-2026-001
  - 10/12/2026 delivery
  - 12/12/2026 balance RM1,000, payment advice IRL-PA-2026-047, receipt RT-OR-2026-002
- Quotation terms: RM, no SST, 30-day validity, 50% deposit and balance on delivery, delivery quoted separately.
- Prospecting: a list of 21 cafes around UMS (1Borneo, Alamesra, Kingfisher, Telipok) for walk-in visits.
- Brand: navy #1B2A6B, gold #F5B800, cream #F6EBD9 (the site theme currently uses the original blue from Lovable).
- Founder: Khairul Iznill bin Rusli. Other members' names are not in the repo yet.

## Tech stack

- TanStack Start (React 19) + Tailwind CSS v4 + shadcn/ui, created by Lovable. Package manager: bun (`bun install`, `bun run build`, `bun run test`, `bun run lint`).
- File-based routes in `src/routes/` (see `src/routes/README.md`). `src/routeTree.gen.ts` is generated: never edit it by hand.
- Do not add plugins to `vite.config.ts` that `@lovable.dev/vite-tanstack-config` already includes.

## Site structure (the 8 rubric sub-sections)

| Route | File | Covers |
| --- | --- | --- |
| `/` | `src/routes/index.tsx` | Practicum, industry, product overview, problem and solution, presentation video slot |
| `/team` | `src/routes/team/index.tsx` | Who is in the company, management of group tasks, timeline |
| `/team/<slug>` | `src/routes/team/$slug.tsx` | Individual e-portfolio for each member (data in `src/content/team.ts`) |
| `/product` | `src/routes/product.tsx` | Product, uniqueness comparison, how it works, pricing, Business Model Canvas |
| `/marketing` | `src/routes/marketing.tsx` | Digital and traditional channels, B2B sales process, teaser, soft-sell and hard-sell content, events |
| `/achievements` | `src/routes/achievements.tsx` | Vision, goals, objectives, sales, engagement rate table and calculator, customer feedback |
| `/financial` | `src/routes/financial.tsx` | Capital, costing, break-even, sales, expenses, statements, transaction record, eUsahawan screenshots |
| `/problems-and-future` | `src/routes/problems-and-future.tsx` | Section 2: problems, solutions, what to do better, future plans |
| `/appendix` | `src/routes/appendix.tsx` | Transaction documents, social screenshots and insights, postings, feedback, gallery |

Shared pieces:
- `src/components/site/SiteLayout.tsx`: header nav (`navItems`), footer, social links.
- `src/components/site/report.tsx`: `PageHero`, `Section`, `Card`, `DataTable`, and the placeholder components below.
- `src/components/site/Engagement.tsx`: engagement table and live calculator.
- `src/components/site/Bmc.tsx`: Business Model Canvas.
- `src/content/team.ts`: members and portfolio text. `src/content/social.ts`: followers, posts and total engagement per platform (rates are calculated automatically).

## Placeholders: how to find what is missing

Missing content is marked, so the gaps are easy to find:
- `<Todo>`: yellow dashed "To add" box describing what is needed.
- `<ImageSlot label="...">`: grey box where a photo or screenshot goes.
- `<TBC />`: an "RM —" amount still to fill in.
- `null` values in `src/content/social.ts` and empty `studentId` / `photo` in `src/content/team.ts`.

Find them all with: `grep -rn "Todo>\|ImageSlot\|TBC" src/routes src/components`

To add an image: put the file in `public/` (e.g. `public/photos/booth-1.jpg`) and replace the `ImageSlot` with `<img src="/photos/booth-1.jpg" alt="..." className="w-full rounded-2xl object-cover" />`. Compress photos first (under ~500 KB each).

## Open to-dos

1. Team: real names, student IDs, roles and photos for members 2 to 5 in `src/content/team.ts`. Confirm the team size (5 assumed).
2. Each member checks and edits their own portfolio, then sets `draft: false`.
3. Social numbers for Instagram and TikTok in `src/content/social.ts`, plus insight screenshots.
4. Financial figures: capital, cost per stand, expenses, other sales, income statement, cash flow, balance sheet, break-even.
5. eUsahawan portal screenshot for every member.
6. Customer feedback results and client testimonials; before and after Google review counts for at least one client.
7. Real teaser, soft-sell and hard-sell posts; event or booth photos.
8. Presentation video on YouTube, embedded on the home page.
9. Appendix PDFs (quotation, PO, invoice, receipts) are not linked yet. The originals contain a personal phone number, so only publish redacted copies.
10. Check the drafted vision, mission, objectives, BMC and problems list against what the team actually submitted.

## Workflow for teammates (several people, one repo)

- This repo syncs both ways with Lovable on `main`. A push to `main` appears in the Lovable editor, and a Lovable edit is committed here.
- **Vercel** deploys every push to `main` automatically (production), and every other branch as a preview link. Check the deployment in the Vercel dashboard after pushing.
- revutap.lovable.app only changes when someone clicks **Publish → Update** in Lovable.
- Always `git pull` before you start, and push small commits often so others do not conflict with you.
- Split work by page or file (for example, one person owns `financial.tsx`, another `src/content/team.ts`) to avoid editing the same file at the same time.
- Keep `main` working: run `bun run build` and `bun run test` before pushing. A broken build on `main` stops the Vercel deploy.
- Never force-push, rebase or amend commits that are already pushed. That rewrites Lovable's history and can lose work.
- When you finish an item from the to-do list above, update the list in this file in the same commit.

## Vercel hosting notes

- The app is server-rendered (TanStack Start + nitro), not a static SPA. Nitro detects Vercel during the build and writes `.vercel/output` (Build Output API) with one server function that handles every route. So **do not add a `vercel.json` rewrite to `/index.html`**: there is no `index.html`, and that rewrite would break the site.
- Vercel settings: Framework Preset "Other", Build Command `bun run build`, leave Output Directory and Install Command empty (bun is detected from `bun.lock`).
- Locally, `bun run build` builds for Cloudflare (Lovable's default). To test the Vercel output, run `VERCEL=1 bun run build` and check `.vercel/output/` (do not commit it).
- Vercel's free Hobby plan only deploys commits from a **private** repo when the commit author is the Vercel account owner. Commits by teammates, Lovable or AI agents are blocked unless the repo is public (or the owner redeploys them). If a deploy shows "blocked", that is why.
