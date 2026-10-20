import { buildLlmsTxt } from "@/lib/seo/llms";

/**
 * /llms.txt — a curated map of this site for AI assistants.
 *
 * It complements robots.txt (which grants or denies access) and sitemap.xml
 * (which lists everything equally) by saying which pages actually matter and
 * what each one answers. Built in lib/seo/llms.ts from the same data the pages
 * render; /llms-full.txt carries the full content.
 */

export const dynamic = "force-static";

export function GET(): Response {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
