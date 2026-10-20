import type { MetadataRoute } from "next";

import { SITE } from "@/lib/constants/site";

/**
 * robots.txt
 *
 * AI crawlers are allowed deliberately. They fall into two groups and it is
 * worth being explicit about which is which, because blocking the wrong one
 * costs visibility:
 *
 *   - Retrieval crawlers (OAI-SearchBot, PerplexityBot, ChatGPT-User) fetch
 *     pages to answer a live user question and cite the source. Blocking these
 *     removes the site from AI search results entirely.
 *   - Training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot) collect
 *     text for model training, with no direct referral traffic.
 *
 * For a business that wants to be found and recommended, allowing both is the
 * right trade: the content here is public marketing and educational material,
 * and being present in model knowledge is itself a discovery channel. If the
 * owner later decides training use is not wanted, move the training group into
 * its own rule with `disallow: "/"` — retrieval bots will still work.
 */
export default function robots(): MetadataRoute.Robots {
  const disallow = [
    // The two form endpoints: no content, and crawling them wastes budget.
    "/api/",
    // NOTE: /tools is deliberately NOT disallowed here. It is kept out of the
    // index with a `noindex` robots meta tag instead. Disallowing a URL stops
    // the crawler from ever reading that tag, so a blocked page can still be
    // indexed (URL-only) if anything links to it. Allow + noindex is the only
    // combination that reliably removes a page from results.
    "/admin/",
    "/private/",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      {
        // Named explicitly so the intent is documented rather than inherited.
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-User",
          "Claude-SearchBot",
          "anthropic-ai",
          "PerplexityBot",
          "Perplexity-User",
          "Bingbot",
          "DuckAssistBot",
          "MistralAI-User",
          "Amazonbot",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
          "Bytespider",
          "meta-externalagent",
        ],
        allow: "/",
        disallow,
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
