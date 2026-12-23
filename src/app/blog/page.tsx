import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/content/blog-posts";

export const metadata: Metadata = {
  title: "Baji321 Blog: Pakistan Account, Payment & Safety Guides",
  description:
    "Read original Baji321 guides covering registration and login, APK install, bonuses and VIP levels, referral rewards, and safety checks for Pakistan.",
  keywords: [
    "Baji321 blog",
    "Baji321 registration",
    "Baji321 login",
    "Baji321 deposit",
    "Baji321 withdrawal",
    "Baji321 bonuses",
    "Baji321 safety Pakistan",
  ],
  alternates: {
    canonical: "https://baji321app.com.pk/blog",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://baji321app.com.pk/blog",
    title: "Baji321 Blog: Original Guides for Pakistan",
    description:
      "Original account, payment, bonus, and safety guides researched for Baji321 users in Pakistan.",
    images: [
      {
        url: "https://baji321app.com.pk/feature/og-image.webp",
        width: 512,
        height: 512,
        alt: "Baji321 blog guides for Pakistan",
      },
    ],
  },
};

export default function BlogPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-accent">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-gray-300" aria-current="page">
            Blog
          </li>
        </ol>
      </nav>

      <header className="mx-auto mb-10 max-w-4xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
          Original Baji321 research
        </p>
        <h1 className="mb-4 text-3xl font-bold text-accent md:text-5xl">
          Baji321 Blog
        </h1>
        <p className="max-w-3xl text-lg leading-8 text-gray-300">
          Four focused guides answer the questions Pakistani users search most:
          account setup, APK install, promotional rules, referral rewards, and
          safety. Every article was written specifically for Baji321 from current
          search intent and product checks.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {BLOG_POSTS.map((post, index) => (
          <article
            key={post.slug}
            className={`rounded-2xl glass-card p-7 transition hover:-translate-y-1 hover:shadow-xl ${
              index === 0
                ? "border-2 border-[#ffd84a]"
                : "border-2 border-gray-700 hover:border-accent"
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center gap-3">
              {index === 0 && (
                <span className="rounded-full bg-[#ffd84a] px-3 py-1 text-xs font-bold text-[#163f39]">
                  FEATURED
                </span>
              )}
              <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                {post.category}
              </span>
            </div>
            <h2 className="mb-4 text-2xl font-bold leading-tight text-white">
              {post.title}
            </h2>
            <p className="mb-5 leading-7 text-gray-300">{post.summary}</p>
            <div className="mb-5 flex flex-wrap gap-2 text-sm text-gray-400">
              <time dateTime={post.published}>
                {new Date(`${post.published}T00:00:00Z`).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </time>
              <span aria-hidden="true">•</span>
              <span>{post.readTime}</span>
            </div>
            <Link
              href={`/blog/${post.slug}`}
              className="font-semibold text-accent hover:underline"
            >
              Read guide →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
