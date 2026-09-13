import type { MetadataRoute } from "next";

import { SITE } from "@/lib/constants/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /api holds the two form endpoints; the rest are historical guards.
        disallow: ["/api/", "/admin/", "/private/"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
