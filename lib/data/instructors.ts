export type Instructor = {
  name: string;
  role: string;
  /** Language qualification, e.g. "Goethe B2 Certified". An EEAT signal. */
  certification: string;
  image: string;
  /**
   * Optional today, but it should not be. Only one instructor currently has a
   * bio; the rest render as a name and a badge. Instructor bios that state
   * years taught, levels covered and qualifications are among the cheapest and
   * strongest EEAT signals available to a teaching business - fill these in.
   */
  bio?: string;
  /** Optional demo lesson on YouTube. */
  demoVdo: string;
};

/**
 * The people who teach here.
 *
 * Named instructors with stated qualifications are the site's strongest
 * Experience and Expertise signal: they are what lets a reader, a search
 * engine, or an LLM attribute the teaching to identifiable, qualified humans
 * rather than to an anonymous brand. The about page renders these and
 * app/about/layout.tsx emits them as Person structured data.
 */
export const INSTRUCTORS: Instructor[] = [
  {
    name: "Purushottam Shukla",
    role: "Founder",
    certification: "Goethe B2 Certified",
    image: "/purushottam1.jpg",
    bio: "Purushottam Shukla is Nepalese Entrepreneur who loves to share his ideas and help people through his innovative solutions.",
    demoVdo: "",
  },
  {
    name: "Unish Timsina",
    role: "Senior Instructor",
    certification: "Goethe B2 Certified",
    image: "/unish1.jpg",
    demoVdo: "https://youtu.be/U39CChS-bcQ?si=4jNsSDo_VRkkrHnI",
  },
  {
    name: "Aarushi Singh",
    role: "Senior Instructor",
    certification: "Goethe B2 Certified",
    image: "/aarushi1.jpg",
    demoVdo: "https://youtu.be/4C-8WMIxsUQ?si=31neVJXYhHdSzOVz",
  },
  {
    name: "Sanjay Shrestha",
    role: "Senior Instructor",
    certification: "Native German Speaker",
    image: "/sanjay.jpeg",
    demoVdo: "https://youtu.be/gPD0UoqVW2w?si=HbDHX5JPBxNyMEFW",
  },

  {
    name: "Shubhechchha Karki",
    role: "Instructor",
    certification: "Goethe B2 Certified",
    image: "/subekshya.jpg",
    demoVdo: "https://youtu.be/6XfRSaSRFZw?si=_JQV4fDFk9uf6l9N",
  },
  {
    name: "Nirajan Dahal",
    role: "Instructor",
    certification: "Goethe B2 Certified",
    image: "/nirajan1.jpeg",
    demoVdo: "https://youtu.be/toIbOIL4iCc?si=QXyJiqBCU0hFqMO8",
  },
];

/** URL fragment for an instructor on /about, e.g. "purushottam-shukla". */
export function instructorSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}
