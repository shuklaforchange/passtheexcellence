import type { Metadata } from "next";

/**
 * Internal staff utility, not marketing content. `noindex` keeps it out of
 * search results so it cannot surface as a thin page against the institute's
 * commercial terms, while `follow` still passes link equity onward.
 */
export const metadata: Metadata = {
  title: { absolute: "Tools | Pass The Excellence" },
  description:
    "Internal tools for Pass The Excellence staff. Generate German language course completion certificates and download them as PDF or image.",
  alternates: {
    canonical: "/tools",
  },
  robots: {
    index: false,
    follow: true,
  },
};
