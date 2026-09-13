export type UpdateItem = {
  id: number;
  date: string;
  title: string;
  description: string;
};

/**
 * Announcement feed shown in the navbar "Updates" popover.
 * Newest first — the popover renders them in array order.
 */
export const UPDATES: readonly UpdateItem[] = [
  {
    id: 1,
    date: "July 23, 2026",
    title: "A1 Demo Class",
    description:
      "Join our German A1 demo class at 6pm on July 23, 2026, to experience our teaching style and curriculum. You can pay and join our paid classes after the demo.",
  },
  {
    id: 2,
    date: "April 29, 2026",
    title: "Demo Class for New Batches!",
    description:
      "We are conductiong demo classes for out new A2, B1, and B2 classes on 29th of April, 2026. ",
  },
  {
    id: 3,
    date: "May 1, 2026",
    title: "New Batches Starting Soon!",
    description:
      "We are launching our new A2, B1 and B2 classes from 1st of May, 2026. You can joing the demo clas on 29th of April and enroll for the paid classes starting from 1st of May.",
  },
  {
    id: 4,
    date: "Feb 24, 2025",
    title: "New Classes Launching Soon!",
    description:
      "We are launching New A1, A2, B1 Classes and B1 exam preparation classes from 26th of February",
  },
  {
    id: 5,
    date: "Dec 29, 2025",
    title: "A2 12th Batch Classes starting!",
    description:
      "We had conducted the demo class for our 12th German A2 classes recently, More than 25+ students have already enrolled for the classes and the paid classes are starting from today evening.",
  },
] as const;
