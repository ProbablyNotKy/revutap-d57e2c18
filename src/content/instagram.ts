/**
 * Posts from https://www.instagram.com/official.revutap/ (public profile, read on 21 Dec 2026).
 * Likes and comments are the public counts on that day. Shares and saves are only
 * visible in Instagram Insights, so they are not included here.
 * Phone numbers are left out of the captions on purpose (private number).
 *
 * Not included as their own entries:
 * - "Meet RevuTap!" (15 Nov 2026) and the expo price list "Little finds, big happiness"
 *   (6 Dec 2026): the site already shows them from public/photos/.
 * - "Meet our team" (15 Nov 2026): belongs to the Team pages.
 */
export type PostType = "Teaser" | "Soft-sell" | "Hard-sell" | "Customer feedback";

export type InstagramPost = {
  id: string;
  type: PostType;
  format: "Post" | "Reel" | "Carousel";
  date: string; // ISO date
  url: string;
  image: string;
  alt: string;
  title: string;
  caption: string;
  likes: number | null;
  comments: number | null;
};

export const instagramPosts: InstagramPost[] = [
  {
    id: "DgcuiaaSXT6",
    type: "Hard-sell",
    format: "Reel",
    date: "2026-12-02",
    url: "https://www.instagram.com/reel/DgcuiaaSXT6/",
    image: "/photos/instagram/reel-look-left.jpg",
    alt: "Reel cover: team members pointing at a member holding two RevuTap stands",
    title: "Look left… that's us!",
    caption:
      "We're not just holding a cute little stand, we're holding your business's next step to getting more Google Reviews! Don't let your customers leave without leaving a review. One tap, and they're on your Google Review page. Give your business a little review boost and get your Revutap today! 📧 revutapkk@gmail.com",
    likes: 10,
    comments: 0,
  },
  {
    id: "DgfEITzvGk_",
    type: "Teaser",
    format: "Reel",
    date: "2026-12-03",
    url: "https://www.instagram.com/reel/DgfEITzvGk_/",
    image: "/photos/instagram/reel-coming-to-you.jpg",
    alt: "Reel cover: a team member handing a RevuTap flyer to a student",
    title: "RevuTap is coming to you!",
    caption:
      "We're setting up our booth at Karnival Keusahawanan APK! Come drop by, check out our NFC review stand and get yours for your business! 📅 8 December 2026 📍 Booth D20 L. See you there!",
    likes: 12,
    comments: 0,
  },
  {
    id: "Dgj4d61vkXd",
    type: "Teaser",
    format: "Reel",
    date: "2026-12-05",
    url: "https://www.instagram.com/reel/Dgj4d61vkXd/",
    image: "/photos/instagram/reel-teaser.jpg",
    alt: "Reel cover: the RevuTap team posing in a campus walkway",
    title: "It started with an unexpected moment…",
    caption:
      "It started with an unexpected moment... But some discoveries are worth taking a closer look at. REVUTAP. One tap away.",
    likes: 8,
    comments: 0,
  },
  {
    id: "DgooaS0PapS",
    type: "Soft-sell",
    format: "Post",
    date: "2026-12-06",
    url: "https://www.instagram.com/p/DgooaS0PapS/",
    image: "/photos/instagram/find-us-booth.jpg",
    alt: "Poster with the vendor site map, showing the RevuTap booth at D20 L, Foyer PPIB, UMS",
    title: "Find us at Booth D20 L!",
    caption:
      "Come visit Revutap at Booth D20 L, Foyer PPIB, UMS on 8 December 2026! We've got stickers, cute ornaments and squishy toys waiting for you! Bring your friends, drop by, and grab something cute while you're here!",
    likes: 3,
    comments: 0,
  },
  {
    id: "DgorZqWPNFg",
    type: "Soft-sell",
    format: "Post",
    date: "2026-12-06",
    url: "https://www.instagram.com/p/DgorZqWPNFg/",
    image: "/photos/instagram/did-you-know.jpg",
    alt: "'Did you know?' poster on why Google reviews matter",
    title: "Did you know?",
    caption:
      "A simple Google Review can make a BIG difference to a business! It builds trust and credibility, helps potential customers decide, shows appreciation and builds online presence. With Revutap, leaving a Google Review can be as easy as ONE TAP! Have you ever left a Google Review before? Tell us in the comments!",
    likes: 3,
    comments: 0,
  },
  {
    id: "DgZD47JTC06",
    type: "Hard-sell",
    format: "Post",
    date: "2026-11-30",
    url: "https://www.instagram.com/p/DgZD47JTC06/",
    image: "/photos/instagram/packages.jpg",
    alt: "RevuTap pricing poster: Starter Pack RM40 and Enterprise Package RM350",
    title: "RevuTap pricing",
    caption:
      "Two packages for different business needs. STARTER PACK RM40: 1 custom acrylic stand, pre-programmed NFC tag, plug-and-play setup. ENTERPRISE PACKAGE RM350: 10 custom branded stands, premium table tents, multi-branch deployment. Interested? Place your order with us! 📧 revutapkk@gmail.com",
    likes: 5,
    comments: 0,
  },
  {
    id: "DhN7fCTkhhe",
    type: "Customer feedback",
    format: "Carousel",
    date: "2026-12-21",
    url: "https://www.instagram.com/p/DhN7fCTkhhe/",
    image: "/photos/instagram/thanks-goodies.jpg",
    alt: "A customer at the RevuTap booth holding the goodies she bought",
    title: "Thank you for purchasing!",
    caption: "thank you for purchasing the goodies from RevuTap booth !! ❤️",
    likes: 1,
    comments: 0,
  },
  {
    id: "DhN7ysDksS1",
    type: "Customer feedback",
    format: "Carousel",
    date: "2026-12-21",
    url: "https://www.instagram.com/p/DhN7ysDksS1/",
    image: "/photos/instagram/thanks-booth-support.jpg",
    alt: "Two customers at the RevuTap booth showing their purchase",
    title: "Thank you for supporting us!",
    caption: "thank you for supporting RevuTap booth!! 🙏🏼❤️",
    likes: 1,
    comments: 0,
  },
  {
    id: "DhN79JQSMMW",
    type: "Customer feedback",
    format: "Post",
    date: "2026-12-21",
    url: "https://www.instagram.com/p/DhN79JQSMMW/",
    image: "/photos/instagram/thanks-dr-thara.jpg",
    alt: "Dr Thara with RevuTap team members at the booth",
    title: "Thank you, Dr Thara!",
    caption: "Huge thanks to Dr Thara for purchasing the goodies from our booth 🥰",
    likes: 2,
    comments: 0,
  },
];

export const postsOfType = (t: PostType) =>
  instagramPosts.filter((p) => p.type === t).sort((a, b) => a.date.localeCompare(b.date));

export const formatPostDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/**
 * Every photo from the two expo thank-you carousels (21 Dec 2026), plus the Dr Thara post.
 * Customers at Booth D20 L on 8 Dec 2026 holding what they bought.
 */
const goodiesUrl = "https://www.instagram.com/p/DhN7fCTkhhe/";
const supportUrl = "https://www.instagram.com/p/DhN7ysDksS1/";

export const boothCustomerPhotos: { src: string; url: string }[] = [
  { src: "/photos/instagram/thanks-dr-thara.jpg", url: "https://www.instagram.com/p/DhN79JQSMMW/" },
  { src: "/photos/instagram/thanks-goodies.jpg", url: goodiesUrl },
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
    src: `/photos/instagram/booth/goodies-${n}.jpg`,
    url: goodiesUrl,
  })),
  { src: "/photos/instagram/thanks-booth-support.jpg", url: supportUrl },
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
    src: `/photos/instagram/booth/support-${n}.jpg`,
    url: supportUrl,
  })),
];
