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
  evidence: string[];
  draft: boolean;
};

// Public names and roles from the RevuTAP team introduction.
function portfolio(
  slug: string,
  name: string,
  studentId: string,
  role: string,
  summary: string,
  responsibilities: string[],
  work: Pick<Member, "contributions" | "skills" | "reflection" | "evidence">,
): Member {
  return {
    slug,
    name,
    role,
    studentId,
    photo: "/team/" + slug + ".jpg",
    draft: true,
    summary,
    responsibilities,
    ...work,
  };
}

// Draft summaries and tasks need individual confirmation.
export const team: Member[] = [
  portfolio(
    "ky",
    "Khairul Iznill bin Rusli",
    "BI25110392",
    "Manager",
    "Kept the team on track from the first pitch to the delivery of our stands.",
    [
      "Lead weekly meetings and assign tasks",
      "Review quotations and agree on delivery dates with clients",
    ],
    {
      contributions: [
        {
          title: "Planning the week",
          detail:
            "I led our weekly meetings and split the work between sales, finance, marketing and operations.",
        },
        {
          title: "Checking the quotation",
          detail:
            "I went through the quotation for Island Rollers Legacy and checked the price and payment terms for the 50 stands.",
        },
        {
          title: "Keeping delivery on track",
          detail:
            "I checked in with operations about the stands and with finance about the deposit and final payment.",
        },
      ],
      skills: ["Team leadership", "Work planning", "Client communication"],
      reflection:
        "The carnival and the stand delivery were only two days apart. That taught me to ask what each person needed from the rest of us. Next time, I’d work backwards from delivery day and leave more time for testing.",
      evidence: ["Weekly meeting notes", "Redacted order timeline"],
    },
  ),
  portfolio(
    "ivan",
    "Ivan Garcia Geofarry",
    "BI25110379",
    "Assistant Manager",
    "Worked with KY to plan the week and made sure everyone knew what to bring to the booth.",
    [
      "Follow up on tasks after each meeting",
      "Coordinate booth shifts and prepare the setup checklist",
    ],
    {
      contributions: [
        {
          title: "Following up after meetings",
          detail:
            "I went through the week’s tasks with KY and followed up with members who needed help finishing their part.",
        },
        {
          title: "Getting Booth D20 L ready",
          detail:
            "I put together a list of what we needed at Foyer PPIB, from the display stand to the price signs and stock.",
        },
        {
          title: "Covering the booth",
          detail:
            "I helped arrange shifts so everyone knew when to take over and who to look for at the booth.",
        },
      ],
      skills: ["Scheduling", "Team coordination", "Event preparation"],
      reflection:
        "A checklist is only useful if someone knows they’re responsible for each item. For the next carnival, I’d put a name beside every item and check the list with the team the night before.",
      evidence: ["Weekly task list", "Booth checklist or shift schedule"],
    },
  ),
  portfolio(
    "abbygail",
    "Abbygail Madelyne Gary",
    "BI25110268",
    "Finance Manager",
    "Kept track of the money we put in, what we spent and what we earned from stand orders and booth sales.",
    ["Record sales and expenses", "Prepare invoices, receipts and financial statements"],
    {
      contributions: [
        {
          title: "Recording our capital",
          detail:
            "I recorded each member’s RM40 contribution and checked that our opening balance came to RM320.",
        },
        {
          title: "Tracking the stand order",
          detail:
            "I prepared the invoice and matched the two RM1,000 payments from Island Rollers Legacy with their receipts.",
        },
        {
          title: "Working out booth profit",
          detail:
            "I compared our RM249 in sales with the RM123.48 we spent on stock and packaging. That left us with RM125.52.",
        },
      ],
      skills: ["Bookkeeping", "Invoicing", "Costing"],
      reflection:
        "The sticker sales showed me why units matter. We sold 81 stickers in 27 bundles, so I had to use the bundle count when checking the money collected. I’d put the selling unit beside each price from the start.",
      evidence: ["Redacted invoice or receipt", "Booth sales and cost sheet"],
    },
  ),
  portfolio(
    "francesca",
    "Francesca Inessa Fredereek",
    "BI25110277",
    "Marketing Manager",
    "Planned our Instagram and TikTok posts, from the first teaser to the booth announcement.",
    [
      "Plan and publish posts on Instagram and TikTok",
      "Track followers and engagement on both accounts",
    ],
    {
      contributions: [
        {
          title: "Planning our posts",
          detail:
            "I planned a mix of teasers, posts about Google reviews and offers for business owners on Instagram and TikTok.",
        },
        {
          title: "Explaining the packages",
          detail:
            "I put the Starter Pack and Enterprise Package side by side so businesses could compare the prices and see what came with each one.",
        },
        {
          title: "Reviewing the numbers",
          detail:
            "I compared views across our TikTok posts and recorded the follower counts for both accounts.",
        },
      ],
      skills: ["Content planning", "Copywriting", "Social media reporting"],
      reflection:
        "Our teaser had 2,157 views, the most of the TikTok posts we checked. I still wanted to know how many people went on to ask about a stand. Next time, I’d keep a weekly record of enquiries alongside views.",
      evidence: ["Campaign calendar or package post", "Instagram Insights or TikTok Analytics"],
    },
  ),
  portfolio(
    "irsyad",
    "Muhd Irsyad Hamdi",
    "BI25110209",
    "Assistant Marketing Manager",
    "Helped turn the one-tap review idea into short videos and put together posts for the carnival.",
    ["Film and edit short product videos", "Prepare booth posters and write captions"],
    {
      contributions: [
        {
          title: "Filming the stand",
          detail:
            "I framed the phone and the stand together so viewers could see where to tap and what opened on the screen.",
        },
        {
          title: "Editing the teaser",
          detail:
            "I cut the opening around an unexpected moment and kept the product reveal short enough for a quick scroll.",
        },
        {
          title: "Helping visitors find us",
          detail:
            "I worked on the carnival poster and caption, including the date, Foyer PPIB and our booth number, D20 L.",
        },
      ],
      skills: ["Video editing", "Product filming", "Poster design"],
      reflection:
        "I found it easier to explain NFC by showing the tap first. If I filmed the demo again, I’d hold the shot on the review form a little longer so people watching without sound could follow along.",
      evidence: ["Product video or editing timeline", "Carnival poster or caption"],
    },
  ),
  portfolio(
    "joy",
    "Joyneer Wilson",
    "BI25110044",
    "Sales & Customer Relations Manager",
    "Showed business owners how the stand works and followed up with them about their orders.",
    ["Introduce RevuTAP to local businesses", "Answer questions and confirm order details"],
    {
      contributions: [
        {
          title: "Finding local businesses",
          detail:
            "I helped shortlist cafés around UMS where customers could easily use a stand at the counter.",
        },
        {
          title: "Showing how to leave a review",
          detail:
            "I showed business owners how to tap the stand and how to scan the QR code if their phone couldn’t read the NFC tag.",
        },
        {
          title: "Following up on orders",
          detail:
            "I checked the business name, quantity and preferred design with the client before passing the details to operations.",
        },
      ],
      skills: ["Sales demonstrations", "Customer service", "Order coordination"],
      reflection:
        "The easiest way for me to explain the stand was to ask where customers usually paid. That gave us a place to picture it in the shop. Next time, I’d let the owner try it on their own phone earlier in the conversation.",
      evidence: ["Redacted prospect list", "Product demonstration or redacted order notes"],
    },
  ),
  portfolio(
    "hassel",
    "Hassel Lim",
    "BI25110343",
    "Operations Manager",
    "Got each stand ready for delivery, from fitting the printed insert to testing the review link.",
    [
      "Fit the inserts and programme the NFC tags",
      "Test each stand and check the order before delivery",
    ],
    {
      contributions: [
        {
          title: "Assembling the stands",
          detail:
            "I fitted the printed A5 inserts into the acrylic holders and checked that the QR codes were easy to see.",
        },
        {
          title: "Programming the tags",
          detail:
            "I used NFC Tools to write the client’s direct Google review link to each NTAG215 tag.",
        },
        {
          title: "Checking the delivery",
          detail:
            "I tested the tap on each stand and checked the count against the order for 50 stands before delivery.",
        },
      ],
      skills: ["NFC programming", "Product assembly", "Quality control"],
      reflection:
        "A phone can read a tag even when the link leads to the wrong place. I learned to check the business name on the review form every time. For another bulk order, I’d keep the tested stands on a separate table.",
      evidence: ["Stand assembly photo", "NFC test or delivery checklist"],
    },
  ),
  portfolio(
    "alza",
    "Alza Zul bin Aliksius",
    "BI25110436",
    "Assistant Operations Manager",
    "Prepared the QR codes for the stands and kept track of the items we took to the carnival.",
    [
      "Create and test each client’s review QR code",
      "Count booth stock before and after the carnival",
    ],
    {
      contributions: [
        {
          title: "Preparing the QR codes",
          detail:
            "I used the client’s Google Place ID to build the review link and turned it into a QR code for the insert.",
        },
        {
          title: "Testing the printed inserts",
          detail:
            "I scanned the code through the acrylic and checked that it opened the same review form as the NFC tag.",
        },
        {
          title: "Counting booth stock",
          detail:
            "I counted the stickers, ornaments and squishies before and after the carnival and helped compare the figures with the sales record.",
        },
      ],
      skills: ["QR code setup", "Product testing", "Stock control"],
      reflection:
        "Counting stickers took more care than I expected because we bought them by the piece and sold them in bundles of three. Next time, I’d record both pieces and bundles on the stock sheet so the closing count is easier to check.",
      evidence: ["Printed QR code test", "Opening and closing stock sheet"],
    },
  ),
];

export const getMember = (slug: string) => team.find((m) => m.slug === slug);
