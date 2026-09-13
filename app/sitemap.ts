import type { MetadataRoute } from "next";

import { SITE } from "@/lib/constants/site";
import { blogPosts } from "./blogs/blogPosts";

type RouteConfig = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

/**
 * Priorities reflect how much each route matters commercially: the pages that
 * convert (home, courses, enrol) rank above supporting content, which ranks
 * above the practice quizzes. Every route previously shared one timestamp and
 * a priority derived from a path prefix.
 */
const ROUTES: RouteConfig[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/courses", priority: 0.9, changeFrequency: "weekly" },
  { path: "/enroll", priority: 0.9, changeFrequency: "weekly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  { path: "/instructors", priority: 0.7, changeFrequency: "monthly" },
  { path: "/study", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blogs", priority: 0.8, changeFrequency: "weekly" },
  { path: "/quiz", priority: 0.8, changeFrequency: "monthly" },
  { path: "/quiz/a1-level-test", priority: 0.7, changeFrequency: "monthly" },
  { path: "/quiz/a2-level-test", priority: 0.7, changeFrequency: "monthly" },
  { path: "/quiz/b1-level-test", priority: 0.7, changeFrequency: "monthly" },
  { path: "/quiz/b2-level-test", priority: 0.7, changeFrequency: "monthly" },
  { path: "/quiz/c1-level-quiz", priority: 0.6, changeFrequency: "monthly" },
  { path: "/quiz/c2-level-test", priority: 0.6, changeFrequency: "monthly" },
  { path: "/quiz/practice-set-1", priority: 0.6, changeFrequency: "monthly" },
  { path: "/quiz/practice-set-2", priority: 0.6, changeFrequency: "monthly" },
  { path: "/quiz/practice-set-3", priority: 0.6, changeFrequency: "monthly" },
  { path: "/quiz/practice-set-4", priority: 0.6, changeFrequency: "monthly" },
  { path: "/tools", priority: 0.3, changeFrequency: "yearly" },
  {
    path: "/tools/certificate-generator",
    priority: 0.3,
    changeFrequency: "yearly",
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const buildTime = new Date();

  const staticRoutes = ROUTES.map((route) => ({
    url: `${SITE.url}${route.path}`,
    lastModified: buildTime,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // Each article reports its own publication date instead of the build time,
  // so a rebuild no longer tells crawlers that every post just changed.
  const blogRoutes = blogPosts.map((post) => ({
    url: `${SITE.url}/blogs/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
