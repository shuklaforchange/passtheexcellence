import Link from "next/link";

import { LOCATION, SITE } from "@/lib/constants/site";
import { COURSES } from "@/lib/data/courses";
import { STUDENTS_TAUGHT } from "@/lib/data/stats";

/**
 * "At a glance" facts for the homepage.
 *
 * Written for extraction: AI assistants and search snippets quote short,
 * specific, self-contained statements, not marketing paragraphs. Every value
 * is read from the shared data files, so it cannot drift from the course
 * pages, the JSON-LD or /llms.txt. A server component: nothing interactive.
 */

const levelCourses = COURSES.filter((course) => course.priceAmount !== null);
const a1 = COURSES.find((course) => course.id === "A1");

const formatNpr = (amount: number) => `रु ${amount.toLocaleString("en-IN")}`;

const FACTS: { label: string; value: React.ReactNode }[] = [
  {
    label: "What we are",
    value: "An online German language institute",
  },
  {
    label: "Based in",
    value: `${LOCATION.streetAddress}, ${LOCATION.addressLocality}, ${LOCATION.countryName}`,
  },
  {
    label: "Levels",
    value: (
      <>
        {levelCourses.map((course) => course.id).join(", ")} (CEFR), plus{" "}
        personalised tutoring
      </>
    ),
  },
  {
    label: "Taught in",
    value: "Nepali, with German used for examples and practice",
  },
  {
    label: "Format",
    value: "Live online classes, six days a week, every session recorded. No physical classes.",
  },
  {
    label: "Fees (full course)",
    value: levelCourses
      .map((course) => `${course.id} ${formatNpr(course.priceAmount ?? 0)}`)
      .join(" · "),
  },
  {
    label: "Course length",
    value: levelCourses
      .map((course) => `${course.id} ${course.courseDuration}`)
      .join("; "),
  },
  {
    label: "Official exams",
    value: "Taken separately at Goethe, ÖSD or telc exam centres",
  },
  {
    label: "Students taught",
    value: `${STUDENTS_TAUGHT}+ since September 2024`,
  },
  {
    label: "Try before paying",
    value: (
      <>
        Free demo class and{" "}
        <Link href="/quiz" className="font-semibold text-brand hover:underline">
          free German level tests
        </Link>
      </>
    ),
  },
];

export default function KeyFacts() {
  return (
    <section
      className="relative w-full py-12 sm:py-16"
      aria-labelledby="key-facts-heading"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="key-facts-heading"
          className="text-center text-2xl font-bold sm:text-3xl md:text-4xl"
        >
          Online German Classes in Nepal at a Glance
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
          {SITE.legalName} is an online German language institute in{" "}
          {LOCATION.streetAddress}, {LOCATION.addressLocality}, teaching CEFR A1
          to B2 German in Nepali through live, recorded classes. A1 starts from{" "}
          {a1?.priceAmount ? formatNpr(a1.priceAmount) : "the price on our courses page"}.
        </p>

        <dl className="mt-8 grid gap-3 sm:grid-cols-2">
          {FACTS.map((fact) => (
            <div
              key={fact.label}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
              <dt className="text-sm font-semibold uppercase tracking-wide text-brand">
                {fact.label}
              </dt>
              <dd className="mt-1 text-gray-800 dark:text-gray-200">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
