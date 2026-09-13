import { CONTACT, SITE, SOCIALS, absoluteUrl } from "@/lib/constants/site";
import { COURSES } from "@/lib/data/courses";
import type { FaqItem } from "@/lib/data/faqs";

/**
 * Schema.org graph builders.
 *
 * Only the blog articles previously emitted structured data. These cover the
 * organisation, the course catalogue, FAQs and breadcrumbs so Google can build
 * rich results for the pages that actually drive enrolments.
 */

export type JsonLd = Record<string, unknown>;

const ORGANIZATION_ID = absoluteUrl("/#organization");
const WEBSITE_ID = absoluteUrl("/#website");

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": ORGANIZATION_ID,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE.url,
    logo: absoluteUrl(SITE.logo),
    image: absoluteUrl(SITE.ogImage),
    description: SITE.description,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: CONTACT.addressLocality,
      addressRegion: CONTACT.addressRegion,
      addressCountry: CONTACT.addressCountry,
    },
    areaServed: { "@type": "Country", name: "Nepal" },
    sameAs: [
      SOCIALS.facebook,
      SOCIALS.instagram,
      SOCIALS.linkedin,
      SOCIALS.youtube,
      SOCIALS.tiktok,
    ],
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function faqJsonLd(faqs: readonly FaqItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/**
 * One Course entity per catalogue entry.
 *
 * `hasCourseInstance` is required for Google's course rich result; the courses
 * run online in cohorts, so the mode is Online and the repeat frequency is the
 * weekly class schedule.
 */
export function courseListJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: COURSES.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        name: course.title,
        description: course.description,
        url: absoluteUrl("/courses"),
        provider: { "@id": ORGANIZATION_ID },
        inLanguage: "en",
        teaches: `German language, CEFR level ${course.id}`,
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Online",
          courseWorkload: course.classDuration,
          courseSchedule: {
            "@type": "Schedule",
            repeatFrequency: "Weekly",
            repeatCount: 6,
          },
        },
      },
    })),
  };
}

export type Breadcrumb = {
  name: string;
  path: string;
};

export function breadcrumbJsonLd(trail: readonly Breadcrumb[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

/** A level test, described as a free learning resource. */
export function quizJsonLd(options: {
  name: string;
  description: string;
  path: string;
  level: string;
  questionCount: number;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: options.name,
    description: options.description,
    url: absoluteUrl(options.path),
    educationalLevel: options.level,
    learningResourceType: "Practice test",
    numberOfQuestions: options.questionCount,
    isAccessibleForFree: true,
    inLanguage: "de",
    provider: { "@id": ORGANIZATION_ID },
  };
}
