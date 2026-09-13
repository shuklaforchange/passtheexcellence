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

const pageUrl = "https://www.passtheexcellence.com/blogs/learn-german-in-nepali";
const pageTitle =
  "Learn German in Nepali: Complete Guide to German Courses, Levels and Careers";
/**
 * Shorter title for the <title> tag only. `pageTitle` stays as the on-page
 * <h1>, which can afford to be descriptive; the SERP title cannot.
 */
const seoTitle = "Learn German in Nepali — Complete Beginner Guide";
const pageDescription =
  "Learn German in Nepali with this complete guide to A1-C2 levels, course duration, fees, Goethe exam preparation, career opportunities, and beginner tips.";

export const metadata: Metadata = {
  title: seoTitle,
  description: pageDescription,
  alternates: {
    canonical: "/blogs/learn-german-in-nepali",
  },
  keywords: [
    "learn German in Nepali",
    "learn German in Nepal",
    "German language classes in Nepal",
    "A1 German language course in Nepal",
    "German language institute Nepal",
    "Goethe exam preparation Nepal",
    "German language levels",
    "study in Germany from Nepal",
  ],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    type: "article",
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

const levelRows = [
  ["A1", "Beginner", "Greetings, self-introduction, numbers, time, family, shopping, and daily routines"],
  ["A2", "Elementary", "Daily conversations, travel situations, short emails, and simple workplace communication"],
  ["B1", "Intermediate", "Longer conversations, opinions, formal letters, and independent communication"],
  ["B2", "Upper intermediate", "Complex topics, lectures, meetings, and professional writing"],
  ["C1", "Advanced", "Academic content, fluent communication, research writing, and professional confidence"],
  ["C2", "Proficiency", "Near-native understanding and natural academic or professional communication"],
];

const durationRows = [
  ["A1", "2 to 3 months"],
  ["A2", "2 to 3 months"],
  ["B1", "3 to 4 months"],
  ["B2", "3 to 4 months"],
  ["C1", "4 to 6 months"],
  ["C2", "Additional advanced study"],
];

const faqs = [
  {
    question: "How long does A1 German take?",
    answer:
      "Many students complete A1 in approximately 2 to 3 months, depending on course intensity, attendance, and daily practice.",
  },
  {
    question: "Can I learn German without any previous experience?",
    answer:
      "Yes. A1 is designed specifically for complete beginners, so you do not need any prior German knowledge.",
  },
  {
    question: "Which German level is required for studying in Germany?",
    answer:
      "Requirements vary by university and program. Some English-taught programs may not require German, while many German-taught programs expect higher German proficiency. Always check the specific admission requirements of your chosen institution.",
  },
  {
    question: "Is German useful for IT professionals?",
    answer:
      "Yes. German language skills can be valuable when working with German-speaking companies or pursuing opportunities in German-speaking countries.",
  },
  {
    question: "Is German harder than English?",
    answer:
      "German grammar has differences from English, but with regular practice, learners can make steady progress.",
  },
  {
    question: "Can I study German online?",
    answer:
      "Yes. Many institutes now offer online or blended German classes with live teaching, recordings, speaking practice, and guided assignments.",
  },
];

export default function LearnGermanInNepaliPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: pageTitle,
    description: pageDescription,
    datePublished: "2026-07-26",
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
      category="Learn German in Nepali"
      title={pageTitle}
      description="A clear beginner-friendly guide for Nepali learners who want to understand German levels, course options, exam preparation, career benefits, and how to start with confidence."
      publishedAt="July 26, 2026"
      readTime="10 min read"
      jsonLd={[articleJsonLd, faqJsonLd]}
    >
      <Lead>
        Learning German has become one of the smartest investments for students
        and professionals in Nepal. Whether your goal is to study in Germany,
        build a better career, migrate, or learn a valuable European language,
        German can open real opportunities.
      </Lead>

      <Callout title="What you will learn">
        <ul>
          <li>Why German is valuable for Nepali learners</li>
          <li>What A1 to C2 German levels mean</li>
          <li>How long each level usually takes</li>
          <li>Career opportunities after learning German</li>
          <li>How to prepare for the Goethe exam</li>
          <li>Common beginner mistakes and how to avoid them</li>
        </ul>
      </Callout>

      <Section title="Why Learn German?">
        <p>
          German is the most widely spoken native language in Europe and is used
          in Germany, Austria, Switzerland, Belgium, Luxembourg, and
          Liechtenstein. It is also an important language in education,
          research, engineering, healthcare, hospitality, tourism, and business.
        </p>
        <p>
          Germany is known for excellent universities, a strong economy, and a
          globally respected education system. For Nepali learners, German can
          support both academic and professional goals.
        </p>
      </Section>

      <Section title="Benefits of Learning German in Nepal">
        <p>
          Learning German offers benefits far beyond language skills. It can
          strengthen your study plans, improve your job readiness, and help you
          adapt more confidently in German-speaking environments.
        </p>
        <ul>
          <li>
            <strong>Study in Germany:</strong> German proficiency can strengthen
            applications and make everyday life easier after arrival.
          </li>
          <li>
            <strong>Better career opportunities:</strong> German can support
            careers in engineering, IT, healthcare, hospitality, tourism,
            translation, education, and international business.
          </li>
          <li>
            <strong>Global recognition:</strong> Recognized German certificates
            are accepted by many universities and employers internationally.
          </li>
          <li>
            <strong>Cultural understanding:</strong> German introduces learners
            to rich literature, philosophy, music, science, and European
            culture.
          </li>
        </ul>
      </Section>

      <Section title="Who Should Learn German?">
        <p>
          German is suitable for learners with different goals. You do not need
          previous German knowledge to begin at A1.
        </p>
        <ul>
          <li>Students planning higher education abroad</li>
          <li>Professionals seeking international careers</li>
          <li>Nurses and healthcare workers</li>
          <li>Engineers and IT professionals</li>
          <li>Business owners and hospitality professionals</li>
          <li>Travelers and language enthusiasts</li>
        </ul>
      </Section>

      <Section title="German Language Levels Explained">
        <p>
          German courses follow the Common European Framework of Reference for
          Languages, usually called CEFR. The levels move from A1 for beginners
          to C2 for near-native proficiency.
        </p>
        <SimpleTable
          headers={["Level", "Stage", "What you learn"]}
          rows={levelRows}
        />
      </Section>

      <Section title="How Long Does It Take to Learn German?">
        <p>
          The timeline depends on class frequency, self-study, speaking
          practice, and consistency. Regular revision and conversation practice
          can significantly improve progress.
        </p>
        <SimpleTable
          headers={["Level", "Typical learning time"]}
          rows={durationRows}
        />
      </Section>

      <Section title="What Will You Learn in an A1 German Course?">
        <p>
          A1 is where most learners begin. The goal is to help beginners
          communicate confidently in everyday situations.
        </p>
        <ul>
          <li>Alphabet and pronunciation</li>
          <li>Basic grammar and sentence formation</li>
          <li>Everyday vocabulary for family, food, travel, shopping, and time</li>
          <li>Listening, reading, writing, and speaking practice</li>
          <li>Simple conversations and self-introduction</li>
        </ul>
      </Section>

      <Section title="Is German Difficult for Nepali Students?">
        <p>
          German is different from Nepali and English, but it is absolutely
          learnable with consistent practice. Many Nepali students successfully
          achieve German proficiency every year.
        </p>
        <p>
          Success depends more on regular attendance, daily revision, speaking
          practice, listening practice, and vocabulary building than on previous
          language experience.
        </p>
      </Section>

      <Section title="Common Mistakes Beginners Make">
        <ul>
          <li>
            <strong>Memorizing vocabulary without using it:</strong> Use new
            words in conversations and short writing tasks.
          </li>
          <li>
            <strong>Ignoring pronunciation:</strong> Correct pronunciation
            improves listening and speaking from the beginning.
          </li>
          <li>
            <strong>Skipping grammar:</strong> Grammar gives you the structure
            needed to communicate accurately.
          </li>
          <li>
            <strong>Not speaking enough:</strong> Speaking regularly builds
            confidence and fluency.
          </li>
          <li>
            <strong>Practicing inconsistently:</strong> Studying a little every
            day is usually better than studying only once a week.
          </li>
        </ul>
      </Section>

      <Section title="Tips to Learn German Faster">
        <ol>
          <li>Practice every day, even if it is only for a short time.</li>
          <li>Listen to German audio regularly.</li>
          <li>Read simple German texts.</li>
          <li>Speak without fearing mistakes.</li>
          <li>Revise vocabulary frequently.</li>
          <li>Watch German videos with subtitles.</li>
          <li>Complete homework consistently.</li>
          <li>Join conversation sessions when available.</li>
        </ol>
      </Section>

      <Section title="How to Choose the Right German Institute in Nepal">
        <p>
          Before enrolling, check whether the course follows CEFR levels and
          what learning resources are included. A professional institute should
          offer structure, guidance, and enough speaking practice.
        </p>
        <ul>
          <li>Experienced instructors</li>
          <li>Structured curriculum</li>
          <li>Small class sizes</li>
          <li>Speaking-focused lessons</li>
          <li>Regular assessments and mock examinations</li>
          <li>Practice materials and student support</li>
        </ul>
      </Section>

      <Section title="Why Structured Learning Matters">
        <p>
          Learning from a structured curriculum helps students build a strong
          grammar foundation, develop speaking confidence, improve
          pronunciation, and prepare systematically for recognized examinations.
        </p>
        <p>
          A combination of classroom learning, guided assignments, and self-study
          generally produces the best results.
        </p>
      </Section>

      <BlogCta
        title="Start Your German Learning Journey"
        description="Start with A1, build consistent habits, and learn with a structured path that supports your study, career, and Germany goals."
        primaryHref="/courses"
        primaryLabel="Explore Courses"
      />

      <Section title="Frequently Asked Questions">
        <FaqList faqs={faqs} />
      </Section>

      <Section title="About Pass The Excellence">
        <p>
          Pass The Excellence helps students build practical German language
          skills through structured learning, interactive classes, and
          personalized guidance. The goal is to help learners gain confidence in
          speaking, listening, reading, and writing while preparing for future
          academic and professional opportunities.
        </p>
      </Section>
    </BlogArticle>
  );
}
