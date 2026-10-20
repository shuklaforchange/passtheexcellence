import type { Metadata } from "next";

import { SITE } from "@/lib/constants/site";
import { getQuiz } from "@/lib/data/quizzes";

/**
 * Builds a page's complete `metadata` from one small object.
 *
 * Pages used to hand-write title, description, canonical, Open Graph and
 * Twitter fields separately, and they drifted: quiz pages inherited the
 * homepage's og:url, most pages had no og:image, and some titles carried the
 * brand twice. Everything here derives from `path`, `title` and `description`,
 * so canonical, og:url and the share card always agree.
 *
 * Length budget (see scripts/seo-check.mjs): the full title must be at most
 * 60 characters including the " | Pass The Excellence" suffix, which leaves 38
 * for `title`; descriptions should be 120-155 characters.
 */

export const TITLE_SUFFIX = ` | ${SITE.name}`;

/**
 * Site-wide share card (app/opengraph-image.tsx). Courses, quizzes and blog
 * posts render their own card and pass it as `image`: a page's metadata
 * outranks an opengraph-image file in the same folder, so the route's card
 * has to be named here explicitly to be used.
 */
const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SITE.name} - Online German Language Classes in Nepal`,
};

type PageMetadataInput = {
  /** Route path, e.g. "/courses". Used for canonical and og:url. */
  path: string;
  /** Brand-free title; the brand suffix is appended here. */
  title: string;
  description: string;
  type?: "website" | "article";
  /** ISO dates, for articles. */
  publishedTime?: string;
  modifiedTime?: string;
  robots?: Metadata["robots"];
  /** Share image path; defaults to the site-wide card. */
  image?: string;
};

export function pageMetadata({
  path,
  title,
  description,
  type = "website",
  publishedTime,
  modifiedTime,
  robots,
  image,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title}${TITLE_SUFFIX}`;
  const ogImage = image ? { ...DEFAULT_OG_IMAGE, url: image, alt: title } : DEFAULT_OG_IMAGE;

  return {
    // `absolute` bypasses the root layout's title template, so the brand can
    // never be appended twice.
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE.name,
      locale: SITE.locale,
      type,
      images: [ogImage],
      ...(type === "article"
        ? { publishedTime, modifiedTime: modifiedTime ?? publishedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    ...(robots ? { robots } : {}),
  };
}

/** Metadata for a /quiz/<slug> page, read from the quiz registry. */
export function quizMetadata(slug: string): Metadata {
  const quiz = getQuiz(slug);
  return pageMetadata({
    path: `/quiz/${quiz.slug}`,
    title: quiz.seoTitle,
    description: quiz.metaDescription,
    image: `/quiz/${quiz.slug}/opengraph-image`,
  });
}
