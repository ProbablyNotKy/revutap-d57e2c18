# RevuTap e-Portfolio website: context for AI agents and teammates

Read this whole file before changing anything. The lecturer's full rubric is in [docs/RUBRIC.md](docs/RUBRIC.md).

## What this is

RevuTap is a student entrepreneurship venture from Kota Kinabalu, Sabah, Malaysia, run as a university course practicum (the "Business e-Portfolio" assessment). It sells custom acrylic NFC + QR stands that open a business's Google review form with one tap. Customers are local SMEs: cafes, restaurants, clinics, salons, car rentals and tourism operators.

This repository is the team's **report website**. It started as a one-page sales landing page and is being turned into the graded e-Portfolio report described in docs/RUBRIC.md.

- Live site: https://revutap.vercel.app (Vercel, auto-deploys from `main`)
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
- Hosting is Vercel's free Hobby plan only. No paid plans. The team no longer uses Lovable: edit the code in this repo (with Claude Code, Codex or by hand) and push.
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
- Course expo: stands are B2B, so the team sold separate consumer products at the expo. Sales RM249.00 (stickers 27 bundles/81 pcs at RM1, mini ornaments 14 at RM3, standard ornaments 17 at RM4, normal squishies 4 at RM8, special squishies 8 at RM10). Costs RM123.48 (stickers 292 pcs RM18.33, ornaments 53 pcs RM47.34, squishies 15 pcs RM55.31, packaging RM2.50). Profit RM125.52. Karnival Keusahawanan APK held 8 Dec 2026 at Booth D20 L, Foyer PPIB, UMS. Data lives in `src/content/expo.ts`. Photos of stock and posters are in `public/photos/`; photos of the booth on the day are still to add. The Instagram caption advertised ornaments at RM5. The price list poster shows ornaments at RM6. The ornaments were smaller than expected, so on the day the team cut the price to RM3 (mini) and RM4 (standard). The poster was kept as it is, and the price cut is told as a problem-solving story on the Achievements and Problems & Future pages.
- Cost per stand: acrylic RM7.20, NFC sticker RM0.39 (50 pcs bulk for RM19.71), printed insert RM1.00, so RM8.59 total (no packaging). Island Rollers order cost RM429.71 (360 + 19.71 + 50), gross profit RM1,570.29. Marketing cost RM0 (free: calls and personal connections). Software and website RM0 (free, built in-house). No delivery cost is shown (owner's decision). Fixed costs RM52.95 (5 demo stands x RM8.59 = RM42.95, test prints RM10.00; planning figures the owner asked for), so break-even is 2 stands (52.95 / 31.41 = 1.69). Total expenses RM606.14, net profit RM1,642.86. Data in `src/content/costing.ts`; the Financial page calculates margins and statements from it.
- Quotation terms: RM, no SST, 30-day validity, 50% deposit and balance on delivery, delivery quoted separately.
- Prospecting: a list of 21 cafes around UMS (1Borneo, Alamesra, Kingfisher, Telipok) for walk-in visits.
- Brand: navy #1B2A6B, gold #F5B800, cream #F6EBD9 (the site theme in `src/styles.css` uses these since 28 Dec 2026: navy primary, gold `star`, cream background).
- Team: 8 members. Founder: Khairul Iznill bin Rusli. Another teammate owns the Team and member portfolio pages (`src/routes/team/`, `src/content/team.ts`); other agents should not edit them unless that teammate asks. Layout note (22 Dec 2026, at the owner's request): the Team page now opens with `TeamHero.tsx` (the member ring); the data still comes only from `src/content/team.ts`, so editing members there updates the ring and the grid together.
- Start-up capital: RM320 (8 members x RM40), used as opening cash. Closing cash RM1,962.86; balance sheet: cash RM1,962.86 = capital RM320 + retained profit RM1,642.86, no liabilities. Totals are calculated in `src/content/results.ts`.

## Tech stack

- TanStack Start (React 19) + Tailwind CSS v4 + shadcn/ui. The project was first generated by Lovable, which is no longer used; its Vite config package `@lovable.dev/vite-tanstack-config` is still the build setup, so keep it. Package manager: bun (`bun install`, `bun run build`, `bun run test`, `bun run lint`).
- File-based routes in `src/routes/` (see `src/routes/README.md`). `src/routeTree.gen.ts` is generated: never edit it by hand.
- Do not add plugins to `vite.config.ts` that `@lovable.dev/vite-tanstack-config` already includes.

## Site structure (the 8 rubric sub-sections)

| Route | File | Covers |
| --- | --- | --- |
| `/` | `src/routes/index.tsx` | Cinematic teaser video, practicum, industry, product overview, problem and solution |
| `/team` | `src/routes/team/index.tsx` | Dark full-screen opener with a revolving 3D ring of member cards (`TeamHero.tsx`; drag, swipe, arrows, tap the front card to open a portfolio), then the member grid slides up over it (`TeamSheet`). Who is in the company, management of group tasks, timeline |
| `/team/<slug>` | `src/routes/team/$slug.tsx` | Individual e-portfolio for each member (data in `src/content/team.ts`) |
| `/product` | `src/routes/product.tsx` | Dark full-screen hero with the interactive 3D stand (`ProductHero.tsx` + `Stand3D.tsx`, three.js, lazy-loaded), product, uniqueness comparison, how it works, pricing, Business Model Canvas |
| `/marketing` | `src/routes/marketing.tsx` | Dark full-screen opener that autoplays the line-art animated ad (`MarketingHero.tsx`, video in `public/video/revutap-line-ad.mp4`, source animation `docs/ad/line-ad.html`), digital and traditional channels, B2B sales process and WhatsApp outreach, teaser, soft-sell and hard-sell content, events |
| `/achievements` | `src/routes/achievements.tsx` | Dark count-up hero (`DarkHero.tsx`), vision, goals, objectives, sales, engagement rate table, customer feedback |
| `/financial` | `src/routes/financial.tsx` | Dark count-up hero (`DarkHero.tsx`, figures from `src/content/results.ts`), capital, costing, break-even, sales, expenses, statements, transaction record, eUsahawan screenshots |
| `/problems-and-future` | `src/routes/problems-and-future.tsx` | Section 2: problems, solutions, what to do better, future plans |
| `/appendix` | `src/routes/appendix.tsx` | Transaction documents, social screenshots and insights, postings, feedback, gallery |

Shared pieces:
- `src/components/site/SiteLayout.tsx`: header nav (`navItems`), footer, social links. Every page opens on a dark hero marked `data-dark-hero`; the header floats over it (`useOverlayHeader`) and has a gold scroll-progress line. `useSiteMotion` fades up every `[data-reveal]` element on scroll and moves the gold hover spotlight on `.spotlight` cards. Dark footer with a marquee.
- `src/components/site/report.tsx`: `PageHero` (dark cinematic opener), `Section` (reveals on scroll), `Card` (gold spotlight), `DataTable`, and the placeholder components below.
- `src/components/site/Engagement.tsx`: engagement table (the live calculator was removed from Achievements at the owner's request).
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

1. Team: all eight names, student IDs and photos added. Portfolios were extended on 28 Dec 2026 at the owner's request (five contributions, a challenge, lessons learned and a two-part reflection each; the work-evidence photo slots were removed). Each member must confirm their draft.
2. Each member checks and edits their own portfolio, then sets `draft: false`. (The owner asked to hide the draft banner on the portfolio pages, so the `draft` flag in `src/content/team.ts` is now the only record of who has not checked their page yet.)
3. Public rates on 22 Dec 2026: Instagram ≥2.27% (54 visible interactions, 198 followers, 12 posts), TikTok 20.35% (356, 159, 11). Keep separate from dashboard screenshots ending 20 Dec. Instagram hidden likes, shares and saves still needed for an exact rate.
4. Financial page: done. Fixed costs (RM52.95) and break-even (2 stands) added 21 Dec 2026; the break-even is shown as a fixed result (the interactive calculator was removed at the owner's request).
5. eUsahawan: one real dashboard screenshot is on Financial (each member has an individual account with the same team figures). The per-member slots were removed at the owner's request; add a member's own screenshot only if they take one. Never duplicate one screenshot as another member's.
6. Customer feedback: the owner removed the feedback-form and testimonial placeholders on Achievements (no form was run; do not invent quotes). The three Instagram thank-you posts from the expo are already on Achievements and Appendix.
7. Campaign and booth posts linked. Instagram posts (images, captions, likes) are in `src/content/instagram.ts` and `public/photos/instagram/`; the pricing poster's phone number is blurred. Two WhatsApp outreach screenshots (names blurred, no dates shown) are on Marketing and Appendix.
8. Presentation video: the owner removed the home page slot (the cinematic teaser plays at the top of the home page instead).
9. Appendix PDFs (quotation, PO, invoice, receipts) are not linked yet. The originals contain a personal phone number, so only publish redacted copies.
10. Check the drafted vision, mission, objectives and problems list against what the team actually submitted. (BMC updated from the submitted canvas.)

## Getting started (new teammate)

1. Ask the repo owner (GitHub: ProbablyNotKy) to add you as a collaborator, then accept the email invite.
2. Install [bun](https://bun.sh) and Git, then:
   ```sh
   git clone https://github.com/ProbablyNotKy/revutap-d57e2c18.git
   cd revutap-d57e2c18
   bun install
   bun run dev        # local preview at the URL it prints
   ```
3. Open the folder with your AI agent:
   - **Claude Code**: run `claude` in the folder. It reads this CLAUDE.md automatically.
   - **Codex**: run `codex` in the folder. It reads AGENTS.md, which points here.
   - Tell the agent which page or to-do you own, for example "fill in the Financial page with these numbers".
4. Before pushing: `bun run build` and `bun run test` must pass. Then commit and `git push`. Ask your agent to do this, or run it yourself.

## Workflow for teammates (several people, one repo)

- Vercel deploys every push to `main` to https://revutap.vercel.app within a couple of minutes, and every other branch as a preview link. Check the deployment in the Vercel dashboard (or ask the owner) after pushing.
- Always `git pull` before you start, and push small commits often so others do not conflict with you.
- Split work by page or file (for example, one person owns `financial.tsx`, another `src/content/team.ts`) to avoid editing the same file at the same time.
- Keep `main` working: a broken build on `main` stops the deploy.
- Never force-push, rebase or amend commits that are already pushed to `main`. Others are building on them.
- If a push is rejected, run `git pull --no-rebase`, fix any conflict, build again and push.
- When you finish an item from the to-do list above, update the list in this file in the same commit.

## Vercel hosting notes

- The app is server-rendered (TanStack Start + nitro), not a static SPA. Nitro detects Vercel during the build and writes `.vercel/output` (Build Output API) with one server function that handles every route. So **do not add a `vercel.json` rewrite to `/index.html`**: there is no `index.html`, and that rewrite would break the site.
- Vercel settings: Framework Preset "Other", Build Command `bun run build`, leave Output Directory and Install Command empty (bun is detected from `bun.lock`).
- Locally, `bun run build` builds for Cloudflare (the config's default target), which is fine for checking the build passes. To test the Vercel output, run `VERCEL=1 bun run build` and check `.vercel/output/` (do not commit it).
- Vercel's free Hobby plan only deploys commits from a **private** repo when the commit author is the Vercel account owner. Commits by teammates or AI agents are blocked unless the repo is public (or the owner redeploys them). If teammates' pushes show "Blocked", the owner should make the repo public. If a deploy shows "blocked", that is why.
