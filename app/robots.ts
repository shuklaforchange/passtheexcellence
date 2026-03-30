export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/private/"],
      },
    ],
    sitemap: "https://www.passtheexcellence.com/sitemap.xml",
    host: "https://www.passtheexcellence.com",
  };
}
