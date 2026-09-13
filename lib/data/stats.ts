export type Stat = {
  label: string;
  value: number;
  suffix: string;
};

/** Headline numbers shown in the "Our Achievements" homepage band. */
export const STATS: readonly Stat[] = [
  { label: "Total Students Taught", value: 500, suffix: "+" },
  { label: "Students Community", value: 2000, suffix: "+" },
  { label: "Expert Instructors", value: 5, suffix: "+" },
  { label: "Years of Teaching", value: 2, suffix: "+" },
] as const;
