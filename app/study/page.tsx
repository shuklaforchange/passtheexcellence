import Link from "next/link";
import { ArrowUpRight, BookOpen, CheckCircle2, GraduationCap } from "lucide-react";

const tests = [
  ["A1 German Level Test", "/quiz/a1-level-test", "Start here if you are new to German."],
  ["A2 German Level Test", "/quiz/a2-level-test", "Check everyday grammar and routine communication."],
  ["B1 German Level Test", "/quiz/b1-level-test", "Measure intermediate readiness for Ausbildung and daily life."],
  ["B2 German Level Test", "/quiz/b2-level-test", "Evaluate advanced grammar and study readiness."],
];

const studyBlocks = [
  {
    title: "A1 German Course Foundation",
    text:
      "A1 is where Nepali learners should build pronunciation, sentence order, articles, basic verbs, numbers, time, family vocabulary, and simple conversation. This level matters because every later mistake often comes from a weak A1 base.",
  },
  {
    title: "A2 Everyday Communication",
    text:
      "A2 helps you discuss routines, travel, health, appointments, shopping, and short written messages. Learners should practice connectors, perfect tense, separable verbs, and short email writing.",
  },
  {
    title: "B1 for Ausbildung and Independent German",
    text:
      "B1 is an important target for many Ausbildung pathways and practical life in Germany. It requires opinion-building, longer conversations, formal messages, and stronger listening comprehension.",
  },
  {
    title: "B2 and Beyond for Study in Germany",
    text:
      "B2 prepares learners for more academic and professional communication. Students planning German-taught programs should continue toward B2 or C1 depending on university requirements.",
  },
];

const habits = [
  "Study German for 20 to 30 minutes every day instead of cramming once a week.",
  "Learn every noun with its article: der, die, or das.",
  "Speak from the first week, even if your sentences are simple.",
  "Keep an error journal from quizzes and review it before each new attempt.",
  "Use listening practice daily so German pronunciation feels familiar.",
  "Write short sentences from your own life instead of only copying examples.",
];

export default function StudyPage() {
  return (
    <main className="min-h-screen bg-[#fbfaf8] pt-24 pb-20 text-stone-900 dark:bg-slate-950 dark:text-slate-100">
      <section className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 [font-family:var(--font-inter)]">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5227FF]">
            German Study Resources Nepal
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-stone-950 dark:text-white sm:text-6xl">
            Learn German in Nepal with a clear level-wise study plan.
          </h1>
          <p className="mt-5 text-lg leading-8 text-stone-600 dark:text-slate-300">
            Use this page as your German learning roadmap: understand what to
            study at A1, A2, B1, and B2, take free quizzes, and build habits
            that support Goethe exam preparation, Ausbildung, and study in
            Germany.
          </p>
        </header>

        <div className="mt-10 grid gap-4 border-y border-stone-200 py-6 dark:border-slate-800 sm:grid-cols-3">
          <div className="flex gap-3">
            <BookOpen className="mt-1 h-5 w-5 text-[#5227FF]" />
            <div>
              <h2 className="font-semibold text-stone-950 dark:text-white">
                Level roadmap
              </h2>
              <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-slate-300">
                Know what each German level should build.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <GraduationCap className="mt-1 h-5 w-5 text-[#5227FF]" />
            <div>
              <h2 className="font-semibold text-stone-950 dark:text-white">
                Germany goals
              </h2>
              <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-slate-300">
                Prepare for study, Ausbildung, and career pathways.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <CheckCircle2 className="mt-1 h-5 w-5 text-[#5227FF]" />
            <div>
              <h2 className="font-semibold text-stone-950 dark:text-white">
                Free quizzes
              </h2>
              <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-slate-300">
                Test your progress before choosing the next topic.
              </p>
            </div>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
            What to Study at Each German Level
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {studyBlocks.map((block) => (
              <article
                key={block.title}
                className="border-t border-stone-200 pt-5 dark:border-slate-800"
              >
                <h3 className="text-xl font-semibold text-stone-950 dark:text-white">
                  {block.title}
                </h3>
                <p className="mt-3 leading-8 text-stone-700 dark:text-slate-300">
                  {block.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-stone-200 pt-10 dark:border-slate-800">
          <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
            Test Yourself Before You Move Forward
          </h2>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-stone-600 dark:text-slate-300">
            A quiz should not replace learning, but it helps you avoid guessing
            your level. Take the test closest to your current stage, review your
            mistakes, and then revise the exact grammar or vocabulary area that
            caused the problem.
          </p>
          <div className="mt-6 divide-y divide-stone-200 dark:divide-slate-800">
            {tests.map(([title, href, text]) => (
              <Link
                key={href}
                href={href}
                className="group flex items-start justify-between gap-4 py-5"
              >
                <div>
                  <h3 className="text-xl font-semibold text-stone-950 group-hover:text-[#5227FF] dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600 dark:text-slate-300">
                    {text}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-stone-400 group-hover:text-[#5227FF]" />
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-stone-200 pt-10 dark:border-slate-800">
          <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
            Study Habits That Help Nepali Learners Improve Faster
          </h2>
          <ul className="mt-5 grid gap-3 text-stone-700 dark:text-slate-300 md:grid-cols-2">
            {habits.map((habit) => (
              <li key={habit} className="flex gap-3 leading-7">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#5227FF]" />
                <span>{habit}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 border-t border-stone-200 pt-10 dark:border-slate-800">
          <h2 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">
            Start with Structure, Not Random Materials
          </h2>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-stone-600 dark:text-slate-300">
            If your goal is to learn German in Nepal for study in Germany,
            Ausbildung, a dependent visa, or career growth, a structured course
            saves time. Start with A1, build speaking confidence early, and use
            quizzes to check whether your grammar is becoming practical.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/courses"
              className="inline-flex rounded-full bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5227FF] dark:bg-white dark:text-slate-950"
            >
              View German Courses
            </Link>
            <Link
              href="/quiz"
              className="inline-flex rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-800 transition-colors hover:border-[#5227FF] hover:text-[#5227FF] dark:border-slate-700 dark:text-slate-200"
            >
              Take Free Quizzes
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
