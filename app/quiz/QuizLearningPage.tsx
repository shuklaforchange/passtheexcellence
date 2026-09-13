import Link from "next/link";

import GermanQuiz from "@/components/shared/Quiz";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import JsonLd from "@/components/shared/JsonLd";
import { faqJsonLd, quizJsonLd } from "@/lib/seo/json-ld";

type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  level: string;
};

type TextSection = {
  title: string;
  body: string;
  items?: string[];
};

type Faq = {
  question: string;
  answer: string;
};

type QuizLearningPageProps = {
  quizTitle: string;
  eyebrow: string;
  title: string;
  description: string;
  questions: Question[];
  focus: string;
  level: string;
  sections: TextSection[];
  faqs: Faq[];
  ctaTitle?: string;
  ctaDescription?: string;
  /**
   * Route path for this quiz, e.g. "/quiz/a1-level-test". Used to build the
   * canonical URL inside the Quiz and BreadcrumbList structured data.
   */
  path?: string;
};

export function QuizLearningPage({
  quizTitle,
  eyebrow,
  title,
  description,
  questions,
  focus,
  level,
  sections,
  faqs,
  ctaTitle = "Build German with a clear study path",
  ctaDescription = "Use your quiz result as a diagnostic, then improve with structured German classes, guided practice, and level-wise revision.",
  path,
}: QuizLearningPageProps) {
  // Every level test renders through this component, so emitting the schema
  // here gives all ten quiz routes rich-result coverage at once.
  const structuredData = [
    faqJsonLd(
      faqs.map((faq, index) => ({
        no: index + 1,
        question: faq.question,
        answer: faq.answer,
      }))
    ),
    ...(path
      ? [
          quizJsonLd({
            name: quizTitle,
            description,
            path,
            level,
            questionCount: questions.length,
          }),
        ]
      : []),
  ];

  const trail = path
    ? [
        { name: "Home", path: "/" },
        { name: "German Level Tests", path: "/quiz" },
        { name: title, path },
      ]
    : [];

  return (
    <main className="min-h-screen bg-[#fbfaf8] pt-24 pb-20 text-stone-900 dark:bg-slate-950 dark:text-slate-100">
      <JsonLd data={structuredData} />
      <section className="mx-auto w-full max-w-5xl px-5 sm:px-6 lg:px-8 [font-family:var(--font-inter)]">
        <Breadcrumbs trail={trail} className="mb-8" />

        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-stone-950 dark:text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-stone-600 dark:text-slate-300">
            {description}
          </p>
        </header>

        <div className="mt-8 grid gap-3 border-y border-stone-200 py-5 text-sm text-stone-600 dark:border-slate-800 dark:text-slate-300 sm:grid-cols-3">
          <p>
            <span className="block font-semibold text-stone-950 dark:text-white">
              {questions.length} questions
            </span>
            Timed multiple-choice test
          </p>
          <p>
            <span className="block font-semibold text-stone-950 dark:text-white">
              30 minutes
            </span>
            Practical exam rhythm
          </p>
          <p>
            <span className="block font-semibold text-stone-950 dark:text-white">
              {level}
            </span>
            Main focus: {focus}
          </p>
        </div>

        <div className="mt-8">
          <GermanQuiz questions={questions} quizTitle={quizTitle} timeLimit={30} />
        </div>

        <article className="quiz-reading-flow mx-auto mt-16 max-w-3xl">
          {sections.map((section) => (
            <section
              key={section.title}
              className="border-t border-stone-200 pt-10 dark:border-slate-800"
            >
              <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
                {section.title}
              </h2>
              <p className="mt-4 text-[1.03rem] leading-8 text-stone-700 dark:text-slate-300">
                {section.body}
              </p>
              {section.items ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-700 dark:text-slate-300">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section className="border-t border-stone-200 pt-10 dark:border-slate-800">
            <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 divide-y divide-stone-200 dark:divide-slate-800">
              {faqs.map((faq) => (
                <div key={faq.question} className="py-5">
                  <h3 className="text-lg font-semibold text-stone-950 dark:text-white">
                    {faq.question}
                  </h3>
                  <p className="mt-2 leading-8 text-stone-700 dark:text-slate-300">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-stone-200 pt-10 dark:border-slate-800">
            <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
              {ctaTitle}
            </h2>
            <p className="mt-3 text-lg leading-8 text-stone-600 dark:text-slate-300">
              {ctaDescription}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/courses"
                className="inline-flex rounded-full bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand dark:bg-white dark:text-slate-950"
              >
                View German Courses
              </Link>
              <Link
                href="/study"
                className="inline-flex rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-800 transition-colors hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200"
              >
                More Study Resources
              </Link>
            </div>
          </section>
        </article>
      </section>
    </main>
  );
}

