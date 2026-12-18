export type StudentResult = {
  /** Path under /public. Optimised at build/request time by next/image. */
  imageSrc: string;
  /** CEFR level the student passed, e.g. "B1". */
  level: string;
  alt: string;
};

/** Result screenshots shown in the "Our Results Speak!" homepage grid. */
export const STUDENT_RESULTS: readonly StudentResult[] = [
  { imageSrc: "/narayan.png", level: "B1", alt: "Student result: B1 passed" },
  { imageSrc: "/nirajan.png", level: "B2", alt: "Student result: B2 passed" },
  { imageSrc: "/prakash.png", level: "B1", alt: "Student result: B1 passed" },
  { imageSrc: "/anjali.png", level: "B1", alt: "Student result: B1 passed" },
  { imageSrc: "/shubham.png", level: "B1", alt: "Student result: B1 passed" },
  { imageSrc: "/nabaraj.png", level: "B1", alt: "Student result: B1 passed" },
  { imageSrc: "/aarati.png", level: "A1", alt: "Student result: A1 passed" },
  { imageSrc: "/gourav.png", level: "B2", alt: "Student result: B2 passed" },
  { imageSrc: "/bikash.png", level: "B1", alt: "Student result: B1 passed" },
  { imageSrc: "/binita.png", level: "B2", alt: "Student result: B2 passed" },
  { imageSrc: "/priya.png", level: "B2", alt: "Student result: B2 passed" },
  { imageSrc: "/chandani.png", level: "B1", alt: "Student result: B1 passed" },
] as const;
