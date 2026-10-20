import type { Metadata, Viewport } from "next";
import { Geist, Inter } from "next/font/google";

import JsonLd from "@/components/shared/JsonLd";
import { SITE } from "@/lib/constants/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Providers from "./providers";
import "./globals.css";

/**
 * Inter is the body typeface; Geist is kept for display headings that opt in
 * via `font-display`. Geist Mono was loaded here but never referenced by any
 * component, so it has been dropped - one fewer font file on every page.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Pass The Excellence | Online German Language Classes in Nepal",
    // Child pages that set a plain string title inherit the brand suffix.
    template: "%s | Pass The Excellence",
  },
  description: SITE.description,
  applicationName: SITE.name,
  verification: {
    yandex: "a9a5970a72336ca0",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Pass The Excellence | Online German Language Classes in Nepal",
    description:
      "Nepal's most affordable and effective online German language institute. Certified instructors, live and recorded classes, and exam preparation for A1, A2, B1 and B2 levels.",
    url: SITE.url,
    siteName: SITE.name,
    // Images come from app/opengraph-image.tsx (file convention). The previous
    // explicit "/logo.png" did not exist in /public, so every share rendered a
    // broken preview.
    locale: SITE.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pass The Excellence | Online German Language Classes in Nepal",
    description:
      "Nepal's most affordable and effective online German language institute.",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/Ptelogo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Matches the light/dark page backgrounds so mobile browser chrome blends in.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0c" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The Maps script is only requested on /contact, but warming the
            connection early removes a DNS + TLS round trip when it is. */}
        <link rel="preconnect" href="https://maps.googleapis.com" />
        <link rel="dns-prefetch" href="https://maps.gstatic.com" />
      </head>
      <body
        className={`${inter.variable} ${geistSans.variable} font-sans antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <Providers>
          <Navbar />
          {/* tabIndex lets the skip link move focus here, not just scroll. */}
          <div id="main-content" tabIndex={-1}>
            {children}
          </div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
