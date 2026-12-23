import { BLOG_POSTS } from "@/content/blog-posts";
import { SCREENSHOT_LIBRARY } from "@/content/screenshots";

export const SITE_URL = "https://baji321app.com.pk";
export const SITEMAP_LASTMOD = "2026-12-23";
const LAST_MODIFIED = SITEMAP_LASTMOD;

function shotImages(
  ...ids: string[]
): SitemapImage[] {
  return ids
    .map((id) => SCREENSHOT_LIBRARY.find((shot) => shot.id === id))
    .filter((shot): shot is (typeof SCREENSHOT_LIBRARY)[number] => Boolean(shot))
    .map((shot) => ({
      path: shot.src,
      title: shot.title,
      caption: shot.alt,
    }));
}

export type SitemapImage = {
  path: string;
  title: string;
  caption: string;
};

export type SitemapPage = {
  path: string;
  lastModified: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
  images?: SitemapImage[];
};

const corePages: SitemapPage[] = [
  {
    path: "/",
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 1,
    images: SCREENSHOT_LIBRARY.map((shot) => ({
      path: shot.src,
      title: shot.title,
      caption: shot.alt,
    })),
  },
  {
    path: "/download-baji321-game",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: shotImages(
      "home-lobby",
      "login",
      "register",
      "registration-success",
      "support",
      "withdraw-password",
    ),
  },
  {
    path: "/baji321-register",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: shotImages("register", "registration-success", "login"),
  },
  {
    path: "/baji321-login",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: shotImages("login", "home-lobby", "support"),
  },
  {
    path: "/deposit-money-in-baji321-game",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: shotImages(
      "deposit-online-green",
      "deposit-online",
      "deposit-usdt-green",
      "deposit-crypto-transfer",
      "deposit-erc20",
      "deposit-vip-tiers",
      "deposit-promotions",
      "first-deposit-reward",
    ),
  },
  {
    path: "/withdraw-money-from-baji321-game",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: shotImages(
      "withdraw-request",
      "withdraw-password",
      "receiving-accounts",
      "withdraw-crypto",
      "withdraw-no-wallet",
      "withdraw-to-deposit-bonus",
    ),
  },
  {
    path: "/baji321-game-for-pc",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
    images: shotImages("home-lobby", "login", "register"),
  },
  {
    path: "/about-us",
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.7,
    images: shotImages("official-logo", "header-logo"),
  },
  {
    path: "/blog",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
    images: shotImages("home-lobby", "bonus-wheel"),
  },
  {
    path: "/contact-us",
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.6,
    images: shotImages("support"),
  },
  {
    path: "/privacy",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    path: "/disclaimer",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.5,
  },
];

const blogImages: Record<string, SitemapImage[]> = {
  "baji321-registration-login-guide": shotImages(
    "login",
    "register",
    "registration-success",
  ),
  "baji321-apk-download-install-guide": shotImages(
    "home-lobby",
    "login",
    "register",
    "support",
  ),
  "baji321-bonuses-vip-referral-guide": shotImages(
    "invite-chests",
    "daily-missions",
    "bonus-wheel",
    "lucky-draw",
    "first-deposit-reward",
    "claim-tomorrow",
  ),
  "is-baji321-safe-pakistan": shotImages(
    "support",
    "withdraw-password",
    "receiving-accounts",
    "home-lobby",
  ),
};

const blogPages: SitemapPage[] = BLOG_POSTS.map((post) => ({
  path: `/blog/${post.slug}`,
  lastModified: post.modified,
  changeFrequency: "monthly" as const,
  priority: 0.7,
  images: blogImages[post.slug],
}));

export const SITEMAP_PAGES = [...corePages, ...blogPages];

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

export function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
