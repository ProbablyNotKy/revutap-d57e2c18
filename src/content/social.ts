/**
 * Social media figures for the engagement-rate calculation.
 * Fill in the numbers (null shows "—" on the site).
 *
 * Course formula: engagement rate = total engagement / total followers / no. of posts × 100
 * Total engagement = likes + comments + shares + saves across all posts.
 */
export type Platform = {
  name: string;
  handle: string;
  url: string;
  followers: number | null;
  posts: number | null;
  totalEngagement: number | null;
};

export const platforms: Platform[] = [
  {
    name: "Instagram",
    handle: "@official.revutap",
    url: "https://www.instagram.com/official.revutap/",
    followers: 198,
    // 12 posts on the public profile on 21 Dec 2026 (see src/content/instagram.ts).
    posts: 12,
    totalEngagement: null,
  },
  {
    name: "TikTok",
    handle: "@off.revutap",
    url: "https://www.tiktok.com/@off.revutap",
    followers: 159,
    posts: 11,
    totalEngagement: null,
  },
];

export function engagementRate(totalEngagement: number, followers: number, posts: number) {
  if (followers <= 0 || posts <= 0) return null;
  return (totalEngagement / followers / posts) * 100;
}

export function platformRate(p: Platform) {
  if (p.followers == null || p.posts == null || p.totalEngagement == null) return null;
  return engagementRate(p.totalEngagement, p.followers, p.posts);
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
