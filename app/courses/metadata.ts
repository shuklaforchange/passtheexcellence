import type { Metadata } from "next";

/**
 * Titles here are deliberately brand-free: the root layout applies the
 * `"%s | Pass The Excellence"` template, so including the brand again produced
 * "Courses | Pass The Excellence - German Language Classes | Pass The
 * Excellence" — doubled, and long enough that Google truncated it.
 *
 * The target keyword leads the title, which is what a searcher scans for and
 * what carries the most weight.
 */
export const metadata: Metadata = {
  title: "German Language Courses in Nepal — Fees",
  description:
    "Compare A1, A2, B1 and B2 German courses in Nepal. See fees in NPR, course length, weekly class hours and free demo videos. Online classes taught in Nepali.",
  keywords: [
    "German language course in Nepal",
    "German classes in Nepal fees",
    "A1 German course Nepal",
    "A2 German course Nepal",
    "B1 German course Nepal",
    "online German classes Nepal",
    "German course price Nepal",
    "best German language institute in Nepal",
  ],
  alternates: { canonical: "/courses" },
  openGraph: {
    title: "German Language Courses in Nepal — A1 to B2 Fees",
    description:
      "Compare A1, A2, B1 and B2 German courses: fees in NPR, duration, weekly hours and demo classes. Taught online in Nepali by certified instructors.",
    url: "/courses",
    type: "website",
  },
};
