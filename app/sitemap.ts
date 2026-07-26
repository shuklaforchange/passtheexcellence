import type { MetadataRoute } from "next";
import { blogPosts } from "./blogs/blogPosts";

const BASE_URL = "https://www.passtheexcellence.com";

const routes = [
  "",
  "/about",
  "/courses",
  "/contact",
  "/enroll",
  "/instructors",
  "/study",
  "/tools",
  "/tools/certificate-generator",
  "/blogs",
  "/quiz",
  "/quiz/a1-level-test",
  "/quiz/a2-level-test",
  "/quiz/b1-level-test",
  "/quiz/b2-level-test",
  "/quiz/c1-level-quiz",
  "/quiz/c2-level-test",
  "/quiz/practice-set-1",
  "/quiz/practice-set-2",
  "/quiz/practice-set-3",
  "/quiz/practice-set-4",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const blogRoutes = blogPosts.map((post) => `/blogs/${post.slug}`);

  return [...routes, ...blogRoutes].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/quiz/") ? 0.7 : 0.8,
  }));
}
