/**
 * Cost per RevuTap stand: real figures from the team (21 Dec 2026).
 * NFC stickers were bought in bulk: 50 pieces for RM19.71.
 */
export const NFC_BULK_PRICE = 19.71;
export const NFC_BULK_QTY = 50;

export const unitCosts = [
  { item: "Acrylic stand", cost: 7.2, note: "" },
  {
    item: "NFC sticker (NTAG215)",
    cost: NFC_BULK_PRICE / NFC_BULK_QTY,
    note: "50 pcs bought in bulk for RM19.71",
  },
  { item: "Printed insert", cost: 1.0, note: "" },
  {
    item: "Software (review-link setup, website)",
    cost: 0,
    note: "FREE, built in-house by the team",
  },
];

/** Exact cost per stand (RM8.5942), shown rounded as RM8.59. */
export const costPerStand = unitCosts.reduce((sum, c) => sum + c.cost, 0);

export const SELLING_PRICE = 40;
/** Profit each stand contributes towards fixed costs. */
export const contributionPerStand = SELLING_PRICE - costPerStand;

/** Island Rollers Legacy order: 50 stands at RM40. */
export const IRL_QTY = 50;
export const irlRevenue = IRL_QTY * SELLING_PRICE; // 2,000.00
export const irlCost = 7.2 * IRL_QTY + NFC_BULK_PRICE + 1.0 * IRL_QTY; // 360 + 19.71 + 50 = 429.71
export const irlGrossProfit = irlRevenue - irlCost; // 1,570.29

/** Marketing cost: free. The team used calls and personal connections. */
export const MARKETING_COST = 0;

/** Software and website: free, built in-house by the team. */
export const SOFTWARE_COST = 0;

/** Start-up capital: 8 members contributed RM40 each. */
export const MEMBERS = 8;
export const CONTRIBUTION_PER_MEMBER = 40;
export const startupCapital = MEMBERS * CONTRIBUTION_PER_MEMBER; // 320.00
