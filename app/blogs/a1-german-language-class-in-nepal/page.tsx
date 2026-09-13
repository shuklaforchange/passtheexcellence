import type { Metadata } from "next";
import {
  BlogArticle,
  BlogCta,
  Callout,
  FaqList,
  Lead,
  Section,
  SimpleTable,
} from "../BlogArticle";

const pageUrl =
  "https://www.passtheexcellence.com/blogs/a1-german-language-class-in-nepal";
const pageTitle =
  "A1 German Language Course in Nepal: Syllabus, Fees, Duration and Exam";
/**
 * Shorter title for the <title> tag only; `pageTitle` remains the <h1>.
 */
const seoTitle = "A1 German Course in Nepal — Syllabus, Fees & Exam";
const pageDescription =
  "A complete 2026 guide to A1 German language courses in Nepal, including duration, syllabus, fees, Goethe A1 exam details, and how to choose the right institute.";

export const metadata: Metadata = {
  title: seoTitle,
  description: pageDescription,
  alternates: {
    canonical: "/blogs/a1-german-language-class-in-nepal",
  },
  keywords: [
    "A1 German language course Nepal",
    "A1 German class in Nepal",
    "learn German A1 Nepal",
    "German language classes Nepal",
    "Goethe A1 exam Nepal",
    "German A1 fees Nepal",
  ],
  openGraph: {
    type: "article",
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: "Pass The Excellence",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const courseRows = [
  ["Duration", "6 to 8 weeks, usually 1.5 to 2 months"],
  ["Class frequency", "1 to 1.5 hours per day, 5 to 6 days a week"],
  ["Teaching units", "Roughly 120 to 200 teaching units"],
  ["Format", "In-person, online, or blended live and recorded classes"],
  ["Skills covered", "Reading, writing, listening, and speaking"],
  ["Prerequisite", "None. A1 is designed for absolute beginners"],
];

const faqs = [
  {
    question: "How long does the A1 German course take in Nepal?",
    answer:
      "Most A1 German courses in Nepal take 6 to 8 weeks. The Pass The Excellence A1 Blended Intensive Course runs for 1.5 months with 1 hour of class per day, 6 days a week.",
  },
  {
    question: "How much does an A1 German course cost in Nepal?",
    answer:
      "Fees vary by institute and format. Many A1 German courses range from NPR 4,000 to NPR 16,000 or more. The Pass The Excellence A1 course is priced at NPR 4,000.",
  },
  {
    question: "Do I need prior German knowledge to start A1?",
    answer:
      "No. A1 is the beginner level and is made for learners with no previous German language background.",
  },
  {
    question: "Where can I take the official A1 exam in Nepal?",
    answer:
      "The Goethe-Zertifikat A1, also called Start Deutsch 1, is administered by Goethe-Zentrum Kathmandu, the authorized German exam center in Nepal.",
  },
  {
    question: "Can I learn German A1 fully online in Nepal?",
    answer:
      "Yes. Blended and online A1 classes can work well when they include live teaching, recordings, speaking practice, and clear exam preparation.",
  },
  {
    question: "Is A1 German enough for a Germany visa?",
    answer:
      "A1 is commonly the minimum level for dependent or spouse visa cases. For Ausbildung or study pathways, learners usually need to continue toward B1 or B2.",
  },
  {
    question: "What is the difference between an A1 course and the A1 exam?",
    answer:
      "The course teaches the language and prepares you. The exam is the separate official certification test that proves your proficiency.",
  },
];

export default function A1GermanLanguageClassInNepalPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: pageTitle,
    description: pageDescription,
    datePublished: "2026-04-15",
    dateModified: "2026-07-26",
    author: {
      "@type": "Organization",
      name: "Pass The Excellence",
    },
    publisher: {
      "@type": "Organization",
      name: "Pass The Excellence",
    },
    mainEntityOfPage: pageUrl,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <BlogArticle
      category="A1 German Guide"
      title={pageTitle}
      description="A practical guide for absolute beginners in Nepal who want to start German for Ausbildung, dependent visa, study preparation, or a long-term plan in Germany."
      publishedAt="April 15, 2026"
      updatedAt="July 26, 2026"
      readTime="8 min read"
      jsonLd={[articleJsonLd, faqJsonLd]}
    >
      <Lead>
        A1 is the first serious milestone for German learners. It builds the
        language foundation you need before moving toward A2, B1, Ausbildung,
        study preparation, or dependent visa requirements.
      </Lead>

      <Callout title="Quick answer">
        <p>
          An A1 German language course in Nepal teaches basic vocabulary,
          grammar, pronunciation, and everyday conversation using the CEFR
          framework. Most courses run for 6 to 8 weeks, cover 120 to 200
          teaching units, and prepare learners for the Goethe-Zertifikat A1
          exam.
        </p>
      </Callout>

      <Section title="What Does A1 Level German Mean?">
        <p>
          A1 is the entry level of the CEFR scale: A1, A2, B1, B2, C1, and C2.
          At this stage, learners begin with familiar expressions, simple
          personal questions, short sentences, and basic communication.
        </p>
        <ul>
          <li>Introduce yourself and ask simple personal questions.</li>
          <li>Understand slow, clear basic German conversations.</li>
          <li>Read and write short everyday sentences.</li>
          <li>Use essential vocabulary for daily situations.</li>
        </ul>
      </Section>

      <Section title="Why Nepalis Are Learning German A1 Right Now">
        <p>
          A1 is often the first milestone for learners planning to study, work,
          or move to Germany. For many families, starting in Nepal is more
          affordable and gives students time to build confidence before
          advancing to higher levels.
        </p>
        <ul>
          <li>
            Ausbildung pathways usually expect learners to begin with A1 or A2
            and continue improving.
          </li>
          <li>
            Dependent and spouse visa cases commonly use A1 as proof of basic
            German ability.
          </li>
          <li>
            Students planning university or Studienkolleg often start A1 in
            Nepal before progressing toward B1 or B2.
          </li>
        </ul>
      </Section>

      <Section title="A1 Course Structure: What to Expect">
        <p>
          Across most institutes in Nepal, an A1 course includes foundation
          grammar, pronunciation, vocabulary, listening, speaking, reading, and
          writing practice.
        </p>
        <SimpleTable headers={["Component", "Typical detail"]} rows={courseRows} />
      </Section>

      <Section title="What You Will Actually Learn in A1">
        <ul>
          <li>German alphabet and pronunciation rules</li>
          <li>Personal pronouns and basic sentence structure</li>
          <li>Present tense verb conjugation</li>
          <li>Articles and noun genders: der, die, das</li>
          <li>Numbers, dates, and time expressions</li>
          <li>Everyday vocabulary for greetings, family, food, shopping, and directions</li>
          <li>Simple question formation and short conversations</li>
        </ul>
      </Section>

      <Section title="A1 Exam in Nepal: Goethe-Zertifikat A1">
        <p>
          After completing the course, students commonly prepare for the
          internationally recognized Goethe-Zertifikat A1, also known as Start
          Deutsch 1. In Nepal, the exam is administered through Goethe-Zentrum
          Kathmandu.
        </p>
        <ul>
          <li>The exam checks reading, listening, writing, and speaking.</li>
          <li>Exam registration can have limited seats, so early planning matters.</li>
          <li>
            Students can prepare at a private institute and sit the official
            exam separately.
          </li>
        </ul>
      </Section>

      <Section title="How to Choose the Right A1 Institute in Nepal">
        <p>
          Not every beginner course builds the same confidence. Look beyond the
          fee and compare the actual learning experience.
        </p>
        <ul>
          <li>Certified or experienced instructors</li>
          <li>Live classes with recordings for missed sessions</li>
          <li>Exam preparation for the Goethe A1 format</li>
          <li>Small enough batches for speaking practice</li>
          <li>Transparent pricing and included materials</li>
          <li>Community support and doubt-clearing access</li>
        </ul>
      </Section>

      <Section title="Pass The Excellence: A1 Course Overview">
        <p>
          Pass The Excellence is an online German language institute based in
          New Baneshwor, Kathmandu, offering A1, A2, and B1 courses for students
          across Nepal.
        </p>
        <SimpleTable
          headers={["A1 Blended Intensive Course", "Details"]}
          rows={[
            ["Fee", "NPR 4,000"],
            ["Duration", "1.5 months"],
            ["Schedule", "1 hour/day, 6 days/week"],
            ["Format", "Live classes plus recordings"],
            ["Includes", "Study materials, completion certificate, and exam preparation"],
          ]}
        />
        <p>
          The course is built for absolute beginners and supports direct
          progression into A2 and B1.
        </p>
      </Section>

      <BlogCta
        title="Ready to Start Your A1 German Journey?"
        description="Explore current batches, compare German levels, or speak with the team before you enroll."
      />

      <Section title="Frequently Asked Questions">
        <FaqList faqs={faqs} />
      </Section>
    </BlogArticle>
  );
}
