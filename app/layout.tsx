import type { Metadata } from "next";
import "./globals.css";
import ClientWrapper from "./client-wrapper";
import { Geist, Geist_Mono } from "next/font/google";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.passtheexcellence.com"),
  title: "Pass The Excellence | Online German Language Classes in Nepal",
  description:
    "Pass The Excellence is Nepal's most affordable and effective online German language institute. Join our A1, A2, B1, and personalized German courses, taught by certified instructors. Start your journey to study or work in Germany today!",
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
  keywords: [
    "German language classes Nepal",
    "Online German course in Nepal",
    "A1 A2 B1 German",
    "German language institute Nepal",
    "Online german language classes in nepal",
    "A1 level german course in nepali",
    "A2 level german course in nepali",
    "B1 level german course in nepali",
    "German exam preparation",
    "Learn German online in nepali",
    "Study in Germany",
    "Goethe exam Nepal",
    "Affordable German classes",
    "German language instructor Nepal",
    "Pass The Excellence",
    "Learn German in Nepali",
  ],
  openGraph: {
    title: "Pass The Excellence | Online German Language Classes in Nepal",
    description:
      "Nepal's most affordable and effective online German language institute. Certified instructors, live and recorded classes, and exam preparation for A1, A2, B1 levels.",
    url: "https://www.passtheexcellence.com/",
    siteName: "Pass The Excellence",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "Pass The Excellence Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
