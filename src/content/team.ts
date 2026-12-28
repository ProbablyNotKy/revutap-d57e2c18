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
  /** One real challenge this member faced and how they handled it. */
  challenge: { problem: string; solution: string };
  /** Key lessons, shown as a list. */
  learned: string[];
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
  work: Pick<Member, "contributions" | "skills" | "reflection" | "challenge" | "learned">,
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
        {
          title: "Representing the team",
          detail:
            "I spoke for RevuTAP with our first bulk client and at the course expo, and made sure what we promised matched what the team could deliver.",
        },
        {
          title: "Keeping our story consistent",
          detail:
            "I checked that our quotation, invoice, social posts and this report all used the same prices, dates and figures.",
        },
      ],
      skills: [
        "Team leadership",
        "Work planning",
        "Client communication",
        "Decision making",
        "Problem solving",
      ],
      reflection:
        "The carnival and the stand delivery were only two days apart. That taught me to ask what each person needed from the rest of us. Next time, I’d work backwards from delivery day and leave more time for testing.\n\nRunning RevuTAP showed me that a small team can deliver a real order if everyone knows exactly what they own. I want to keep using weekly check-ins and written task lists in my future projects.",
      challenge: {
        problem:
          "The expo on 8 December and the delivery of 50 stands on 10 December landed in the same week, and both needed most of the team.",
        solution:
          "I split the week into two tracks: operations focused on assembling and testing stands, while marketing and sales ran the booth. We checked in every evening on WhatsApp so nothing slipped.",
      },
      learned: [
        "A leader's job is mostly removing blockers for others",
        "Working backwards from a deadline makes the plan realistic",
        "Clear, written agreements with a client prevent misunderstandings",
      ],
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
        {
          title: "Keeping members updated",
          detail:
            "I posted short summaries in our WhatsApp group after each meeting so members who missed it knew their tasks.",
        },
        {
          title: "Setting up and packing down",
          detail:
            "I helped set up the display at Foyer PPIB in the morning and pack the remaining stock away at the end of the day.",
        },
      ],
      skills: [
        "Scheduling",
        "Team coordination",
        "Event preparation",
        "Communication",
        "Time management",
      ],
      reflection:
        "A checklist is only useful if someone knows they’re responsible for each item. For the next carnival, I’d put a name beside every item and check the list with the team the night before.\n\nAs assistant manager I learned to support the manager without stepping on anyone's role. Next time I want to plan shifts a week earlier and share them in one place everyone can see.",
      challenge: {
        problem:
          "Some members had classes during booth hours, so at times the booth was short of people.",
        solution:
          "I swapped shifts around everyone's timetables and asked members with free periods to cover the busiest hours.",
      },
      learned: [
        "Following up is as important as planning",
        "A shared checklist saves time on the day",
        "Flexible shifts keep a student team running",
      ],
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
        {
          title: "Costing each stand",
          detail:
            "I worked out the cost of one stand (acrylic RM7.20, NFC sticker RM0.39, insert RM1.00), which gave RM8.59 per stand and the margin on each sale.",
        },
        {
          title: "Preparing the statements",
          detail:
            "I helped put together the income statement, cash flow and balance sheet so they all tied back to the same sales and expense records.",
        },
      ],
      skills: [
        "Bookkeeping",
        "Invoicing",
        "Costing",
        "Financial statements",
        "Attention to detail",
      ],
      reflection:
        "The sticker sales showed me why units matter. We sold 81 stickers in 27 bundles, so I had to use the bundle count when checking the money collected. I’d put the selling unit beside each price from the start.\n\nFinance felt abstract in class, but tracking real money made it concrete. I now understand why a business needs to separate sales, costs and capital from day one.",
      challenge: {
        problem: "We had to pay for materials before the client finished paying for the 50 stands.",
        solution:
          "I made sure we asked for a 50% deposit (RM1,000) on the purchase order and recorded the balance (RM1,000) against a separate receipt on delivery.",
      },
      learned: [
        "Every ringgit needs a document behind it",
        "Deposits protect a small business's cash flow",
        "Costing per unit makes pricing decisions easier",
      ],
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
        {
          title: "Building the brand look",
          detail:
            "I kept our posts in RevuTAP's navy, gold and cream colours so the accounts looked consistent and professional.",
        },
        {
          title: "Promoting the expo",
          detail:
            "I planned the booth announcement and price posts so students knew where to find us at Foyer PPIB.",
        },
      ],
      skills: [
        "Content planning",
        "Copywriting",
        "Social media reporting",
        "Brand consistency",
        "Audience research",
      ],
      reflection:
        "Our teaser had 2,157 views, the most of the TikTok posts we checked. I still wanted to know how many people went on to ask about a stand. Next time, I’d keep a weekly record of enquiries alongside views.\n\nMarketing RevuTAP taught me to think about who is watching and what we want them to do next. In future I would add a clear call to action, like a WhatsApp link, to every post.",
      challenge: {
        problem:
          "Business owners are a small audience on Instagram and TikTok, and most of our views came from people who did not follow us.",
        solution:
          "I mixed educational posts about Google reviews with clear package offers, so posts were useful to anyone while still speaking to business owners.",
      },
      learned: [
        "Short videos that show the product reach the most people",
        "Views are not the same as enquiries",
        "A posting plan keeps the accounts active during busy weeks",
      ],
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
        {
          title: "Writing captions",
          detail:
            "I wrote short captions that explained the tap in one sentence and pointed viewers to our booth or our WhatsApp.",
        },
        {
          title: "Taking booth photos",
          detail:
            "I helped capture photos of customers with their goodies at the expo, which we later used for our thank-you posts.",
        },
      ],
      skills: [
        "Video editing",
        "Product filming",
        "Poster design",
        "Storytelling",
        "Caption writing",
      ],
      reflection:
        "I found it easier to explain NFC by showing the tap first. If I filmed the demo again, I’d hold the shot on the review form a little longer so people watching without sound could follow along.\n\nI enjoyed turning a technical idea into something people get at a glance. Next time I would plan a shot list before filming so editing is faster.",
      challenge: {
        problem:
          "NFC is hard to explain in words, and many viewers did not understand what the stand did.",
        solution:
          "I changed the videos to show a hand tapping the stand and the review form opening on screen within the first few seconds.",
      },
      learned: [
        "Showing beats explaining",
        "The first seconds decide whether people keep watching",
        "Good photos at events become content later",
      ],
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
        {
          title: "Handling questions",
          detail:
            "I answered owners' common questions: whether customers need an app (no), what happens if NFC is off (use the QR code) and how long setup takes.",
        },
        {
          title: "Serving customers at the booth",
          detail:
            "I helped sell stickers, ornaments and squishies at the expo and explained the price change on the ornaments to customers.",
        },
      ],
      skills: [
        "Sales demonstrations",
        "Customer service",
        "Order coordination",
        "Handling objections",
        "Active listening",
      ],
      reflection:
        "The easiest way for me to explain the stand was to ask where customers usually paid. That gave us a place to picture it in the shop. Next time, I’d let the owner try it on their own phone earlier in the conversation.\n\nTalking to real business owners made me more confident. I learned that listening to their concerns first made my explanation much more convincing.",
      challenge: {
        problem: "Some business owners were unsure about buying from a student company.",
        solution:
          "I brought a working demo stand so they could try it themselves, and explained that we issue formal quotations, invoices and receipts like any supplier.",
      },
      learned: [
        "Trust comes before a sale",
        "Let customers try the product early",
        "Write down order details and confirm them back",
      ],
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
        {
          title: "Using a setup checklist",
          detail:
            "I followed a step-by-step checklist for each stand: check the Place ID, write the tag, lock it, then test with a phone.",
        },
        {
          title: "Packing for delivery",
          detail:
            "I packed the tested stands carefully so the acrylic and inserts arrived without scratches.",
        },
      ],
      skills: [
        "NFC programming",
        "Product assembly",
        "Quality control",
        "Process discipline",
        "Packing and handling",
      ],
      reflection:
        "A phone can read a tag even when the link leads to the wrong place. I learned to check the business name on the review form every time. For another bulk order, I’d keep the tested stands on a separate table.\n\nOperations is where promises become real products. I am proud that our order went out tested, and next time I would build in a spare day for testing.",
      challenge: {
        problem:
          "Programming and testing 50 stands by hand took a long time, and one mistake could reach the client.",
        solution:
          "I separated untested and tested stands, tested every tag on a phone and checked the business name on the review form before packing.",
      },
      learned: [
        "A checklist turns a fiddly job into a routine",
        "Test everything before it leaves your hands",
        "Quality checks are cheaper than fixing mistakes after delivery",
      ],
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
        {
          title: "Backing up the NFC tag",
          detail:
            "I made sure every insert carried a QR code as a backup for phones without NFC or with NFC switched off.",
        },
        {
          title: "Helping with stock at the booth",
          detail:
            "I helped restock the display during the expo and kept the leftover items together for future events.",
        },
      ],
      skills: ["QR code setup", "Product testing", "Stock control", "Record keeping", "Teamwork"],
      reflection:
        "Counting stickers took more care than I expected because we bought them by the piece and sold them in bundles of three. Next time, I’d record both pieces and bundles on the stock sheet so the closing count is easier to check.\n\nSupporting operations showed me how many small checks go into one finished stand. I would like to keep improving how we record stock so it is quicker at the next event.",
      challenge: {
        problem:
          "Stickers were bought by the piece but sold in bundles of three, which made counts confusing.",
        solution:
          "I recorded both pieces and bundles on the stock sheet so our closing count could be checked against the sales record.",
      },
      learned: [
        "Always have a backup for technology",
        "Units matter when counting stock",
        "Small details make a product feel finished",
      ],
    },
  ),
];

export const getMember = (slug: string) => team.find((m) => m.slug === slug);
