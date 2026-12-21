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
    followers: null,
    posts: null,
    totalEngagement: null,
  },
  {
    name: "TikTok",
    handle: "@off.revutap",
    url: "https://www.tiktok.com/@off.revutap",
    followers: null,
    posts: null,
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
