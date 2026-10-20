import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { blogPosts } from "@/app/blogs/blogPosts";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import JsonLd from "@/components/shared/JsonLd";
import { COURSE_LEVELS, courseForLevel, getCourseLevel } from "@/lib/data/course-levels";
import { courseJsonLd, faqJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

/**
 * One page per CEFR level.
 *
 * Structure is deliberately "citation-friendly": a one-sentence definition
 * directly under the H1, a facts table, bulleted outcomes, and a Q&A block.
 * That shape is what both featured snippets and LLM retrieval pull from — a
 * model quoting this page gets a self-contained, attributable sentence rather
 * than a paragraph of marketing prose it has to paraphrase.
 */

type PageProps = {
  params: Promise<{ level: string }>;
};

/**
 * The set of levels is fixed and known at build time, so any other slug is a
 * genuine 404. Without this, Next renders unknown params on demand and
 * /courses/anything returned 200 with an empty page — a soft 404, which wastes
 * crawl budget and can get indexed as thin content.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return COURSE_LEVELS.map((level) => ({ level: level.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { level: slug } = await params;
  const level = getCourseLevel(slug);
  if (!level) return {};

  return pageMetadata({
    path: `/courses/${level.slug}`,
    title: level.seoTitle,
    description: level.metaDescription,
    image: `/courses/${level.slug}/opengraph-image`,
  });
}

export default async function CourseLevelPage({ params }: PageProps) {
  const { level: slug } = await params;
  const level = getCourseLevel(slug);
  if (!level) notFound();

  const course = courseForLevel(level);
  const path = `/courses/${level.slug}`;

  const facts: [string, string][] = [
    ["CEFR level", level.code],
    ["Course fee", course.price],
    ["Course length", course.courseDuration],
    ["Class schedule", course.classDuration],
    ["Mode", "Online, live classes with recordings"],
    ["Language of instruction", "Nepali and English"],
    ["Prerequisite", level.prerequisite],
  ];

  return (
    <main className="min-h-screen bg-[#fbfaf8] pb-20 pt-24 text-stone-900 dark:bg-slate-950 dark:text-slate-100">
      <JsonLd data={[courseJsonLd(course), faqJsonLd(
        level.faqs.map((faq, index) => ({
          no: index + 1,
          question: faq.question,
          answer: faq.answer,
        }))
      )]} />

      <div className="mx-auto w-full max-w-3xl px-5 sm:px-6 lg:px-8">
        <Breadcrumbs
          trail={[
            { name: "Home", path: "/" },
            { name: "Courses", path: "/courses" },
            { name: `${level.code} German Course`, path },
          ]}
          className="mb-8"
        />

        <article>
          <header>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
              CEFR Level {level.code}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-stone-950 dark:text-white sm:text-5xl">
              {level.h1}
            </h1>

            {/* The quotable definition. Kept to one or two sentences, stated as
                fact, and placed immediately after the H1 so it is the first
                thing a snippet extractor or a retrieval model sees. */}
            <p className="mt-6 border-l-4 border-brand bg-white py-4 pl-5 pr-4 text-lg leading-8 text-stone-800 dark:bg-slate-900 dark:text-slate-200">
              {level.definition}
            </p>

            <p className="mt-6 text-lg leading-8 text-stone-600 dark:text-slate-300">
              {level.intro}
            </p>
          </header>

          <section aria-labelledby="facts" className="mt-12">
            <h2 id="facts" className="text-2xl font-semibold tracking-tight text-stone-950 dark:text-white">
              {level.code} course at a glance
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-[0.97rem]">
                <tbody>
                  {facts.map(([label, value]) => (
                    <tr key={label} className="border-b border-stone-200 dark:border-slate-800">
                      <th scope="row" className="py-3 pr-6 align-top font-semibold text-stone-950 dark:text-white">
                        {label}
                      </th>
                      <td className="py-3 text-stone-700 dark:text-slate-300">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="can-do" className="mt-12">
            <h2 id="can-do" className="text-2xl font-semibold tracking-tight text-stone-950 dark:text-white">
              What you can do after {level.code}
            </h2>
            <p className="mt-3 text-stone-600 dark:text-slate-300">
              These are the {level.code} outcomes described by the Common European
              Framework of Reference for Languages.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-700 dark:text-slate-300">
              {level.canDo.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="syllabus" className="mt-12">
            <h2 id="syllabus" className="text-2xl font-semibold tracking-tight text-stone-950 dark:text-white">
              {level.code} syllabus
            </h2>
            <div className="mt-4 space-y-5">
              {level.syllabus.map((item) => (
                <div key={item.topic}>
                  <h3 className="text-base font-semibold text-stone-950 dark:text-white">{item.topic}</h3>
                  <p className="mt-1 text-stone-700 dark:text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="suited" className="mt-12">
            <h2 id="suited" className="text-2xl font-semibold tracking-tight text-stone-950 dark:text-white">
              Who this level is for
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-700 dark:text-slate-300">
              {level.suitedTo.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 className="mt-8 text-lg font-semibold text-stone-950 dark:text-white">
              What {level.code} lets you apply for
            </h3>
            <p className="mt-2 leading-8 text-stone-700 dark:text-slate-300">
              {level.opensDoors}
            </p>
          </section>

          <section aria-labelledby="included" className="mt-12">
            <h2 id="included" className="text-2xl font-semibold tracking-tight text-stone-950 dark:text-white">
              What is included
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-700 dark:text-slate-300">
              {course.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="faq" className="mt-12 border-t border-stone-200 pt-10 dark:border-slate-800">
            <h2 id="faq" className="text-2xl font-semibold tracking-tight text-stone-950 dark:text-white">
              {level.code} German: frequently asked questions
            </h2>
            <div className="mt-4 divide-y divide-stone-200 dark:divide-slate-800">
              {level.faqs.map((faq) => (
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

          <section
            aria-labelledby="cta"
            className="mt-12 rounded-2xl border border-stone-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 id="cta" className="text-2xl font-semibold tracking-tight text-stone-950 dark:text-white">
              Join the next {level.code} batch
            </h2>
            <p className="mt-3 leading-8 text-stone-600 dark:text-slate-300">
              Sit in on a free demo class first. If the teaching suits you, enrol
              and pay afterwards — not before.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/enroll"
                className="inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Enroll in {level.code}
              </Link>
              <Link
                href={`/quiz/${level.code.toLowerCase()}-level-test`}
                className="inline-flex rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand dark:border-slate-700"
              >
                Take the free {level.code} level test
              </Link>
            </div>
          </section>

          {/* Contextual internal links. Each points somewhere a reader at this
              level would genuinely go next, which is also what makes the link
              worth anything to a crawler. */}
          <nav aria-labelledby="related" className="mt-12 border-t border-stone-200 pt-10 dark:border-slate-800">
            <h2 id="related" className="text-xl font-semibold tracking-tight text-stone-950 dark:text-white">
              Related pages
            </h2>
            <ul className="mt-4 space-y-2">
              {COURSE_LEVELS.filter((other) => other.slug !== level.slug).map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/courses/${other.slug}`}
                    className="text-brand underline underline-offset-4"
                  >
                    {other.h1}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`/quiz/${level.code.toLowerCase()}-level-test`}
                  className="text-brand underline underline-offset-4"
                >
                  Free {level.code} German level test
                </Link>
              </li>
              {level.relatedPosts.map((slug) => {
                const post = blogPosts.find((entry) => entry.slug === slug);
                return post ? (
                  <li key={slug}>
                    <Link href={`/blogs/${slug}`} className="text-brand underline underline-offset-4">
                      {post.title}
                    </Link>
                  </li>
                ) : null;
              })}
              <li>
                <Link href="/study" className="text-brand underline underline-offset-4">
                  German study roadmap for A1 to B2
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-brand underline underline-offset-4">
                  All German courses and fees
                </Link>
              </li>
            </ul>
          </nav>
        </article>
      </div>
    </main>
  );
}
