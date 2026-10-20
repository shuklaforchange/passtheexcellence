export type Stat = {
  label: string;
  value: number;
  suffix: string;
};

/**
 * Students taught to date - the one number used wherever the site counts
 * students. Update it here only. (The /about timeline keeps its dated
 * historical milestones.)
 */
export const STUDENTS_TAUGHT = 500;

/** Headline numbers shown in the "Our Achievements" homepage band. */
export const STATS: readonly Stat[] = [
  { label: "Total Students Taught", value: STUDENTS_TAUGHT, suffix: "+" },
  { label: "Students Community", value: 2000, suffix: "+" },
  { label: "Expert Instructors", value: 5, suffix: "+" },
  { label: "Years of Teaching", value: 2, suffix: "+" },
] as const;
