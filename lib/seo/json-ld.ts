import {
  CONTACT,
  ENTITIES,
  LOCATION,
  SITE,
  SOCIALS,
  absoluteUrl,
} from "@/lib/constants/site";
import { COURSES } from "@/lib/data/courses";
import type { Course } from "@/lib/data/courses";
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

/**
 * The organisation entity, typed as both EducationalOrganization and
 * LocalBusiness so it is eligible for education panels and for local/map
 * results. Everything else in the graph references it by @id rather than
 * repeating it, which is what tells a crawler these are one entity, not five.
 */
export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": ORGANIZATION_ID,
    name: SITE.legalName,
    alternateName: [SITE.name, "PASS The Excellence Nepal"],
    url: SITE.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(SITE.logo),
      caption: `${SITE.name} logo`,
    },
    image: absoluteUrl(SITE.ogImage),
    description: SITE.longDescription,
    slogan: SITE.shortDescription,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    priceRange: "रु4000-रु12000",
    currenciesAccepted: "NPR",
    address: {
      "@type": "PostalAddress",
      streetAddress: LOCATION.streetAddress,
      addressLocality: LOCATION.addressLocality,
      addressRegion: LOCATION.addressRegion,
      postalCode: LOCATION.postalCode,
      addressCountry: LOCATION.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: LOCATION.latitude,
      longitude: LOCATION.longitude,
    },
    hasMap: CONTACT.mapsHref,
    areaServed: LOCATION.areaServed.map((name) => ({ "@type": "Place", name })),
    openingHoursSpecification: LOCATION.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days,
      opens: slot.opens,
      closes: slot.closes,
    })),
    // Explicit entity relationships. This is what lets a search engine or an
    // LLM connect this business to German, the CEFR, Goethe and Ausbildung
    // rather than inferring it from prose alone.
    knowsAbout: [
      ENTITIES.germanLanguage,
      ENTITIES.cefr,
      ENTITIES.goethe,
      ENTITIES.ausbildung,
    ].map((entity) => ({
      "@type": "Thing",
      name: entity.name,
      sameAs: entity.sameAs,
    })),
    knowsLanguage: [
      { "@type": "Language", name: "German", alternateName: "de" },
      { "@type": "Language", name: "Nepali", alternateName: "ne" },
      { "@type": "Language", name: "English", alternateName: "en" },
    ],
    sameAs: [
      SOCIALS.facebook,
      SOCIALS.instagram,
      SOCIALS.linkedin,
      SOCIALS.youtube,
      SOCIALS.tiktok,
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "German language courses",
      itemListElement: COURSES.map((course) => ({
        "@type": "Offer",
        category: "Course",
        itemOffered: { "@type": "Course", name: course.title },
      })),
    },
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
    // Declares the site's own search endpoint. Google may surface a search box
    // directly in the SERP listing; LLM crawlers use it to explore the site.
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE.url}/blogs?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    about: [ENTITIES.germanLanguage, ENTITIES.nepal, ENTITIES.germany].map(
      (entity) => ({ "@type": "Thing", name: entity.name, sameAs: entity.sameAs })
    ),
  };
}

/**
 * A single Course entity, for a page dedicated to one CEFR level.
 *
 * `offers` carries the real price in NPR and `hasCourseInstance` describes how
 * the course actually runs - both are required for Google's course rich
 * result, and both give an LLM concrete, quotable facts rather than prose.
 */
export function courseJsonLd(course: Course, path: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    // Unique per level. All four courses previously shared "#course", which
    // makes them one entity as far as a consumer is concerned.
    "@id": absoluteUrl(`${path}#course-${course.id.toLowerCase()}`),
    name: course.title,
    description: course.description,
    url: absoluteUrl(path),
    courseCode: course.id,
    educationalLevel: `CEFR ${course.id}`,
    inLanguage: "en",
    teaches: `German language at CEFR level ${course.id}`,
    about: {
      "@type": "Thing",
      name: ENTITIES.germanLanguage.name,
      sameAs: ENTITIES.germanLanguage.sameAs,
    },
    provider: { "@id": ORGANIZATION_ID },
    // Personalised tutoring is quoted per student, so it carries no price.
    // Emitting `price: null` would make the Offer invalid, so it is omitted.
    offers: {
      "@type": "Offer",
      category: "Paid",
      priceCurrency: "NPR",
      availability: "https://schema.org/InStock",
      url: absoluteUrl("/enroll"),
      ...(course.priceAmount !== null ? { price: course.priceAmount } : {}),
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: course.classDuration,
      inLanguage: ["en", "ne"],
      location: {
        "@type": "VirtualLocation",
        url: absoluteUrl("/enroll"),
      },
      courseSchedule: {
        "@type": "Schedule",
        repeatFrequency: "Weekly",
        repeatCount: 6,
      },
    },
  };
}

/**
 * An instructor, for author bylines and the about page.
 *
 * Naming and describing the humans who teach is a direct Experience and
 * Expertise signal: it is what lets a reader (or an LLM summarising the
 * institute) attribute the teaching to identifiable, qualified people.
 */
export function personJsonLd(person: {
  name: string;
  role: string;
  bio?: string;
  credential?: string;
  image?: string;
  path?: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl(`${person.path ?? "/about"}#${person.name.toLowerCase().replace(/\s+/g, "-")}`),
    name: person.name,
    jobTitle: person.role,
    ...(person.bio ? { description: person.bio } : {}),
    worksFor: { "@id": ORGANIZATION_ID },
    knowsAbout: [ENTITIES.germanLanguage.name, ENTITIES.cefr.name],
    ...(person.image ? { image: absoluteUrl(person.image) } : {}),
    ...(person.credential
      ? {
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "certificate",
            name: person.credential,
          },
        }
      : {}),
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
