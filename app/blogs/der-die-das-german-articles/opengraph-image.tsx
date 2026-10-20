import { blogPosts } from "@/app/blogs/blogPosts";
import { ogImage } from "@/lib/seo/og-image";

const post = blogPosts.find((entry) => entry.slug === "der-die-das-german-articles")!;

export const alt = post.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: post.category, title: post.title });
}
