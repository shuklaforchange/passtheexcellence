import type { Metadata } from "next";

/**
 * `noindex` is deliberate and temporary.
 *
 * This route's metadata describes an instructors page, but the page body is a
 * near-copy of /enroll, right down to an <h1> reading "Enroll in Excellence".
 * Indexing it would create two problems at once: duplicate content against
 * /enroll, and a title/content mismatch that Google treats as a quality
 * signal against the whole site.
 *
 * Keeping it out of the index protects /enroll's ranking until the page is
 * either given real instructor content or redirected. `follow` is left on so
 * its internal links still pass equity. Remove this block the moment the page
 * has its own content.
 */
export const metadata: Metadata = {
  title: "Instructors — Meet Our German Teachers",
  description:
    "Meet the certified and experienced German language instructors at Pass The Excellence. Learn from the best to achieve your language goals.",
  alternates: {
    canonical: "/instructors",
  },
  robots: {
    index: false,
    follow: true,
  },
};
