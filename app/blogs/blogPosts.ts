export type BlogPostItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  /** Last meaningful content edit (YYYY-MM-DD). Omit if never revised. */
  updatedAt?: string;
  /**
   * Topic tags. Posts sharing the most tags are shown as "Related articles"
   * (see RelatedArticles in BlogArticle.tsx).
   */
  tags: string[];
};

export const blogPosts: BlogPostItem[] = [
  {
    slug: "german-exam-in-nepal",
    title: "German Exam in Nepal: Where to Take It and How It Works",
    excerpt:
      "Where to sit Goethe, ÖSD and telc exams in Nepal, how the four modules work, what documents you need, and how to know you are ready before paying the fee.",
    category: "German Exams",
    readTime: "12 min",
    publishedAt: "2026-09-13",
    tags: ["exams", "nepal", "germany-pathway"],
  },
  {
    slug: "how-to-choose-german-language-institute-nepal",
    title: "How to Choose a German Language Institute in Nepal",
    excerpt:
      "There is no single best institute in Nepal. Here are the seven questions that actually separate a good one from an expensive one, and the claims to walk away from.",
    category: "Choosing a Course",
    readTime: "12 min",
    publishedAt: "2026-09-13",
    tags: ["choosing-a-class", "nepal"],
  },
  {
    slug: "german-language-classes-in-kathmandu",
    title: "German Language Classes in Kathmandu: A Practical Guide",
    excerpt:
      "What German classes in Kathmandu cost, how Baneshwor, Bagbazar and Koteshwor compare, and when travelling to a classroom is not worth the commute.",
    category: "Learning German",
    readTime: "11 min",
    publishedAt: "2026-09-13",
    tags: ["choosing-a-class", "nepal", "kathmandu"],
  },
  {
    slug: "ausbildung-in-germany-from-nepal",
    title: "Ausbildung in Germany from Nepal: A Complete Guide",
    excerpt:
      "How Ausbildung works for Nepali applicants: the German level you need, eligibility, the application sequence, costs, and the mistakes that cause rejections.",
    category: "Germany Pathway",
    readTime: "14 min",
    publishedAt: "2026-09-13",
    tags: ["germany-pathway", "b1"],
  },
  {
    slug: "how-long-does-it-take-to-learn-german",
    title: "How Long Does It Really Take to Learn German?",
    excerpt:
      "Realistic timelines for A1 to B1 from Nepal, the study hours each level needs, and the four things that decide whether you finish in six months or two years.",
    category: "Learning German",
    readTime: "9 min",
    publishedAt: "2026-09-13",
    tags: ["levels", "study-plan", "a1", "b1"],
  },
  {
    slug: "der-die-das-german-articles",
    title: "Der, Die, Das: How to Finally Remember German Articles",
    excerpt:
      "Nepali has no grammatical gender, so der, die and das feel arbitrary. They are not: roughly four out of five nouns follow a predictable ending pattern.",
    category: "German Grammar",
    readTime: "9 min",
    publishedAt: "2026-09-13",
    tags: ["grammar", "a1"],
  },
  {
    slug: "akkusativ-vs-dativ-german-cases",
    title: "Akkusativ vs Dativ: The Clearest Explanation You Will Read",
    excerpt:
      "The difference between the German accusative and dative, with the two-way prepositions and the single question that decides which case a sentence needs.",
    category: "German Grammar",
    readTime: "11 min",
    publishedAt: "2026-09-13",
    tags: ["grammar", "a2"],
  },
  {
    slug: "german-word-order-explained",
    title: "German Word Order Explained for Nepali Speakers",
    excerpt:
      "Verb second, verb last after weil and dass, and the TeKaMoLo order. Why parts of German word order feel natural to Nepali speakers and parts feel impossible.",
    category: "German Grammar",
    readTime: "10 min",
    publishedAt: "2026-09-13",
    tags: ["grammar", "a1", "a2"],
  },
  {
    slug: "learn-german-in-nepali",
    title:
      "Learn German in Nepali: Complete Guide to German Courses, Levels and Careers",
    excerpt:
      "A beginner-friendly guide for Nepali learners covering German A1-C2 levels, study timelines, career benefits, exam preparation, and practical learning tips.",
    category: "Learn German",
    readTime: "10 min",
    publishedAt: "2026-07-26",
    tags: ["beginners", "levels", "study-plan", "a1"],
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
    updatedAt: "2026-07-26",
    tags: ["beginners", "a1", "exams", "choosing-a-class"],
  },
  {
    slug: "why-are-so-many-nepali-students-learning-german-right-now",
    title: "Why Are So Many Nepali Students Learning German Right Now?",
    excerpt:
      "A practical look at why Nepali students are choosing German for affordable education, better careers, and long-term opportunities in Europe.",
    category: "Germany Pathway",
    readTime: "6 to 8 min",
    publishedAt: "2026-04-15",
    updatedAt: "2026-07-26",
    tags: ["germany-pathway", "nepal"],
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
    updatedAt: "2026-07-26",
    tags: ["choosing-a-class", "nepal", "beginners"],
  },
  {
    slug: "online-german-language-class-in-nepal",
    title: "Online German Language Class in Nepal",
    excerpt:
      "How online German classes work in Nepal, who they are best for, and how to choose the right training structure for your goals.",
    category: "Online Classes",
    readTime: "5 min",
    publishedAt: "2026-04-15",
    updatedAt: "2026-07-26",
    tags: ["choosing-a-class", "online", "levels"],
  },
];
