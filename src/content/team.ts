/**
 * Team members and their individual e-portfolios.
 *
 * DRAFT: names other than the founder are placeholders, and each portfolio is a
 * draft written from the project's real work. Every member should check and
 * correct their own entry before submission.
 */
export type Member = {
  slug: string;
  name: string;
  studentId: string;
  role: string;
  /** Photo path under /public, e.g. "/team/khairul.jpg". Empty shows a placeholder. */
  photo: string;
  summary: string;
  responsibilities: string[];
  contributions: { title: string; detail: string }[];
  skills: string[];
  reflection: string;
  draft: boolean;
};

export const team: Member[] = [
  {
    slug: "khairul-iznill",
    name: "Khairul Iznill bin Rusli",
    studentId: "",
    role: "Founder & CEO · Sales Lead",
    photo: "",
    summary:
      "Started RevuTap, set the direction for the team and handled B2B sales from first contact to final payment.",
    responsibilities: [
      "Lead weekly team meetings and assign tasks",
      "Pitch RevuTap to business owners and close deals",
      "Prepare quotations and follow up on purchase orders and payments",
      "Program and test the NFC tags before delivery",
    ],
    contributions: [
      {
        title: "Closed our first B2B order",
        detail:
          "Secured 50 stands (RM2,000) from Island Rollers Legacy in Labuan, from quotation RT-Q-2026-001 on 4 Nov to the final balance on 12 Dec 2026.",
      },
      {
        title: "Built the sales paperwork",
        detail:
          "Set up our quotation, invoice and receipt templates and numbering (RT-Q, RT-INV, RT-OR), with a 50% deposit and balance on delivery.",
      },
      {
        title: "NFC programming workflow",
        detail:
          "Wrote each client's direct Google review link onto NTAG215 tags with the NFC Tools app, then tested every stand before delivery.",
      },
    ],
    skills: ["B2B selling", "Negotiation", "Leadership", "NFC setup"],
    reflection:
      "Selling to a business is very different from selling to a friend. Owners want proof, clear paperwork and a fair price. Preparing a proper quotation and invoice made us look professional and helped close the deal.",
    draft: true,
  },
  {
    slug: "member-2",
    name: "Member 2 name",
    studentId: "",
    role: "Finance Manager",
    photo: "",
    summary:
      "Kept the money side of RevuTap in order, from capital and costing to the final statements.",
    responsibilities: [
      "Record every sale and expense",
      "Issue invoices and official receipts",
      "Prepare the income statement, cash flow, balance sheet and break-even analysis",
      "Update the team's records on the eUsahawan portal",
    ],
    contributions: [
      {
        title: "Costing and pricing",
        detail:
          "Worked out the cost of each stand (acrylic, NFC tag, printing) and checked that RM40 per stand covers costs with a healthy margin.",
      },
      {
        title: "Receipts and payment tracking",
        detail:
          "Matched the Island Rollers deposit (24 Nov) and balance (12 Dec) payments against invoice RT-INV-2026-001 and issued receipts RT-OR-2026-001 and 002.",
      },
      {
        title: "Financial statements",
        detail:
          "Compiled the transaction record into the income statement, cash flow statement and balance sheet for this report.",
      },
    ],
    skills: ["Bookkeeping", "Spreadsheets", "Financial statements"],
    reflection:
      "Recording transactions on the same day saved a lot of trouble at the end. I learned that profit and cash are not the same thing, because a deposit arrives long before the balance.",
    draft: true,
  },
  {
    slug: "member-3",
    name: "Member 3 name",
    studentId: "",
    role: "Marketing Manager",
    photo: "",
    summary:
      "Ran RevuTap's Instagram and TikTok and planned our soft-sell, hard-sell and teaser content.",
    responsibilities: [
      "Plan and post content on Instagram (@official.revutap) and TikTok (@off.revutap)",
      "Track followers and engagement for each platform",
      "Write captions and short video scripts",
    ],
    contributions: [
      {
        title: "Launched our social media",
        detail:
          "Set up both accounts and posted teasers before launch, then demo videos showing one tap opening a Google review page.",
      },
      {
        title: "Engagement tracking",
        detail:
          "Collected insights from each platform and calculated our engagement rate with the course formula.",
      },
    ],
    skills: ["Content creation", "Video editing", "Social media analytics"],
    reflection:
      "Short demo videos worked better than static posts, because people need to see the tap to understand the product. Posting consistently mattered more than posting perfectly.",
    draft: true,
  },
  {
    slug: "member-4",
    name: "Member 4 name",
    studentId: "",
    role: "Design & Production",
    photo: "",
    summary:
      "Designed the stand inserts and the RevuTap brand look, and prepared stands for production.",
    responsibilities: [
      "Design the A5 stand inserts in black and white versions",
      "Create the review QR codes as a backup to NFC",
      "Prepare print-ready files and check stand quality",
    ],
    contributions: [
      {
        title: "Stand insert design",
        detail:
          "Designed A5 inserts with the 'Five stars, one tap away' tagline in navy and gold, in a black and a white version to suit different shops.",
      },
      {
        title: "Print files",
        detail:
          "Prepared A5 and 2-up A4 print layouts so inserts could be printed cheaply at a local shop.",
      },
    ],
    skills: ["Graphic design", "Canva", "Print production"],
    reflection:
      "Designing for a real counter is different from designing for a screen. The insert had to be readable from a distance and match many kinds of shops.",
    draft: true,
  },
  {
    slug: "member-5",
    name: "Member 5 name",
    studentId: "",
    role: "Operations & Market Research",
    photo: "",
    summary: "Found and qualified prospects, and kept orders and deliveries on schedule.",
    responsibilities: [
      "Research and list potential customers",
      "Look up each client's Google Place ID for their review link",
      "Coordinate stock, packing and delivery",
    ],
    contributions: [
      {
        title: "Prospect list",
        detail:
          "Built a list of 21 cafes around UMS (1Borneo, Alamesra, Kingfisher and Telipok) with locations and priority for walk-in visits.",
      },
      {
        title: "Delivery",
        detail:
          "Coordinated packing and delivery of the 50-stand Island Rollers order on 10 Dec 2026.",
      },
    ],
    skills: ["Market research", "Planning", "Logistics"],
    reflection:
      "Not every lead is a good lead. Checking which cafes were still open and which already had many reviews saved us wasted visits.",
    draft: true,
  },
];

export const getMember = (slug: string) => team.find((m) => m.slug === slug);
