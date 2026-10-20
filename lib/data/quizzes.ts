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
    nextCourse: ALL_COURSES,
    lastModified: "2026-10-20",
  },
  {
    slug: "practice-set-1",
    title: "Practice Set 1",
    kind: "practice",
    description: "A broad mixed-level diagnostic for learners unsure where to focus.",
    nextCourse: ALL_COURSES,
    lastModified: "2026-10-20",
  },
  {
    slug: "practice-set-2",
    title: "Practice Set 2",
    kind: "practice",
    description: "Timed practice for grammar consistency and sentence logic.",
    nextCourse: ALL_COURSES,
    lastModified: "2026-10-20",
  },
  {
    slug: "practice-set-3",
    title: "Practice Set 3",
    kind: "practice",
    description: "Retention-focused practice for core A-level grammar control.",
    nextCourse: ALL_COURSES,
    lastModified: "2026-10-20",
  },
  {
    slug: "practice-set-4",
    title: "Practice Set 4",
    kind: "practice",
    description: "A final mixed readiness check before focused level revision.",
    nextCourse: ALL_COURSES,
    lastModified: "2026-10-20",
  },
];

export function getQuiz(slug: string): QuizEntry {
  const quiz = QUIZZES.find((entry) => entry.slug === slug);
  if (!quiz) throw new Error(`Unknown quiz slug: ${slug}`);
  return quiz;
}
