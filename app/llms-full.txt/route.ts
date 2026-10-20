import { buildLlmsFullTxt } from "@/lib/seo/llms";

/**
 * /llms-full.txt — the site's facts and course content in one document, so an
 * AI assistant can answer questions about the institute from a single fetch.
 * Built in lib/seo/llms.ts from the same data the pages render.
 */

export const dynamic = "force-static";

export function GET(): Response {
  return new Response(buildLlmsFullTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
