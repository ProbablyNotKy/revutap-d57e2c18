// Cumulative public counters checked on 22 December 2026.
export const platforms = [
  {
    name: "Instagram",
    handle: "@official.revutap",
    url: "https://www.instagram.com/official.revutap/",
    followers: 198,
    posts: 12,
    likes: 52,
    comments: 2,
    shares: null,
    saves: null,
    minimum: true,
  },
  {
    name: "TikTok",
    handle: "@off.revutap",
    url: "https://www.tiktok.com/@off.revutap",
    followers: 159,
    posts: 11,
    likes: 238,
    comments: 22,
    shares: 88,
    saves: 8,
    minimum: false,
  },
].map((p) => ({
  ...p,
  totalEngagement: [p.likes, p.comments, p.shares, p.saves]
    .filter((n): n is number => n !== null)
    .reduce((sum, n) => sum + n, 0),
}));
export type Platform = (typeof platforms)[number];
export function engagementRate(totalEngagement: number, followers: number, posts: number) {
  if (followers <= 0 || posts <= 0) return null;
  return (totalEngagement / followers / posts) * 100;
}
export function platformRate(p: Platform) {
  return engagementRate(p.totalEngagement, p.followers, p.posts);
}
export function rateLabel(p: Platform) {
  const rate = platformRate(p);
  return rate === null ? "Pending" : (p.minimum ? "≥ " : "") + rate.toFixed(2) + "%";
}
export const followerTotal = platforms.reduce((sum, p) => sum + (p.followers ?? 0), 0);
export const campaigns = [
  {
    title: "Teaser",
    text: "An unexpected moment introduces the one-tap idea without revealing the full product.",
    views: 2157,
    path: "video/7715443521959873844",
  },
  {
    title: "Soft-sell",
    text: "We explained how Google reviews help people choose a business and asked viewers about their own reviews.",
    views: 172,
    path: "photo/7716433586588601621",
  },
  {
    title: "Hard-sell",
    text: "We compared the RM40 Starter Pack with the RM350 Enterprise Package and invited businesses to order.",
    views: 442,
    path: "photo/7714185789734718721",
  },
];
