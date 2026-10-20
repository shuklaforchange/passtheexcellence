/**
 * Registry of every quiz route.
 *
 * The /quiz index, the sitemap and each quiz page's "what next" links all read
 * from here, so adding a quiz means adding one entry instead of editing three
 * hand-maintained lists that drift apart.
 */

export type QuizEntry = {
  /** URL segment under /quiz. */
  slug: string;
  title: string;
  kind: "level" | "practice";
  /** Short CEFR band label shown on the index cards. */
  levelLabel?: string;
  description: string;
  /** Brand-free <title>; pageMetadata appends the brand. */
  seoTitle: string;
  metaDescription: string;
  /**
   * Course page to recommend after the test. C1/C2 and the mixed practice
   * sets have no matching course, so they point at the catalogue.
   */
  nextCourse: { href: string; label: string };
  /**
   * Date the page's content last changed meaningfully (YYYY-MM-DD). Feeds the
   * sitemap's lastmod; bump it when the questions or copy change.
   */
  lastModified: string;
};

const ALL_COURSES = { href: "/courses", label: "German courses A1 to B2" };

export const QUIZZES: readonly QuizEntry[] = [
  {
    slug: "a1-level-test",
    title: "A1 German Level Test",
    kind: "level",
    levelLabel: "Beginner",
    description:
      "Check your foundation before starting or completing an A1 German language course in Nepal.",
    seoTitle: "A1 German Level Test (Free, Timed)",
    metaDescription:
      "Check your beginner German skills with our A1 level test. Practice essential vocabulary, sentence structure, and daily-use grammar in a timed quiz format.",
    nextCourse: { href: "/courses/a1-german-course", label: "A1 German course in Nepal" },
    lastModified: "2026-10-20",
  },
  {
    slug: "a2-level-test",
    title: "A2 German Level Test",
    kind: "level",
    levelLabel: "Elementary",
    description:
      "Measure everyday communication, sentence order, connectors, and practical grammar.",
    seoTitle: "A2 German Level Test (Free, Timed)",
    metaDescription:
      "Measure your A2 German progress with a free timed quiz covering practical grammar, comprehension, and exam-style multiple-choice questions.",
    nextCourse: { href: "/courses/a2-german-course", label: "A2 German course in Nepal" },
    lastModified: "2026-10-20",
  },
  {
    slug: "b1-level-test",
    title: "B1 German Level Test",
    kind: "level",
    levelLabel: "Intermediate",
    description:
      "Test independent German skills useful for Ausbildung preparation and stronger daily life communication.",
    seoTitle: "B1 German Level Test (Free, Timed)",
    metaDescription:
      "Take our B1 German test to assess intermediate grammar, reading logic, and sentence transformation skills with timed, exam-like questions.",
    nextCourse: { href: "/courses/b1-german-course", label: "B1 German course in Nepal" },
    lastModified: "2026-10-20",
  },
  {
    slug: "b2-level-test",
    title: "B2 German Level Test",
    kind: "level",
    levelLabel: "Upper Intermediate",
    description:
      "Evaluate advanced grammar, argument structure, formal usage, and C1 readiness.",
    seoTitle: "B2 German Level Test (Free, Timed)",
    metaDescription:
      "Evaluate your upper-intermediate German with our B2 timed test focused on advanced grammar, precise word choice, and contextual understanding.",
    nextCourse: { href: "/courses/b2-german-course", label: "B2 German course in Nepal" },
    lastModified: "2026-10-20",
  },
  {
    slug: "c1-level-test",
    title: "C1 German Level Test",
    kind: "level",
    levelLabel: "Advanced",
    description:
      "Challenge your academic and professional German with precision-focused questions.",
    seoTitle: "C1 German Level Test (Free, Timed)",
    metaDescription:
      "Challenge your advanced German ability with a C1-level timed quiz designed to test nuanced grammar, precision, and complex language interpretation.",
    nextCourse: ALL_COURSES,
    lastModified: "2026-10-20",
  },
  {
    slug: "c2-level-test",
    title: "C2 German Level Test",
    kind: "level",
    levelLabel: "Proficiency",
    description:
      "Test near-native German nuance, high-register vocabulary, and expert-level interpretation.",
    seoTitle: "C2 German Level Test (Free, Timed)",
    metaDescription:
      "Assess near-native German proficiency with our C2-level timed test featuring high-complexity grammar, wording nuance, and advanced comprehension.",
    nextCourse: ALL_COURSES,
    lastModified: "2026-10-20",
  },
  {
    slug: "practice-set-1",
    title: "Practice Set 1",
    kind: "practice",
    description: "A broad mixed-level diagnostic for learners unsure where to focus.",
    seoTitle: "German Practice Set 1 (Mixed Levels)",
    metaDescription:
      "Train with German Practice Set 1 featuring mixed-difficulty questions from A1 to C1 to improve consistency, speed, and exam confidence.",
    nextCourse: ALL_COURSES,
    lastModified: "2026-10-20",
  },
  {
    slug: "practice-set-2",
    title: "Practice Set 2",
    kind: "practice",
    description: "Timed practice for grammar consistency and sentence logic.",
    seoTitle: "German Practice Set 2 (Mixed Levels)",
    metaDescription:
      "Continue your preparation with German Practice Set 2 and reinforce grammar, vocabulary, and sentence logic through timed mixed-level questions.",
    nextCourse: ALL_COURSES,
    lastModified: "2026-10-20",
  },
  {
    slug: "practice-set-3",
    title: "Practice Set 3",
    kind: "practice",
    description: "Retention-focused practice for core A-level grammar control.",
    seoTitle: "German Practice Set 3 (Mixed Levels)",
    metaDescription:
      "Test retention and decision speed with German Practice Set 3, a mixed-level timed quiz built for progressive exam preparation.",
    nextCourse: ALL_COURSES,
    lastModified: "2026-10-20",
  },
  {
    slug: "practice-set-4",
    title: "Practice Set 4",
    kind: "practice",
    description: "A final mixed readiness check before focused level revision.",
    seoTitle: "German Practice Set 4 (Mixed Levels)",
    metaDescription:
      "Complete your quiz cycle with German Practice Set 4 and sharpen exam readiness using mixed-level grammar and comprehension questions.",
    nextCourse: ALL_COURSES,
    lastModified: "2026-10-20",
  },
];

export function getQuiz(slug: string): QuizEntry {
  const quiz = QUIZZES.find((entry) => entry.slug === slug);
  if (!quiz) throw new Error(`Unknown quiz slug: ${slug}`);
  return quiz;
}
