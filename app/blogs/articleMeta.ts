import type { Metadata } from "next";

import { SITE, absoluteUrl } from "@/lib/constants/site";
import { INSTRUCTORS, instructorSlug } from "@/lib/data/instructors";
import type { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { blogPosts } from "./blogPosts";

/**
 * Builds an article's `metadata` export and its BlogPosting JSON-LD from one
 * config object.
 *
 * Each existing post hand-wrote both, which meant the title, description and
 * canonical were repeated five or six times per file and could silently drift
 * apart. It also made adding an article a copy-paste exercise, which is how
 * the triple-branded titles got in.
 *
 * Dates are deliberately not part of the config: they are read from
 * blogPosts.ts, which also feeds the blog index and the sitemap, so a post's
 * visible date, its structured data and its sitemap lastmod cannot disagree.
 */

export type ArticleConfig = {
  slug: string;
  /** On-page <h1>. May be long and descriptive. */
  title: string;
  /**
   * Shorter, brand-free title for the <title> tag. Falls back to `title`.
   * At most 38 characters: pageMetadata appends " | Pass The Excellence".
   */
  seoTitle?: string;
  /** Meta description, 120-155 characters. */
  description: string;
  /** Standfirst under the H1 — a fuller framing than the meta description. */
  summary: string;
  category: string;
  readTime: string;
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

/** Publication dates for a post, from blogPosts.ts. */
export function postDates(slug: string): { publishedAt: string; updatedAt?: string } {
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) throw new Error(`Blog post "${slug}" is missing from blogPosts.ts`);
  return { publishedAt: post.publishedAt, updatedAt: post.updatedAt };
}

export function articleMetadata(config: ArticleConfig): Metadata {
  const { publishedAt, updatedAt } = postDates(config.slug);

  return pageMetadata({
    path: `/blogs/${config.slug}`,
    title: config.seoTitle ?? config.title,
    description: config.description,
    type: "article",
    publishedTime: publishedAt,
    modifiedTime: updatedAt,
    image: `/blogs/${config.slug}/opengraph-image`,
  });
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

/**
 * The organisation as an author/publisher. It carries name, url and logo
 * inline as well as the shared @id: Google does not reliably resolve an @id
 * that is defined in a different JSON-LD block on the page.
 */
const organizationRef = {
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: SITE.legalName,
  url: SITE.url,
  logo: { "@type": "ImageObject", url: absoluteUrl(SITE.logo) },
};

export function articleJsonLd(config: ArticleConfig): JsonLd {
  const url = absoluteUrl(`/blogs/${config.slug}`);
  const { publishedAt, updatedAt } = postDates(config.slug);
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
    datePublished: publishedAt,
    dateModified: updatedAt ?? publishedAt,
    inLanguage: "en",
    // A named Person with a stated job title and credential is worth far more
    // than a faceless Organization byline.
    author: instructor
      ? {
          "@type": "Person",
          "@id": absoluteUrl(`/about#${instructorSlug(instructor.name)}`),
          name: instructor.name,
          jobTitle: instructor.role,
          url: absoluteUrl(`/about#${instructorSlug(instructor.name)}`),
          image: absoluteUrl(instructor.image),
          worksFor: { "@id": absoluteUrl("/#organization") },
        }
      : organizationRef,
    publisher: organizationRef,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    // The post's own share card (app/blogs/<slug>/opengraph-image.tsx).
    image: `${url}/opengraph-image`,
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
