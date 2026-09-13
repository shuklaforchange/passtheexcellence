import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "German Certificate Generator | Pass The Excellence Tools",
  description:
    "Generate and download custom German course completion certificates in PDF or image format using the Pass The Excellence certificate generator tool.",
  keywords: [
    "certificate generator",
    "course completion certificate",
    "German language certificate",
    "student certificates",
  ],
  openGraph: {
    title: "Certificate Generator | Pass The Excellence",
    description:
      "Generate professional course completion certificates instantly.",
    type: "website",
  },
  alternates: {
    canonical: "/tools/certificate-generator",
  },
  // Staff utility: kept out of the index (see app/tools/metadata.ts).
  robots: {
    index: false,
    follow: true,
  },
};
