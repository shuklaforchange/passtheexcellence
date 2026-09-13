/**
 * Canonical course catalogue.
 *
 * Previously this data lived in two places — the homepage carousel and the
 * enrol page — which let prices and durations drift apart. Both views now read
 * from here; each picks the fields it renders.
 */

export type Course = {
  /** CEFR level, or "Custom" for personalised tutoring. Stable key. */
  id: "A1" | "A2" | "B1" | "Custom";
  /** Full name used on the homepage carousel. */
  title: string;
  /** Shorter name used on the enrol page cards. */
  shortTitle: string;
  description: string;
  /** Total length of the course, e.g. "2 months". */
  courseDuration: string;
  /** Daily/weekly commitment, e.g. "1.5 hours/day, 6 days/week". */
  classDuration: string;
  price: string;
  /** Enrol-page display variants of the same facts (kept verbatim). */
  enrollPrice: string;
  enrollDuration: string;
  enrollSchedule: string;
  imageSrc: string;
  demoVideoUrl: string;
  popular: boolean;
  /** Bullet points shown on the enrol page. */
  features: readonly string[];
  /** Tailwind classes for the enrol page card accent. */
  theme: {
    gradient: string;
    bg: string;
    border: string;
  };
};

export const COURSES: readonly Course[] = [
  {
    id: "A1",
    title: "A1 Blended Intensive Course",
    shortTitle: "A1 Blended Intensive",
    description:
      "Begin your German learning journey with our A1 Blended Intensive Course, designed for absolute beginners. This course combines online and in-person learning to provide a comprehensive introduction to the German language.",
    courseDuration: "1.5 months",
    classDuration: "1 hours/day, 6 days/week",
    price: "रु 4000",
    enrollPrice: "रु 4000",
    enrollDuration: "1.5 Months",
    enrollSchedule: "1 hr/day, 6 days/week",
    imageSrc: "/1pte.png",
    demoVideoUrl: "https://youtu.be/soy-CG4-WHQ?si=D4FMqBtAnZXlrprn",
    popular: true,
    features: [
      "Basic vocabulary & grammar",
      "Conversational foundations",
      "Recorded sessions & Study materials",
      "Certificate of completion",
      "Exam preparation included",
    ],
    theme: {
      gradient: "from-blue-400 to-purple-500",
      bg: "bg-blue-500/10",
      border: "border-blue-200 dark:border-blue-800",
    },
  },
  {
    id: "A2",
    title: "A2 Blended Intensive Course",
    shortTitle: "A2 Blended Intensive",
    description:
      "Continue your German language journey with our A2 Blended Intensive Course, perfect for those who have completed the A1 level. This course focuses on expanding your vocabulary and improving grammar skills.",
    courseDuration: "2 months",
    classDuration: "1.5 hours/day, 6 days/week",
    price: "रु 6000",
    enrollPrice: "रु 6000",
    enrollDuration: "2 Months",
    enrollSchedule: "1.5 hrs/day, 6 days/week",
    imageSrc: "/2pte.png",
    demoVideoUrl: "https://youtu.be/WjK3SgxS3mY?si=oZCL9IxwxVqgaN9_",
    popular: false,
    features: [
      "A1 revision",
      "Advanced vocabulary",
      "Complex grammar structures",
      "Interactive conversations",
      "Study materials",
      "Certificate of completion",
      "Exam preparation included",
    ],
    theme: {
      gradient: "from-purple-500 to-pink-500",
      bg: "bg-purple-500/10",
      border: "border-purple-200 dark:border-purple-800",
    },
  },
  {
    id: "B1",
    title: "B1 Blended Intensive Course",
    shortTitle: "B1 Blended Intensive",
    description:
      "Advance your German skills with our B1 Blended Intensive Course, designed for intermediate learners. This course emphasizes practical communication, complex grammar structures, and cultural understanding.",
    courseDuration: "2 months",
    classDuration: "1.5 hours/day, 6 days/week",
    price: "रु 8000",
    enrollPrice: "रु 8000",
    enrollDuration: "2 Months",
    enrollSchedule: "1.5 hrs/day, 6 days/week",
    imageSrc: "/3pte.png",
    demoVideoUrl: "https://youtu.be/U39CChS-bcQ?si=4jNsSDo_VRkkrHnI",
    popular: false,
    features: [
      "A2 revision",
      "Professional communication",
      "Cultural immersion",
      "Certificate of completion",
      "Exam preparation included",
      "Speaking Practice through group activities",
    ],
    theme: {
      gradient: "from-pink-500 to-rose-500",
      bg: "bg-pink-500/10",
      border: "border-pink-200 dark:border-pink-800",
    },
  },
  {
    id: "Custom",
    title: "Personalized Tutoring",
    shortTitle: "Personalized Tutoring",
    description:
      "Get tailored German language instruction with our Personalized Classes. Whether you're a beginner or an advanced learner, our classes are customized to meet your specific learning goals and schedule.",
    courseDuration: "Custom Duration",
    classDuration: "Custom Schedule",
    price: "रु Custom Pricing",
    enrollPrice: "रु Custom",
    enrollDuration: "Flexible",
    enrollSchedule: "Flexible",
    imageSrc: "/1pte.png",
    demoVideoUrl: "https://youtu.be/NxjTajRyHCw?si=IO13bFg3XhM_mS_X",
    popular: false,
    features: [
      "Personalized sessions",
      "Flexible schedule",
      "Custom curriculum",
      "Intensive practice",
    ],
    theme: {
      gradient: "from-orange-400 to-red-500",
      bg: "bg-orange-500/10",
      border: "border-orange-200 dark:border-orange-800",
    },
  },
] as const;

/** Valid course titles a submitted enrolment form may reference. */
export const COURSE_TITLES = COURSES.map((c) => c.shortTitle);
