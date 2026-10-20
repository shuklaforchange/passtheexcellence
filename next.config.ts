import type { NextConfig } from "next";

/**
 * Security headers applied to every response.
 *
 * CSP is intentionally omitted here: the Google Maps embed and next/image both
 * need a carefully tuned policy, and shipping a wrong one silently breaks the
 * contact page. Add it deliberately, in report-only mode first.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  trailingSlash: false,
  // Don't advertise the framework version to attackers.
  poweredByHeader: false,

  images: {
    // AVIF first, WebP fallback. The student-result screenshots are 1-1.8MB
    // PNGs; served through next/image they land around 40-80KB each.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 420, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Optimised variants are content-hashed, so they can be cached hard.
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },

  experimental: {
    // Rewrites barrel imports (`import { X } from "react-icons/fa"`) into deep
    // imports so only the icons actually used are bundled.
    optimizePackageImports: [
      "react-icons",
      "lucide-react",
      "framer-motion",
      "swiper",
    ],
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "passtheexcellence.com" }],
        destination: "https://www.passtheexcellence.com/:path*",
        permanent: true,
      },
      {
        // Renamed so every level test shares the "-level-test" slug pattern.
        source: "/quiz/c1-level-quiz",
        destination: "/quiz/c1-level-test",
        statusCode: 301,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // The PDF.js worker and certificate templates are versioned by content,
        // never edited in place — safe to cache for a year.
        source: "/:path(pdf.worker.min.js|.*\.pdf)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/PTEVideo.mp4",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
