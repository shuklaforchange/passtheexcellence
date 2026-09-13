import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "./blogPosts";

// Brand-free: the root layout appends " | Pass The Excellence".
const pageTitle = "German Learning Blog for Nepali Students";
const pageDescription =
  "Practical, reader-friendly guides on German language learning, studying in Germany, and Ausbildung pathways for Nepali students.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "https://www.passtheexcellence.com/blogs",
    type: "website",
    siteName: "Pass The Excellence",
  },
  keywords: [
    "learn German in Nepali",
    "German language blog Nepal",
    "study in Germany from Nepal",
    "Ausbildung in Germany from Nepal",
    "German course guide Nepal",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogsPage() {
  const sortedPosts = [...blogPosts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pageTitle,
    description: pageDescription,
    url: "https://www.passtheexcellence.com/blogs",
    hasPart: sortedPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `https://www.passtheexcellence.com/blogs/${post.slug}`,
      datePublished: post.publishedAt,
    })),
  };

  return (
    <main className="min-h-screen bg-[#fbfaf8] pt-24 pb-20 text-stone-900 dark:bg-slate-950 dark:text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mx-auto w-full max-w-5xl px-5 sm:px-6 lg:px-8 [font-family:var(--font-inter)]">
        <header className="border-b border-stone-200 pb-12 dark:border-slate-800">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Pass The Excellence Blogs
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-stone-950 dark:text-white sm:text-6xl">
            Clear guides for learning German and planning Germany pathways.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600 dark:text-slate-300">
            No noise, no generic advice. Just practical articles written for
            Nepali learners who want to make confident next-step decisions.
          </p>
        </header>

        <section className="divide-y divide-stone-200 dark:divide-slate-800">
          {sortedPosts.map((post) => (
            <article key={post.slug} className="group py-9">
              <div className="grid gap-5 md:grid-cols-[10rem_1fr]">
                <div className="text-sm text-stone-500 dark:text-slate-400">
                  <p>{formatDate(post.publishedAt)}</p>
                  <p className="mt-1">{post.readTime}</p>
                  <p className="mt-3 font-medium text-brand">
                    {post.category}
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold leading-snug tracking-tight text-stone-950 transition-colors group-hover:text-brand dark:text-white sm:text-3xl">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-3 max-w-2xl text-base leading-8 text-stone-600 dark:text-slate-300">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="mt-5 inline-flex text-sm font-semibold text-stone-950 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-brand dark:text-slate-100 dark:decoration-slate-700"
                  >
                    Read article
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
