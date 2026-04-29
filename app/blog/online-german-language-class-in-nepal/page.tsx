import type { Metadata } from "next";
import Link from "next/link";

const pageUrl =
  "https://www.passtheexcellence.com/blog/online-german-language-class-in-nepal";
const pageTitle =
  "Online German Language Classes in Nepal 2025 - The Complete Guide";
const pageDescription =
  "Everything Nepali learners need to know about online German language classes in Nepal: CEFR levels, costs, syllabus, institute comparison, and practical study tips.";

export const metadata: Metadata = {
  title: `${pageTitle} | Pass The Excellence Blog`,
  description: pageDescription,
  alternates: {
    canonical: "/blog/online-german-language-class-in-nepal",
  },
  keywords: [
    "online German language classes in Nepal",
    "learn German in Nepali",
    "German language class in Nepal",
    "best German classes Kathmandu",
    "German course Nepal",
    "German A1 A2 B1 Nepal",
    "Ausbildung German Nepal",
    "Pass The Excellence",
  ],
  openGraph: {
    type: "article",
    title: `${pageTitle} | Pass The Excellence Blog`,
    description: pageDescription,
    url: pageUrl,
    siteName: "Pass The Excellence",
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Pass The Excellence Blog`,
    description: pageDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

type TocItem = { id: string; label: string };

const tocItems: TocItem[] = [
  { id: "why-german", label: "Why Learn German in Nepal?" },
  { id: "cefr-levels", label: "Understanding German Levels (A1 to B2)" },
  { id: "online-vs-physical", label: "Online vs Physical Classes in Nepal" },
  { id: "what-to-look-for", label: "What to Look for in a Good German Class" },
  {
    id: "pass-the-excellence",
    label: "Pass The Excellence and Its Learning Model",
  },
  { id: "course-details", label: "Course Details, Fees and Syllabus" },
  { id: "comparison", label: "How It Compares to Other Institutes" },
  { id: "tips", label: "Tips to Learn German Faster in Nepal" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const keyBenefits = [
  "Tuition-friendly public university pathways in Germany",
  "Ausbildung routes with monthly stipend potential",
  "Broader career access across German-speaking regions",
  "Growing Nepali learner ecosystem and peer support",
  "Clear exam milestones from A1 to B1/B2",
];

const courseCards = [
  {
    level: "A1",
    name: "Blended Intensive Course",
    fee: "NPR 4,000",
    duration: "1.5 months",
    schedule: "1 hour/day, 6 days/week",
    focus: "Absolute beginners and Goethe A1 preparation",
    featured: true,
  },
  {
    level: "A2",
    name: "Blended Intensive Course",
    fee: "NPR 6,000",
    duration: "2 months",
    schedule: "1.5 hours/day, 6 days/week",
    focus: "Grammar expansion and practical communication",
    featured: false,
  },
  {
    level: "B1",
    name: "Blended Intensive Course",
    fee: "NPR 8,000",
    duration: "2 months",
    schedule: "1.5 hours/day, 6 days/week",
    focus: "Intermediate readiness for Ausbildung pathways",
    featured: false,
  },
  {
    level: "1:1",
    name: "Personalized Tutoring",
    fee: "Custom",
    duration: "Flexible",
    schedule: "Custom schedule",
    focus: "Goal-specific training across levels",
    featured: false,
  },
];

const faqs = [
  {
    question: "Can I learn German completely online in Nepal?",
    answer:
      "Yes. With a certified instructor, CEFR-aligned curriculum, and interactive live classes, online German learning can be highly effective for learners across Nepal.",
  },
  {
    question: "What is the cost of online German classes in Nepal?",
    answer:
      "Fees vary by institute and format. A practical benchmark for blended online pathways can range from entry-level affordability to premium rates depending on level and support.",
  },
  {
    question: "Which level is required for Ausbildung in Germany?",
    answer:
      "Most Ausbildung pathways expect at least B1 German proficiency, while some professions may require B2 depending on field and employer expectations.",
  },
  {
    question: "How long does A1 usually take?",
    answer:
      "In intensive formats, A1 can often be completed in around 6 to 8 weeks, depending on attendance consistency and guided practice quality.",
  },
  {
    question: "How should I choose the right German institute in Nepal?",
    answer:
      "Prioritize CEFR structure, instructor quality, speaking practice, exam-focused guidance, recording support for missed classes, and transparent fee communication.",
  },
];

export default function OnlineGermanLanguageClassInNepalPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: pageTitle,
    description: pageDescription,
    datePublished: "2025-04-01",
    dateModified: "2026-04-15",
    author: {
      "@type": "Organization",
      name: "Pass The Excellence",
    },
    publisher: {
      "@type": "Organization",
      name: "Pass The Excellence",
      url: "https://www.passtheexcellence.com",
    },
    mainEntityOfPage: pageUrl,
    keywords: [
      "online German language classes in Nepal",
      "learn German in Nepali",
      "German language class in Nepal",
      "best German classes Kathmandu",
    ],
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
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-20 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="border-y border-emerald-900/30 bg-emerald-950 text-emerald-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-2 text-center text-xs sm:text-sm">
          Nepal&apos;s affordable online German classes. Start from beginner to
          exam-ready levels.
        </div>
      </section>

      <article className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 mt-8">
        <header className="rounded-3xl border border-emerald-900/20 bg-linear-to-br from-emerald-950 via-emerald-900 to-slate-900 p-6 sm:p-10 shadow-2xl">
          <p className="inline-flex rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-slate-900">
            Complete Guide 2025
          </p>

          <h1 className="mt-4 max-w-4xl text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-white">
            Online German Language Classes in Nepal
            <span className="block text-amber-300 italic font-semibold mt-1">
              Everything You Need to Know
            </span>
          </h1>

          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-emerald-100/90">
            A practical, detailed guide for Nepali learners exploring online
            German education. Understand levels, costs, syllabus quality,
            institute comparison, and smarter preparation strategy before you
            enroll.
          </p>

          <div className="mt-6 flex flex-wrap gap-2 text-xs sm:text-sm text-emerald-100/90">
            <span className="rounded-full border border-emerald-300/30 px-3 py-1">
              Written for Nepali learners
            </span>
            <span className="rounded-full border border-emerald-300/30 px-3 py-1">
              Approx. 12 min read
            </span>
            <span className="rounded-full border border-emerald-300/30 px-3 py-1">
              Updated April 2026
            </span>
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-6 mt-8">
          <aside className="lg:col-span-4">
            <nav className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-amber-50 dark:bg-slate-900 p-5 sm:p-6 shadow-sm lg:sticky lg:top-24">
              <h2 className="text-sm font-bold uppercase tracking-wide text-emerald-900 dark:text-amber-300">
                In This Guide
              </h2>
              <ol className="mt-3 space-y-2 list-decimal pl-5 text-sm text-slate-700 dark:text-slate-300">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <section className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                Germany has become one of the fastest-growing destinations for
                Nepali students and professionals. The key requirement is no
                longer optional: structured German proficiency. The good news is
                that high-quality online classes have made access far easier
                beyond Kathmandu.
              </p>
              <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                This page converts your complete source guide into a clean,
                practical Next.js article so readers get real value before
                making enrollment decisions.
              </p>
            </div>

            <section
              id="why-german"
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                1. Why Learn German in Nepal? The Opportunity Is Real
              </h2>
              <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                Germany combines academic quality, practical training pathways,
                and stronger employability outcomes. Compared to many high-cost
                destinations, the financial pathway can be significantly more
                manageable for Nepali families.
              </p>
              <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                Beyond study, German creates access to vocational routes,
                real-world integration, and broader mobility in German-speaking
                regions. For many learners, this is a long-term life decision,
                not just a language hobby.
              </p>

              <div className="mt-6 rounded-xl border border-emerald-800/20 bg-emerald-50 dark:bg-emerald-950/30 p-5">
                <h3 className="text-lg font-semibold text-emerald-900 dark:text-emerald-300">
                  Why Germany Attracts Nepali Learners
                </h3>
                <ul className="mt-3 list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300">
                  {keyBenefits.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <blockquote className="mt-6 border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-950/20 p-4 italic text-slate-800 dark:text-slate-200">
                Germany offers a strong balance of affordability, education
                quality, and career pathways, and German language proficiency is
                the key that unlocks all three.
              </blockquote>
            </section>

            <section
              id="cefr-levels"
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                2. Understanding German Levels: A1 to B2 and Beyond
              </h2>
              <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                CEFR levels define German progression from beginner to advanced.
                Most Nepali learners target A1 to B1 first, then B2 depending on
                university or profession requirements.
              </p>
              <div className="mt-5 grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 bg-slate-50 dark:bg-slate-800/40">
                  <h3 className="font-semibold text-slate-900 dark:text-white">A1 - Beginner</h3>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    Basic introductions, everyday phrases, foundational grammar,
                    and early speaking confidence.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 bg-slate-50 dark:bg-slate-800/40">
                  <h3 className="font-semibold text-slate-900 dark:text-white">A2 - Elementary</h3>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    Routine communication, expanded vocabulary, past forms,
                    practical conversation in common contexts.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 bg-slate-50 dark:bg-slate-800/40">
                  <h3 className="font-semibold text-slate-900 dark:text-white">B1 - Intermediate</h3>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    A core milestone for many Ausbildung pathways and everyday
                    independent communication.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 bg-slate-50 dark:bg-slate-800/40">
                  <h3 className="font-semibold text-slate-900 dark:text-white">B2 - Upper Intermediate</h3>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    More fluent expression, complex text comprehension, and
                    stronger readiness for advanced study contexts.
                  </p>
                </div>
              </div>
            </section>

            <section
              id="online-vs-physical"
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                3. Online vs Physical German Classes in Nepal
              </h2>
              <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                Online classes have removed major geography barriers for learners
                outside Kathmandu. Quality now depends more on instructor,
                curriculum, and class design than location.
              </p>

              <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="min-w-full text-sm">
                  <thead className="bg-emerald-900 text-emerald-50">
                    <tr>
                      <th className="text-left px-4 py-3 font-semibold">Factor</th>
                      <th className="text-left px-4 py-3 font-semibold">Physical</th>
                      <th className="text-left px-4 py-3 font-semibold">Online</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-slate-900">
                    <tr className="border-t border-slate-200 dark:border-slate-800">
                      <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Location</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Mostly Kathmandu-based</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Accessible nationwide</td>
                    </tr>
                    <tr className="border-t border-slate-200 dark:border-slate-800">
                      <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Flexibility</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Fixed schedule</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Recordings and recovery options</td>
                    </tr>
                    <tr className="border-t border-slate-200 dark:border-slate-800">
                      <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Time Cost</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Commute required</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">No commute overhead</td>
                    </tr>
                    <tr className="border-t border-slate-200 dark:border-slate-800">
                      <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Quality Driver</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Institute-dependent</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Institute-dependent</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section
              id="what-to-look-for"
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                4. What to Look for in a Good German Class
              </h2>
              <ul className="mt-4 list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300 leading-relaxed">
                <li>CEFR-aligned progression from A1 onward</li>
                <li>Qualified instructors with teaching methodology</li>
                <li>Exam preparation roadmap (Goethe, TELC, or OSD)</li>
                <li>Speaking practice integrated into every week</li>
                <li>Recorded sessions and doubt-clearing support</li>
                <li>Transparent fee model and clear deliverables</li>
              </ul>
            </section>

            <section
              id="pass-the-excellence"
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                5. Pass The Excellence: Affordability with Structured Delivery
              </h2>
              <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                This model focuses on blended intensive learning, interactive
                sessions, and practical support for Nepali learners targeting
                academic or vocational pathways in Germany.
              </p>

              <div className="mt-5 space-y-3">
                <blockquote className="rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 p-4 italic text-slate-700 dark:text-slate-300">
                  "Interactive classes, practical explanations, and clear
                  guidance made the learning process much smoother than expected."
                </blockquote>
                <blockquote className="rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 p-4 italic text-slate-700 dark:text-slate-300">
                  "Recorded sessions and flexible recovery support were very
                  useful for maintaining consistency."
                </blockquote>
              </div>
            </section>

            <section
              id="course-details"
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                6. Course Details, Fees and Syllabus Structure
              </h2>
              <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                The blended intensive format combines live classes, structured
                assignments, session recordings, and community support.
              </p>

              <div className="mt-5 grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {courseCards.map((course) => (
                  <div
                    key={`${course.level}-${course.name}`}
                    className={`rounded-xl border p-4 ${
                      course.featured
                        ? "border-amber-400 bg-amber-50 dark:bg-amber-950/20"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    }`}
                  >
                    {course.featured ? (
                      <p className="text-[11px] font-bold tracking-wide uppercase text-amber-700 dark:text-amber-300">
                        Most Popular
                      </p>
                    ) : null}
                    <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                      {course.level}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {course.name}
                    </p>
                    <p className="mt-3 text-2xl font-bold text-amber-600 dark:text-amber-400">
                      {course.fee}
                    </p>
                    <ul className="mt-3 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                      <li>{course.duration}</li>
                      <li>{course.schedule}</li>
                      <li>{course.focus}</li>
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-slate-900 dark:text-slate-100">A1 syllabus:</strong>{" "}
                  introductions, everyday communication, sentence foundations,
                  core verb patterns, and essential grammar.
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-slate-100">A2 syllabus:</strong>{" "}
                  expanded vocabulary, modal usage, real-life dialogues, past
                  tense usage, and practical comprehension.
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-slate-100">B1 syllabus:</strong>{" "}
                  complex sentence control, opinion-building, listening and
                  writing readiness, and exam-oriented communication tasks.
                </p>
              </div>
            </section>

            <section
              id="comparison"
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                7. Comparison with Other German Learning Options
              </h2>
              <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                Learners should compare more than brand visibility. Evaluate
                delivery model, progress support, affordability, and consistency
                of teaching outcomes.
              </p>

              <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-900 text-slate-100">
                    <tr>
                      <th className="text-left px-4 py-3 font-semibold">Institute</th>
                      <th className="text-left px-4 py-3 font-semibold">Mode</th>
                      <th className="text-left px-4 py-3 font-semibold">A1 Fee (approx.)</th>
                      <th className="text-left px-4 py-3 font-semibold">Recorded Sessions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-slate-900">
                    <tr className="border-t border-slate-200 dark:border-slate-800 bg-amber-50/70 dark:bg-amber-950/10">
                      <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Pass The Excellence</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Online / Blended</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">NPR 4,000</td>
                      <td className="px-4 py-3 text-emerald-700 dark:text-emerald-300">Available</td>
                    </tr>
                    <tr className="border-t border-slate-200 dark:border-slate-800">
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">German Exam Nepal</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Physical / Online</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">NPR 14,500+</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Varies</td>
                    </tr>
                    <tr className="border-t border-slate-200 dark:border-slate-800">
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Logik Sprachzentrum</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Physical</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Not publicly listed</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Limited</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section
              id="tips"
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                8. Tips to Learn German Faster as a Nepali Learner
              </h2>
              <ol className="mt-4 list-decimal pl-5 space-y-3 text-slate-700 dark:text-slate-300 leading-relaxed">
                <li>Learn nouns with articles from day one.</li>
                <li>Start speaking early instead of waiting for perfection.</li>
                <li>Use German listening content with gradual subtitle shift.</li>
                <li>Apply spaced repetition for daily vocabulary retention.</li>
                <li>Treat grammar as a system, not a burden.</li>
                <li>Set level-wise deadlines and measurable weekly goals.</li>
              </ol>
            </section>

            <section className="rounded-2xl bg-linear-to-r from-emerald-950 to-slate-900 p-6 sm:p-8 text-white shadow-lg">
              <h2 className="text-2xl font-bold text-amber-300">
                Ready to Start Your German Journey?
              </h2>
              <p className="mt-2 text-emerald-100/90 max-w-2xl leading-relaxed">
                Join structured online classes with guided progression and exam
                readiness support.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/enroll"
                  className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-amber-300 transition-colors"
                >
                  Enroll Now
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  View Courses
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Contact Team
                </Link>
              </div>
            </section>

            <section
              id="faq"
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                9. Frequently Asked Questions
              </h2>
              <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                {faqs.map((faq) => (
                  <div key={faq.question} className="py-4">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-slate-700 dark:text-slate-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                A Final Word
              </h2>
              <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                Germany is increasingly achievable for Nepali students, but the
                bridge remains language readiness. Start with the right level,
                practice consistently, and follow a structured roadmap.
              </p>
              <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                One clear step at a time leads to long-term outcomes. Viel Erfolg.
              </p>
            </section>
          </section>
        </div>

        <footer className="mt-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-4 sm:p-6 text-sm text-slate-600 dark:text-slate-400 text-center">
          Published by Pass The Excellence | New Baneshwor, Kathmandu | 
          passtheexcellence75@gmail.com | +977-9808699330
        </footer>
      </article>
    </main>
  );
}
