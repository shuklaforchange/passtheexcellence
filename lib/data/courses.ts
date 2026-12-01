/**
 * Canonical course catalogue.
 *
 * Previously this data lived in two places — the homepage carousel and the
 * enrol page — which let prices and durations drift apart. Both views now read
 * from here; each picks the fields it renders.
 */

export type Course = {
  /** CEFR level, or "Custom" for personalised tutoring. Stable key. */
  id: "A1" | "A2" | "B1" | "B2" | "Custom";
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
  /**
   * The same price as a bare number, for schema.org Offer.price, which must be
   * numeric. `price` above stays the human display string.
   */
  priceAmount: number | null;
  /** Enrol-page display variants of the same facts (kept verbatim). */
  enrollPrice: string;
  enrollDuration: string;
  enrollSchedule: string;
  imageSrc: string;
  demoVideoUrl: string;
  popular: boolean;
  /**
   * Whether this course appears in the homepage carousel. The homepage shows
   * only the three entry levels; the full catalogue lives on /courses.
   */
  showOnHomepage: boolean;
  /** Long-form description used on the /courses catalogue cards. */
  catalogueDescription: string;
  /** Schedule wording used on the /courses catalogue cards. */
  catalogueSchedule: string;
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
      "Begin your German learning journey with our A1 Blended Intensive Course, designed for absolute beginners. Classes are live and online, with recordings of every session, and give a comprehensive introduction to the German language.",
    courseDuration: "1.5 months",
    classDuration: "1 hours/day, 6 days/week",
    price: "रु 6000",
    priceAmount: 6000,
    enrollPrice: "रु 6000",
    enrollDuration: "1.5 Months",
    enrollSchedule: "1 hr/day, 6 days/week",
    imageSrc: "/1pte.png",
    demoVideoUrl: "https://youtu.be/soy-CG4-WHQ?si=D4FMqBtAnZXlrprn",
    popular: true,
    showOnHomepage: true,
    catalogueDescription:
      "Begin your German learning journey with our A1 Blended Intensive Course, designed for absolute beginners. This course provides a comprehensive introduction to German vocabulary, grammar, and conversational skills.",
    catalogueSchedule: "1 hour/day, 6 days/week",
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
    price: "रु 8000",
    priceAmount: 8000,
    enrollPrice: "रु 8000",
    enrollDuration: "2 Months",
    enrollSchedule: "1.5 hrs/day, 6 days/week",
    imageSrc: "/2pte.png",
    demoVideoUrl: "https://youtu.be/WjK3SgxS3mY?si=oZCL9IxwxVqgaN9_",
    popular: false,
    showOnHomepage: true,
    catalogueDescription:
      "Continue your German language journey with our A2 course, perfect for those who have completed A1. Focus on expanding vocabulary, improving grammar, and enhancing conversational abilities.",
    catalogueSchedule: "1.5 hours/day, 6 days/week",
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
    price: "रु 10000",
    priceAmount: 10000,
    enrollPrice: "रु 10000",
    enrollDuration: "2 Months",
    enrollSchedule: "1.5 hrs/day, 6 days/week",
    imageSrc: "/3pte.png",
    demoVideoUrl: "https://youtu.be/U39CChS-bcQ?si=4jNsSDo_VRkkrHnI",
    popular: false,
    showOnHomepage: true,
    catalogueDescription:
      "Advance your German skills with our B1 course for intermediate learners. Emphasizes practical communication, complex grammar, and cultural understanding.",
    catalogueSchedule: "1.5 hours/day, 6 days/week",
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
    id: "B2",
    title: "B2 Blended Intensive Course",
    shortTitle: "B2 Blended Intensive",
    description:
      "Reach upper-intermediate German with our B2 Blended Intensive Course. B2 is the level most often required for nursing and healthcare roles in Germany, and for university programmes taught in German.",
    catalogueDescription:
      "Reach upper-intermediate German with our B2 course. Covers complex grammar, extended argument and professional communication, and is the level most often required for nursing and healthcare Ausbildung.",
    courseDuration: "2.5 months",
    classDuration: "1.5 hours/day, Sunday to Friday",
    catalogueSchedule: "1.5 hours/day, Sunday to Friday",
    price: "रु 15000",
    priceAmount: 15000,
    enrollPrice: "रु 15000",
    enrollDuration: "2.5 Months",
    enrollSchedule: "1.5 hrs/day, Sun-Fri",
    imageSrc: "/b2.png",
    demoVideoUrl: "",
    popular: false,
    showOnHomepage: false,
    features: [
      "B1 revision",
      "Complex grammar and extended argument",
      "Professional and academic communication",
      "Speaking practice through group discussion",
      "Study materials",
      "Certificate of completion",
      "Exam preparation included",
    ],
    theme: {
      gradient: "from-emerald-500 to-teal-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-200 dark:border-emerald-800",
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
    priceAmount: null,
    enrollPrice: "रु Custom",
    enrollDuration: "Flexible",
    enrollSchedule: "Flexible",
    imageSrc: "/1pte.png",
    demoVideoUrl: "https://youtu.be/NxjTajRyHCw?si=IO13bFg3XhM_mS_X",
    popular: false,
    showOnHomepage: false,
    catalogueDescription:
      "Tailored tutoring according to your time and needs. Perfect for students abroad wanting to learn German for studies and work.",
    catalogueSchedule: "As per your availability",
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
