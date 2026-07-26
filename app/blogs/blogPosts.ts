export type BlogPostItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
};

export const blogPosts: BlogPostItem[] = [
  {
    slug: "learn-german-in-nepali",
    title:
      "Learn German in Nepali: Complete Guide to German Courses, Levels and Careers",
    excerpt:
      "A beginner-friendly guide for Nepali learners covering German A1-C2 levels, study timelines, career benefits, exam preparation, and practical learning tips.",
    category: "Learn German",
    readTime: "10 min",
    publishedAt: "2026-07-26",
  },
  {
    slug: "a1-german-language-class-in-nepal",
    title:
      "A1 German Language Course in Nepal: Syllabus, Fees, Duration and Exam",
    excerpt:
      "A complete beginner guide to A1 German in Nepal, including syllabus, fees, course duration, Goethe exam details, and institute selection tips.",
    category: "A1 German",
    readTime: "8 min",
    publishedAt: "2026-04-15",
  },
  {
    slug: "why-are-so-many-nepali-students-learning-german-right-now",
    title: "Why Are So Many Nepali Students Learning German Right Now?",
    excerpt:
      "A practical look at why Nepali students are choosing German for affordable education, better careers, and long-term opportunities in Europe.",
    category: "Germany Pathway",
    readTime: "6 to 8 min",
    publishedAt: "2026-04-15",
  },
  {
    slug: "german-language-class-in-nepal",
    title:
      "German Language Classes in Nepal: What Students Need to Know Before Starting",
    excerpt:
      "What to check before enrolling in a German class in Nepal, common learning mistakes, and how to pick a course that builds real confidence.",
    category: "German Learning",
    readTime: "6 min",
    publishedAt: "2026-04-15",
  },
  {
    slug: "online-german-language-class-in-nepal",
    title: "Online German Language Class in Nepal",
    excerpt:
      "How online German classes work in Nepal, who they are best for, and how to choose the right training structure for your goals.",
    category: "Online Classes",
    readTime: "5 min",
    publishedAt: "2026-04-15",
  },
];
