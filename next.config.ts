import type { NextConfig } from "next";

/**
 * Content-Security-Policy, shipped in report-only mode: browsers log
 * violations to the console but block nothing. Once a few weeks pass with no
 * unexpected violations, rename the header to `Content-Security-Policy`.
 *
 * Allowed third parties, all found in the code:
 * - YouTube: course demo modals (home, /courses, /about) embed youtube.com.
 * - Google Maps JS API on /contact (components/shared/PTEMap.tsx), which
 *   loads scripts, tiles and fonts from googleapis/gstatic/google domains.
 * 'unsafe-inline' scripts are required by Next.js's inline bootstrap and by
 * next-themes until nonces are introduced; 'unsafe-eval' is needed by Maps.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://maps.googleapis.com https://maps.gstatic.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://*.googleapis.com https://*.gstatic.com https://*.google.com https://*.googleusercontent.com https://i.ytimg.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://*.googleapis.com https://*.gstatic.com https://*.google.com",
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
  "media-src 'self'",
  // The certificate tool runs PDF.js with a same-origin worker.
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

/** Security headers applied to every response. */
const securityHeaders = [
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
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
        // Merged: the thin post covered the same "how to choose a class"
        // intent as this guide and competed with it and the homepage.
        source: "/blogs/german-language-class-in-nepal",
        destination: "/blogs/how-to-choose-german-language-institute-nepal",
        statusCode: 301,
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
