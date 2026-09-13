import Link from "next/link";
import { ArrowUpRight, Clock, Layers, Target } from "lucide-react";

import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

const levelTests = [
  {
    title: "A1 German Level Test",
    href: "/quiz/a1-level-test",
    level: "Beginner",
    description:
      "Check your foundation before starting or completing an A1 German language course in Nepal.",
  },
  {
    title: "A2 German Level Test",
    href: "/quiz/a2-level-test",
    level: "Elementary",
    description:
      "Measure everyday communication, sentence order, connectors, and practical grammar.",
  },
  {
    title: "B1 German Level Test",
    href: "/quiz/b1-level-test",
    level: "Intermediate",
    description:
      "Test independent German skills useful for Ausbildung preparation and stronger daily life communication.",
  },
  {
    title: "B2 German Level Test",
    href: "/quiz/b2-level-test",
    level: "Upper Intermediate",
    description:
      "Evaluate advanced grammar, argument structure, formal usage, and C1 readiness.",
  },
  {
    title: "C1 German Level Test",
    href: "/quiz/c1-level-quiz",
    level: "Advanced",
    description:
      "Challenge your academic and professional German with precision-focused questions.",
  },
  {
    title: "C2 German Level Test",
    href: "/quiz/c2-level-test",
    level: "Proficiency",
    description:
      "Test near-native German nuance, high-register vocabulary, and expert-level interpretation.",
  },
];

const practiceSets = [
  {
    title: "Practice Set 1",
    href: "/quiz/practice-set-1",
    description: "A broad mixed-level diagnostic for learners unsure where to focus.",
  },
  {
    title: "Practice Set 2",
    href: "/quiz/practice-set-2",
    description: "Timed practice for grammar consistency and sentence logic.",
  },
  {
    title: "Practice Set 3",
    href: "/quiz/practice-set-3",
    description: "Retention-focused practice for core A-level grammar control.",
  },
  {
    title: "Practice Set 4",
    href: "/quiz/practice-set-4",
    description: "A final mixed readiness check before focused level revision.",
  },
];

export default function QuizPage() {
  return (
    <main className="min-h-screen bg-[#fbfaf8] pt-24 pb-20 text-stone-900 dark:bg-slate-950 dark:text-slate-100">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "German Level Tests", path: "/quiz" },
        ])}
      />
      <section className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 [font-family:var(--font-inter)]">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            German Quizzes and Level Tests
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-stone-950 dark:text-white sm:text-6xl">
            Free German level tests for learners in Nepal.
          </h1>
          <p className="mt-5 text-lg leading-8 text-stone-600 dark:text-slate-300">
            Use these German quizzes to check A1, A2, B1, B2, C1, and C2
            readiness, identify weak grammar areas, and choose the right next
            step for learning German in Nepal.
          </p>
        </header>

        <div className="mt-10 grid gap-4 border-y border-stone-200 py-6 dark:border-slate-800 sm:grid-cols-3">
          <div className="flex gap-3">
            <Target className="mt-1 h-5 w-5 text-brand" />
            <div>
              <h2 className="font-semibold text-stone-950 dark:text-white">
                Level-specific
              </h2>
              <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-slate-300">
                Pick one CEFR level or start with mixed practice.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Clock className="mt-1 h-5 w-5 text-brand" />
            <div>
              <h2 className="font-semibold text-stone-950 dark:text-white">
                30-minute tests
              </h2>
              <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-slate-300">
                Practice with realistic time pressure.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Layers className="mt-1 h-5 w-5 text-brand" />
            <div>
              <h2 className="font-semibold text-stone-950 dark:text-white">
                Revision-focused
              </h2>
              <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-slate-300">
                Use scores to plan targeted grammar review.
              </p>
            </div>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
            Choose a German Level Test
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {levelTests.map((test) => (
              <Link
                key={test.href}
                href={test.href}
                className="group border-t border-stone-200 pt-5 transition-colors hover:border-brand dark:border-slate-800"
              >
                <p className="text-sm font-medium text-brand">{test.level}</p>
                <h3 className="mt-2 text-xl font-semibold text-stone-950 group-hover:text-brand dark:text-white">
                  {test.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600 dark:text-slate-300">
                  {test.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-stone-950 dark:text-white">
                  Start test <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-stone-200 pt-10 dark:border-slate-800">
          <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
            Mixed German Practice Sets
          </h2>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-stone-600 dark:text-slate-300">
            Mixed practice is useful when you have studied German before but are
            unsure which level is weak. These sets combine grammar, vocabulary,
            and sentence logic from different CEFR stages.
          </p>
          <div className="mt-6 divide-y divide-stone-200 dark:divide-slate-800">
            {practiceSets.map((set) => (
              <Link
                key={set.href}
                href={set.href}
                className="group flex items-start justify-between gap-4 py-5"
              >
                <div>
                  <h3 className="text-xl font-semibold text-stone-950 group-hover:text-brand dark:text-white">
                    {set.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600 dark:text-slate-300">
                    {set.description}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-stone-400 group-hover:text-brand" />
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-stone-200 pt-10 dark:border-slate-800">
          <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
            How to Use These Tests for Better Ranking and Real Learning
          </h2>
          <div className="mt-5 space-y-5 text-[1.03rem] leading-8 text-stone-700 dark:text-slate-300">
            <p>
              If you want to learn German in Nepal, do not treat a quiz score as
              a final label. Treat it as a map. A low A1 score means you need
              basic sentence structure, pronunciation, articles, and daily
              vocabulary. A weak B1 score usually means you need more
              connectors, case control, and practical speaking practice.
            </p>
            <p>
              For A1 German language course preparation, start with the A1 test,
              revise every wrong answer, then retake it after one week. For
              Ausbildung or study in Germany, continue toward B1 and B2 because
              real success depends on communication, not only passing a quiz.
            </p>
          </div>
        </section>
      </section>
    </main>
  );
}
