import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { INSTRUCTORS, instructorSlug } from "@/lib/data/instructors";

import { articleGraph, displayDate, postDates } from "./articleMeta";
import { blogPosts } from "./blogPosts";
import type { ArticleConfig } from "./articleMeta";

type BlogArticleProps = {
  config: ArticleConfig;
  children: ReactNode;
};

type CtaProps = {
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
};

/**
 * Article shell: header, dates and structured data, all derived from the
 * post's ArticleConfig plus its dates in blogPosts.ts.
 */
export function BlogArticle({ config, children }: BlogArticleProps) {
  const { publishedAt, updatedAt } = postDates(config.slug);
  const jsonLd = articleGraph(config);
  const author = config.author
    ? INSTRUCTORS.find((person) => person.name === config.author)
    : undefined;

  return (
    <main className="min-h-screen bg-[#fbfaf8] pt-24 pb-20 text-stone-900 dark:bg-slate-950 dark:text-slate-100">
      {jsonLd.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}

      <article className="mx-auto w-full max-w-3xl px-5 sm:px-6 lg:px-0 [font-family:var(--font-inter)]">
        <Link
          href="/blogs"
          className="text-sm font-medium text-stone-500 transition-colors hover:text-brand dark:text-slate-400"
        >
          Back to blogs
        </Link>

        <header className="mt-10 border-b border-stone-200 pb-10 dark:border-slate-800">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            {config.category}
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-stone-950 dark:text-white sm:text-5xl">
            {config.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-stone-600 dark:text-slate-300">
            {config.summary}
          </p>
          {author ? (
            <Link
              href={`/about#${instructorSlug(author.name)}`}
              rel="author"
              className="group mt-7 flex items-center gap-3"
            >
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-brand/20">
                <Image src={author.image} alt="" fill sizes="44px" className="object-cover" />
              </span>
              <span className="text-sm leading-5">
                <span className="block font-semibold text-stone-950 group-hover:text-brand dark:text-white">
                  {author.name}
                </span>
                <span className="text-stone-500 dark:text-slate-400">
                  {author.role} · {author.certification}
                </span>
              </span>
            </Link>
          ) : null}
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-stone-500 dark:text-slate-400">
            <span>
              Published{" "}
              <time dateTime={publishedAt}>{displayDate(publishedAt)}</time>
            </span>
            {updatedAt ? (
              <span>
                Updated <time dateTime={updatedAt}>{displayDate(updatedAt)}</time>
              </span>
            ) : null}
            <span>{config.readTime}</span>
          </div>
        </header>

        <div className="blog-reading-flow mt-10">{children}</div>

        <RelatedArticles slug={config.slug} />
      </article>
    </main>
  );
}

/**
 * Three posts sharing the most tags with this one (newest first on ties).
 * Gives every article contextual links to its neighbours, so no post depends
 * on the /blogs index alone to be found.
 */
function RelatedArticles({ slug }: { slug: string }) {
  const current = blogPosts.find((post) => post.slug === slug);
  if (!current) return null;

  const related = blogPosts
    .filter((post) => post.slug !== slug)
    .map((post) => ({
      post,
      shared: post.tags.filter((tag) => current.tags.includes(tag)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort(
      (a, b) =>
        b.shared - a.shared ||
        b.post.publishedAt.localeCompare(a.post.publishedAt)
    )
    .slice(0, 3)
    .map(({ post }) => post);

  if (!related.length) return null;

  return (
    <nav
      aria-labelledby="related-articles"
      className="mt-14 border-t border-stone-200 pt-10 dark:border-slate-800"
    >
      <h2
        id="related-articles"
        className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white"
      >
        Related articles
      </h2>
      <ul className="mt-6 grid gap-5 sm:grid-cols-3">
        {related.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blogs/${post.slug}`}
              className="group block border-t border-stone-200 pt-4 transition-colors hover:border-brand dark:border-slate-800"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                {post.category}
              </p>
              <p className="mt-2 font-semibold leading-snug text-stone-950 group-hover:text-brand dark:text-white">
                {post.title}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="text-xl leading-9 text-stone-700 dark:text-slate-300">
      {children}
    </p>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-stone-200 pt-10 dark:border-slate-800">
      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-stone-950 dark:text-white">
        {title}
      </h2>
      <div className="mt-5 space-y-5 text-[1.03rem] leading-8 text-stone-700 dark:text-slate-300">
        {children}
      </div>
    </section>
  );
}

export function Callout({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="my-8 border-l-2 border-brand bg-white/60 py-4 pl-5 pr-4 text-stone-700 shadow-sm dark:bg-slate-900/60 dark:text-slate-300">
      {/* A label, not a heading: callouts often sit straight under the <h1>
          or between sections, where an <h3> would break the outline. */}
      {title ? (
        <p className="mb-2 text-base font-semibold text-stone-950 dark:text-white">
          {title}
        </p>
      ) : null}
      <div className="space-y-3 leading-7">{children}</div>
    </aside>
  );
}

export function SimpleTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="my-7 overflow-x-auto border-y border-stone-200 dark:border-slate-800">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-stone-200 text-stone-950 dark:border-slate-800 dark:text-white">
            {headers.map((header) => (
              <th key={header} className="py-3 pr-6 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-200 dark:divide-slate-800">
          {rows.map((row) => (
            <tr key={row.join("-")}>
              {row.map((cell, index) => (
                <td
                  key={`${cell}-${index}`}
                  className="py-3 pr-6 text-stone-700 dark:text-slate-300"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BlogCta({
  title,
  description,
  primaryHref = "/courses",
  primaryLabel = "View Courses",
}: CtaProps) {
  return (
    <section className="mt-14 border-t border-stone-200 pt-10 dark:border-slate-800">
      <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-lg leading-8 text-stone-600 dark:text-slate-300">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={primaryHref}
          className="inline-flex items-center justify-center rounded-full bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand dark:bg-white dark:text-slate-950"
        >
          {primaryLabel}
        </Link>
        <Link
          href="/enroll"
          className="inline-flex items-center justify-center rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-800 transition-colors hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200"
        >
          Enroll Now
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-800 transition-colors hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200"
        >
          Contact Team
        </Link>
      </div>
    </section>
  );
}

export function FaqList({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className="divide-y divide-stone-200 dark:divide-slate-800">
      {faqs.map((faq) => (
        <div key={faq.question} className="py-5">
          <h3 className="text-lg font-semibold text-stone-950 dark:text-white">
            {faq.question}
          </h3>
          <p className="mt-2 leading-8 text-stone-700 dark:text-slate-300">
            {faq.answer}
          </p>
        </div>
      ))}
    </div>
  );
}
