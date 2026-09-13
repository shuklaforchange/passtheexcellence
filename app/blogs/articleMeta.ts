import type { Metadata } from "next";

import { SITE, absoluteUrl } from "@/lib/constants/site";
import { INSTRUCTORS } from "@/lib/data/instructors";
import type { JsonLd } from "@/lib/seo/json-ld";

/**
 * Builds an article's `metadata` export and its BlogPosting JSON-LD from one
 * config object.
 *
 * Each existing post hand-wrote both, which meant the title, description and
 * canonical were repeated five or six times per file and could silently drift
 * apart. It also made adding an article a copy-paste exercise, which is how
 * the triple-branded titles got in.
 */

export type ArticleConfig = {
  slug: string;
  /** On-page <h1>. May be long and descriptive. */
  title: string;
  /**
   * Shorter title for the <title> tag. Falls back to `title`. Keep the page
   * portion under ~50 characters: the root layout appends the brand.
   */
  seoTitle?: string;
  description: string;
  /** Standfirst under the H1 — a fuller framing than the meta description. */
  summary: string;
  category: string;
  /** ISO date, e.g. "2026-09-13". */
  publishedAt: string;
  updatedAt?: string;
  readTime: string;
  keywords: string[];
  /**
   * Name of the instructor who wrote or reviewed the piece. Must match an entry
   * in lib/data/instructors.ts. A named human author is a direct EEAT signal —
   * "Organization" as author tells a reader nothing about who is accountable
   * for the content.
   */
  author?: string;
  /** Entities the article is about, for schema `about`. */
  about?: { name: string; sameAs?: string }[];
  /**
   * The article's Q&A block. Held here rather than inline in the page so the
   * same array feeds both the rendered FaqList and the FAQPage structured
   * data — writing them separately is how they drift apart.
   */
  faqs?: { question: string; answer: string }[];
};

/** Formats an ISO date for display, e.g. "13 September 2026". */
export function displayDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function articleMetadata(config: ArticleConfig): Metadata {
  const url = absoluteUrl(`/blogs/${config.slug}`);
  const title = config.seoTitle ?? config.title;

  return {
    title,
    description: config.description,
    keywords: config.keywords,
    alternates: { canonical: `/blogs/${config.slug}` },
    openGraph: {
      title,
      description: config.description,
      url,
      type: "article",
      siteName: SITE.name,
      publishedTime: config.publishedAt,
      modifiedTime: config.updatedAt ?? config.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: config.description,
    },
    robots: { index: true, follow: true },
  };
}

/**
 * The full structured-data graph for an article: the BlogPosting, plus a
 * FAQPage when the article has a Q&A block.
 *
 * FAQPage is kept a separate top-level entity rather than nested inside the
 * BlogPosting, which is what Google expects and what makes the questions
 * individually extractable by an LLM.
 */
export function articleGraph(config: ArticleConfig): JsonLd[] {
  const graph: JsonLd[] = [articleJsonLd(config)];

  if (config.faqs?.length) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${absoluteUrl(`/blogs/${config.slug}`)}#faq`,
      mainEntity: config.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }

  return graph;
}

export function articleJsonLd(config: ArticleConfig): JsonLd {
  const url = absoluteUrl(`/blogs/${config.slug}`);
  const instructor = config.author
    ? INSTRUCTORS.find((person) => person.name === config.author)
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: config.title,
    description: config.description,
    url,
    datePublished: config.publishedAt,
    dateModified: config.updatedAt ?? config.publishedAt,
    inLanguage: "en",
    // A named Person with a stated job title and credential is worth far more
    // than a faceless Organization byline.
    author: instructor
      ? {
          "@type": "Person",
          name: instructor.name,
          jobTitle: instructor.role,
          worksFor: { "@id": absoluteUrl("/#organization") },
        }
      : { "@type": "Organization", name: SITE.legalName },
    publisher: { "@id": absoluteUrl("/#organization") },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: absoluteUrl(SITE.ogImage),
    ...(config.about
      ? {
          about: config.about.map((entity) => ({
            "@type": "Thing",
            name: entity.name,
            ...(entity.sameAs ? { sameAs: entity.sameAs } : {}),
          })),
        }
      : {}),
  };
}
