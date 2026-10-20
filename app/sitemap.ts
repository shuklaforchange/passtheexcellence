import type { MetadataRoute } from "next";

import { SITE } from "@/lib/constants/site";
import { COURSE_LEVELS } from "@/lib/data/course-levels";
import { QUIZZES } from "@/lib/data/quizzes";
import { blogPosts } from "./blogs/blogPosts";

/**
 * Static routes with the date their content last changed meaningfully
 * (YYYY-MM-DD). Bump a date when that page's copy changes - never derive it
 * from the build, or every deploy tells crawlers the whole site changed.
 *
 * changeFrequency and priority are omitted: Google ignores both.
 */
const STATIC_ROUTES: { path: string; lastModified: string }[] = [
  { path: "", lastModified: "2026-09-13" },
  { path: "/courses", lastModified: "2026-09-13" },
  { path: "/enroll", lastModified: "2026-09-13" },
  { path: "/about", lastModified: "2026-09-13" },
  { path: "/contact", lastModified: "2026-09-13" },
  // /instructors is omitted while it carries noindex (duplicate of /enroll).
  { path: "/study", lastModified: "2026-09-13" },
  { path: "/blogs", lastModified: "2026-09-13" },
  { path: "/quiz", lastModified: "2026-09-13" },
  // /tools and /tools/certificate-generator are intentionally absent: they are
  // an internal staff utility, not marketing content, and are disallowed in
  // robots.ts. Listing a disallowed URL in the sitemap is a contradiction that
  // Search Console reports as an error.
];

/** Date the shared course-level template and data last changed. */
const COURSE_LEVELS_LAST_MODIFIED = "2026-09-13";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = STATIC_ROUTES.map((route) => ({
    url: `${SITE.url}${route.path}`,
    lastModified: route.lastModified,
  }));

  const levelRoutes = COURSE_LEVELS.map((level) => ({
    url: `${SITE.url}/courses/${level.slug}`,
    lastModified: COURSE_LEVELS_LAST_MODIFIED,
  }));

  const quizRoutes = QUIZZES.map((quiz) => ({
    url: `${SITE.url}/quiz/${quiz.slug}`,
    lastModified: quiz.lastModified,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${SITE.url}/blogs/${post.slug}`,
    lastModified: post.updatedAt ?? post.publishedAt,
  }));

  return [...staticRoutes, ...levelRoutes, ...quizRoutes, ...blogRoutes];
}
