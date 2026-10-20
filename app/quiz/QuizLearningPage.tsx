import Link from "next/link";

import GermanQuiz from "@/components/shared/Quiz";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import JsonLd from "@/components/shared/JsonLd";
import { QUIZ_GUIDES } from "@/lib/data/quiz-guides";
import { QUIZZES } from "@/lib/data/quizzes";
import { faqJsonLd, quizJsonLd } from "@/lib/seo/json-ld";

/** Minutes allowed per quiz; shared by the header facts and the timer. */
const TIME_LIMIT_MINUTES = 30;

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

  const slug = path?.replace("/quiz/", "");
  const guide = slug ? QUIZ_GUIDES[slug] : undefined;
  const quizIndex = QUIZZES.findIndex((quiz) => quiz.slug === slug);
  const quiz = QUIZZES[quizIndex];
  // The next test of the same kind (A1 -> A2, Practice Set 1 -> 2), if any.
  const nextQuiz = quiz
    ? QUIZZES.slice(quizIndex + 1).find((entry) => entry.kind === quiz.kind)
    : undefined;
  // Sibling tests (other level tests, or other practice sets) for the
  // "More German tests" list, so no quiz relies on /quiz alone for links.
  const siblingQuizzes = quiz
    ? QUIZZES.filter((entry) => entry.kind === quiz.kind && entry.slug !== quiz.slug)
    : [];
  const strongScore = Math.ceil(questions.length * 0.75);
  const midScore = Math.ceil(questions.length * 0.5);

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
              {TIME_LIMIT_MINUTES} minutes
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
          <GermanQuiz questions={questions} quizTitle={quizTitle} timeLimit={TIME_LIMIT_MINUTES} />
        </div>

        {guide && quiz ? (
          <article className="quiz-reading-flow mx-auto mt-16 max-w-3xl">
            <section className="border-t border-stone-200 pt-10 dark:border-slate-800">
              <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
                What This Test Covers
              </h2>
              <p className="mt-4 text-[1.03rem] leading-8 text-stone-700 dark:text-slate-300">
                The {quizTitle} has {questions.length} multiple-choice questions
                and a {TIME_LIMIT_MINUTES}-minute time limit. It tests:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-700 dark:text-slate-300">
                {guide.covers.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </section>

            <section className="border-t border-stone-200 pt-10 dark:border-slate-800">
              <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
                Sample Questions with Answers
              </h2>
              <p className="mt-4 text-[1.03rem] leading-8 text-stone-700 dark:text-slate-300">
                These questions are taken from the test above, with the
                grammar rule behind each answer.
              </p>
              <ol className="mt-6 space-y-8">
                {guide.samples.map((sample) => {
                  const question = questions.find((q) => q.id === sample.id);
                  if (!question) return null;
                  return (
                    <li key={sample.id}>
                      <h3 className="text-lg font-semibold text-stone-950 dark:text-white">
                        {question.question}
                      </h3>
                      <p className="mt-2 text-sm text-stone-500 dark:text-slate-400">
                        Options: {question.options.join(" · ")}
                      </p>
                      <p className="mt-2 font-semibold text-stone-950 dark:text-white">
                        Answer: {question.options[question.correctAnswer]}
                      </p>
                      <p className="mt-1 leading-8 text-stone-700 dark:text-slate-300">
                        {sample.explanation}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </section>

            <section className="border-t border-stone-200 pt-10 dark:border-slate-800">
              <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
                What Your Score Means
              </h2>
              <ul className="mt-4 space-y-4 text-[1.03rem] leading-8 text-stone-700 dark:text-slate-300">
                <li>
                  <strong className="text-stone-950 dark:text-white">
                    {strongScore} or more correct:
                  </strong>{" "}
                  a solid hold on this material. Review the questions you
                  missed, then move on
                  {nextQuiz ? (
                    <>
                      {" "}to the{" "}
                      <Link href={`/quiz/${nextQuiz.slug}`} className="font-semibold text-brand hover:underline">
                        {nextQuiz.title}
                      </Link>
                    </>
                  ) : null}
                  .
                </li>
                <li>
                  <strong className="text-stone-950 dark:text-white">
                    {midScore} to {strongScore - 1} correct:
                  </strong>{" "}
                  the basics are there but some topics are weak. Group your
                  wrong answers by topic and revise those before retaking the
                  test.
                </li>
                <li>
                  <strong className="text-stone-950 dark:text-white">
                    Fewer than {midScore} correct:
                  </strong>{" "}
                  treat the result as a placement signal and work through the
                  level step by step, for example in our{" "}
                  <Link href={quiz.nextCourse.href} className="font-semibold text-brand hover:underline">
                    {quiz.nextCourse.label}
                  </Link>{" "}
                  or with the free{" "}
                  <Link href="/study" className="font-semibold text-brand hover:underline">
                    German study roadmap
                  </Link>
                  .
                </li>
              </ul>
            </section>
          </article>
        ) : null}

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

          {siblingQuizzes.length ? (
            <nav
              aria-labelledby="more-tests"
              className="border-t border-stone-200 pt-10 dark:border-slate-800"
            >
              <h2
                id="more-tests"
                className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white"
              >
                More German Tests
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {siblingQuizzes.map((entry) => (
                  <li key={entry.slug}>
                    <Link
                      href={`/quiz/${entry.slug}`}
                      className="font-semibold text-brand hover:underline"
                    >
                      {entry.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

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

