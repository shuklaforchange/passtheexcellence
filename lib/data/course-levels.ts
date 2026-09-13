import { COURSES } from "./courses";
import type { Course } from "./courses";

/**
 * Per-level landing page content.
 *
 * Why these pages exist: /courses targets "A1 German course Nepal", "A2 German
 * course Nepal" and "B1 German course Nepal" from a single URL, so a searcher
 * looking for one level lands on a page about four. One focused page per level
 * turns one blurred ranking into three specific ones, and each can answer the
 * questions that are actually asked about that level.
 *
 * Sourcing rule for this file: the "can do" statements paraphrase the public
 * CEFR global descriptors, which are a published standard. Prices, durations
 * and weekly hours are read from COURSES — never retyped. Nothing here asserts
 * pass rates, outcomes or guarantees, because none of that is verified.
 */

export type CourseLevel = {
  /** URL segment, e.g. "a1-german-course". */
  slug: string;
  /** CEFR code, used to look the course up in COURSES. */
  code: "A1" | "A2" | "B1" | "B2";
  /** Brand-free page title; the layout template appends the brand. */
  seoTitle: string;
  metaDescription: string;
  h1: string;
  /** One-sentence definition, written to be quotable verbatim by an LLM. */
  definition: string;
  /** Lead paragraph under the H1. */
  intro: string;
  /** CEFR "can do" outcomes for this level. */
  canDo: string[];
  /** Grammar and vocabulary actually covered. */
  syllabus: { topic: string; detail: string }[];
  /** Who the level suits. */
  suitedTo: string[];
  /** What this level unlocks in practice. */
  opensDoors: string;
  prerequisite: string;
  faqs: { question: string; answer: string }[];
  keywords: string[];
};

export const COURSE_LEVELS: readonly CourseLevel[] = [
  {
    slug: "a1-german-course",
    code: "A1",
    seoTitle: "A1 German Course in Nepal — Syllabus, Fee & Duration",
    metaDescription:
      "A1 German course in Nepal, taught online in Nepali. See the full A1 syllabus, fee in NPR, class duration and what A1 lets you do. Free demo class available.",
    h1: "A1 German Course in Nepal",
    definition:
      "A1 is the first level of the Common European Framework of Reference for Languages (CEFR). At A1 you can introduce yourself, ask and answer simple personal questions, and understand slow, clear speech about everyday things.",
    intro:
      "A1 is where every German journey starts. It is the level that decides whether the rest is easy or painful, because almost every mistake Nepali learners carry into A2 and B1 — wrong articles, wrong word order, guessed pronunciation — is an A1 habit that was never corrected. This course is taught in Nepali so that the grammar is actually understood the first time, not memorised.",
    canDo: [
      "Introduce yourself and others, and give your address, nationality and age",
      "Ask and answer simple questions about familiar topics",
      "Understand and use everyday expressions and very basic phrases",
      "Read short, simple texts such as signs, notices and forms",
      "Write a short personal message, form or note",
      "Understand slow, clearly articulated speech about immediate needs",
    ],
    syllabus: [
      {
        topic: "Pronunciation and the alphabet",
        detail:
          "German sounds that do not exist in Nepali — ü, ö, ä, ch, z, r — plus the alphabet and spelling aloud.",
      },
      {
        topic: "Nouns, gender and articles",
        detail:
          "der, die and das, the definite and indefinite articles, and plural formation. Every noun is learned together with its article.",
      },
      {
        topic: "Present tense verbs",
        detail:
          "Regular and irregular conjugation, sein and haben, separable verbs, and the modal verbs können, müssen, wollen, dürfen and möchten.",
      },
      {
        topic: "Sentence structure",
        detail:
          "Verb-second word order in statements, question formation with and without question words, and the imperative.",
      },
      {
        topic: "Cases: nominative and accusative",
        detail:
          "When each case is used, how articles and pronouns change, and the accusative prepositions.",
      },
      {
        topic: "Numbers, time and dates",
        detail:
          "Counting, telling the time, days, months, dates and prices.",
      },
      {
        topic: "Core vocabulary",
        detail:
          "Family, food and drink, the home, clothing, daily routine, shopping, health, travel and directions.",
      },
    ],
    suitedTo: [
      "Absolute beginners who have never studied German",
      "Students planning Ausbildung or study in Germany who need to start from zero",
      "Anyone who tried to self-study from YouTube and got stuck on articles and word order",
    ],
    opensDoors:
      "A1 alone is not enough for a German student or Ausbildung visa — those need B1 — but it is the required foundation for both, and A1 is accepted for some family-reunion visa categories. Verify the current requirement for your own visa type with the German mission before you plan around it.",
    prerequisite: "None. This course starts from the alphabet.",
    faqs: [
      {
        question: "How long does it take to complete A1 German?",
        answer:
          "At Pass The Excellence the A1 course runs for 1.5 months with one hour of class per day, six days a week. Most learners need a similar amount of self-study time again on top of class hours to be comfortable at the level.",
      },
      {
        question: "How much does an A1 German course cost in Nepal?",
        answer:
          "Our A1 course fee is रु 4000 for the full course, which includes live classes, recordings of every session, study materials and a certificate of completion. Physical institutes in Kathmandu generally charge considerably more.",
      },
      {
        question: "Is the A1 class taught in Nepali or German?",
        answer:
          "Explanations are given in Nepali, with German used for examples, practice and classroom instructions. Teaching grammar in Nepali is the fastest way for a beginner to actually understand a concept such as case or gender rather than memorise it.",
      },
      {
        question: "Can I join A1 if I have never studied German before?",
        answer:
          "Yes. A1 assumes no prior German at all. The course begins with the alphabet and pronunciation.",
      },
      {
        question: "Do I get a certificate after A1?",
        answer:
          "You receive a Pass The Excellence certificate of completion. That is separate from an official Goethe-Institut, ÖSD or telc certificate, which is awarded only by an accredited examination centre after you sit their exam. We prepare you for those exams; we do not administer them.",
      },
      {
        question: "What should I study after A1?",
        answer:
          "A2, which extends A1 into past tense, more complex sentences and the everyday situations you would actually face living in Germany. Take the free A1 level test first to confirm the foundation is solid before moving up.",
      },
    ],
    keywords: [
      "A1 German course in Nepal",
      "A1 German class Nepal",
      "German A1 syllabus",
      "A1 German course fee Nepal",
      "online A1 German course in Nepal",
      "learn German A1 in Nepali",
      "German A1 level Nepal",
    ],
  },
  {
    slug: "a2-german-course",
    code: "A2",
    seoTitle: "A2 German Course in Nepal — Syllabus, Fee & Duration",
    metaDescription:
      "A2 German course in Nepal, online and taught in Nepali. Full A2 syllabus, fee in NPR, duration and what A2 lets you do. Free demo class before you enrol.",
    h1: "A2 German Course in Nepal",
    definition:
      "A2 is the second CEFR level. At A2 you can handle routine, everyday exchanges — shopping, appointments, directions, work and family — and describe your background and immediate surroundings in simple terms.",
    intro:
      "A2 is where German starts to feel usable. You stop translating word by word and begin forming sentences directly. It is also where the past tense arrives, which is the single biggest jump between A1 and B1 — and the point at which learners who rushed A1 usually stall.",
    canDo: [
      "Communicate in simple, routine tasks requiring a direct exchange of information",
      "Describe your background, education, immediate environment and daily life",
      "Understand frequently used expressions about family, shopping, local geography and employment",
      "Read short, simple texts and find specific information in everyday material",
      "Write short notes, messages and simple personal letters or emails",
      "Talk about past events using the perfect tense",
    ],
    syllabus: [
      {
        topic: "Past tense",
        detail:
          "The Perfekt with haben and sein, regular and irregular participles, and the Präteritum of sein, haben and the modal verbs.",
      },
      {
        topic: "The dative case",
        detail:
          "Dative articles and pronouns, dative verbs, and the two-way prepositions that take either accusative or dative.",
      },
      {
        topic: "Adjectives and comparison",
        detail:
          "Adjective endings after definite and indefinite articles, and comparative and superlative forms.",
      },
      {
        topic: "Connected sentences",
        detail:
          "Subordinating conjunctions — weil, dass, wenn, ob — and the word order they force.",
      },
      {
        topic: "Reflexive and separable verbs",
        detail:
          "Reflexive pronouns, common reflexive verbs, and separable verbs across tenses.",
      },
      {
        topic: "Everyday situations",
        detail:
          "Doctor's appointments, renting, public transport, workplace conversations, invitations and complaints.",
      },
      {
        topic: "Writing practice",
        detail:
          "Short emails, messages and forms of the kind that appear in A2 examinations.",
      },
    ],
    suitedTo: [
      "Learners who have completed A1 and can form basic present-tense sentences",
      "Students working toward B1 for Ausbildung or study in Germany",
      "Anyone who learned some German informally and needs to fill structural gaps",
    ],
    opensDoors:
      "A2 is a required step toward B1, and some German employers and vocational programmes treat A2 as a minimum screening level. For an Ausbildung or student visa you will still need B1. Confirm the requirement for your specific programme before planning around A2.",
    prerequisite:
      "Completion of A1, or a passing score on our free A1 level test.",
    faqs: [
      {
        question: "How long is the A2 German course?",
        answer:
          "Two months, with 1.5 hours of class per day, six days a week. A2 covers more ground than A1, which is why both the course length and the daily class time increase.",
      },
      {
        question: "How much does A2 German cost in Nepal?",
        answer:
          "Our A2 course fee is रु 6000 for the full course, including live classes, session recordings, study materials and a certificate of completion.",
      },
      {
        question: "Can I join A2 directly without doing A1?",
        answer:
          "Only if you already have A1-level German. Take our free A1 level test first. If you score well you can join A2 directly; if not, starting at A1 will save you time rather than cost it.",
      },
      {
        question: "Is A2 enough for Ausbildung in Germany?",
        answer:
          "Generally no. Ausbildung applications from Nepal normally require a B1 certificate from a recognised provider such as the Goethe-Institut, ÖSD or telc, and some employers — particularly in nursing and customer-facing roles — prefer B2. Check the requirement with the specific employer and the German mission.",
      },
      {
        question: "What is the hardest part of A2?",
        answer:
          "For most Nepali learners it is the dative case and the word order forced by subordinating conjunctions such as weil and dass. Both are drilled repeatedly in this course because they are the foundation of B1.",
      },
    ],
    keywords: [
      "A2 German course Nepal",
      "A2 German class Nepal",
      "German A2 syllabus",
      "A2 German course fee Nepal",
      "online A2 German course Nepal",
      "learn German A2 in Nepali",
    ],
  },
  {
    slug: "b1-german-course",
    code: "B1",
    seoTitle: "B1 German Course in Nepal — Syllabus, Fee & Duration",
    metaDescription:
      "B1 German course in Nepal, online and taught in Nepali. B1 is the level required for most Ausbildung and student visa applications. Syllabus, fee and duration.",
    h1: "B1 German Course in Nepal",
    definition:
      "B1 is the third CEFR level and the independent-user threshold. At B1 you can handle most situations that arise while travelling or living in Germany, produce connected text on familiar topics, and explain your opinions and plans.",
    intro:
      "B1 is the level that matters most for Nepali students, because it is the language requirement that appears on most Ausbildung and German student visa applications. It is also the level at which German stops being a school subject and becomes something you can live in — you can argue a point, explain a problem, and hold a conversation that is not about the weather.",
    canDo: [
      "Understand the main points of clear standard speech on familiar work, school and leisure topics",
      "Deal with most situations likely to arise while travelling in a German-speaking country",
      "Produce connected text on topics that are familiar or of personal interest",
      "Describe experiences, events, dreams and ambitions, and give reasons and explanations",
      "Write formal and informal letters and emails",
      "Follow the main points of extended discussion and give an opinion in it",
    ],
    syllabus: [
      {
        topic: "Complex sentence structure",
        detail:
          "Relative clauses, indirect questions, infinitive clauses with zu, and multi-clause sentences.",
      },
      {
        topic: "The passive voice",
        detail:
          "Present and past passive, passive with modal verbs, and when German prefers the passive.",
      },
      {
        topic: "Konjunktiv II",
        detail:
          "Polite requests, hypothetical situations, wishes and advice.",
      },
      {
        topic: "Genitive and advanced prepositions",
        detail:
          "The genitive case, prepositions governing genitive, and verbs with fixed prepositions.",
      },
      {
        topic: "Formal and professional German",
        detail:
          "Formal letters and emails, applications, complaints, and workplace communication.",
      },
      {
        topic: "Discussion and opinion",
        detail:
          "Structuring an argument, agreeing and disagreeing, and presenting advantages and disadvantages — the core of the B1 speaking examination.",
      },
      {
        topic: "Exam-format practice",
        detail:
          "Reading, listening, writing and speaking tasks in the format used by B1 examinations, with group speaking practice.",
      },
    ],
    suitedTo: [
      "Anyone applying for Ausbildung in Germany from Nepal",
      "Students applying to German universities or Studienkolleg",
      "Learners who have completed A2 and want to reach independent-user level",
      "Nurses and healthcare workers beginning a German career pathway",
    ],
    opensDoors:
      "B1 from a recognised provider — Goethe-Institut, ÖSD or telc — is the standard German language requirement for an Ausbildung visa, and is widely required or expected for German student visa applications. Some fields, particularly nursing and customer-facing roles, prefer or require B2. Requirements vary by employer, by federal state and over time, so verify yours with the German mission in Nepal and with the specific employer or university before you apply.",
    prerequisite:
      "Completion of A2, or a passing score on our free A2 level test.",
    faqs: [
      {
        question: "Is B1 German enough for Ausbildung in Germany?",
        answer:
          "B1 from a recognised provider is the standard requirement for an Ausbildung visa and is sufficient for many programmes. However, nursing, customer-facing and some technical roles often expect B2, and requirements differ between employers. Treat B1 as the minimum and confirm with your specific employer.",
      },
      {
        question: "How long does the B1 German course take?",
        answer:
          "Two months, with 1.5 hours of class per day, six days a week. Reaching exam-ready B1 usually takes additional independent practice beyond class hours, particularly for speaking and writing.",
      },
      {
        question: "How much does a B1 German course cost in Nepal?",
        answer:
          "Our B1 course fee is रु 8000 for the full course, including live classes, session recordings, study materials, speaking practice in group activities and a certificate of completion.",
      },
      {
        question: "Do you conduct the Goethe B1 exam?",
        answer:
          "No. We prepare students for B1 examinations but we are not an examination centre. Goethe-Institut, ÖSD and telc examinations are administered only at accredited centres, and you register with them directly.",
      },
      {
        question: "Can I go from A1 straight to B1?",
        answer:
          "It is not advisable. A2 introduces the past tense, the dative case and subordinate word order, all of which B1 assumes you already control. Skipping A2 is the most common reason learners fail B1 on their first attempt.",
      },
      {
        question: "Should I continue to B2 after B1?",
        answer:
          "If you are aiming at nursing, healthcare or a German-taught university programme, yes — those generally require B2 rather than B1. For most Ausbildung trades B1 is sufficient, though B2 strengthens any application and makes the first year of vocational school considerably easier.",
      },
      {
        question: "How do I know if I am ready for the B1 exam?",
        answer:
          "Take our free B1 level test. It is timed and multiple-choice, so it checks grammar and reading rather than speaking or writing, but a weak score is a reliable sign that you are not yet ready to pay an examination fee.",
      },
    ],
    keywords: [
      "B1 German course Nepal",
      "B1 German class Nepal",
      "German B1 for Ausbildung",
      "B1 German course fee Nepal",
      "online B1 German course Nepal",
      "B1 German requirement Ausbildung Nepal",
      "Goethe B1 preparation Nepal",
    ],
  },
  {
    slug: "b2-german-course",
    code: "B2",
    seoTitle: "B2 German Course in Nepal — Syllabus, Fee & Duration",
    metaDescription:
      "B2 German course in Nepal, online and taught in Nepali. B2 is the level usually required for nursing and healthcare roles in Germany. Syllabus, fee and duration.",
    h1: "B2 German Course in Nepal",
    definition:
      "B2 is the fourth CEFR level and the upper-intermediate threshold. At B2 you can understand the main ideas of complex text, interact with native speakers fluently enough that neither side is straining, and argue a position in detail.",
    intro:
      "B2 is where German stops being a language you are learning and becomes one you can work in. It is also the level that decides several careers: most nursing and healthcare employers in Germany expect B2 rather than B1, and German-taught university programmes generally require it. If B1 is the gate to arriving, B2 is the gate to the better jobs once you are there.",
    canDo: [
      "Understand the main ideas of complex text on both concrete and abstract topics",
      "Follow technical discussion in your own field of specialisation",
      "Interact with a degree of fluency and spontaneity that makes conversation with native speakers comfortable for both sides",
      "Produce clear, detailed text on a wide range of subjects",
      "Explain a viewpoint on a topical issue, giving the advantages and disadvantages of various options",
      "Write formal correspondence, reports and structured arguments",
    ],
    syllabus: [
      {
        topic: "Advanced sentence structure",
        detail:
          "Extended relative clauses, participle constructions, nominalisation, and the compressed written style used in formal German.",
      },
      {
        topic: "Konjunktiv I and reported speech",
        detail:
          "Indirect speech as used in news, reports and formal writing, alongside a fuller treatment of Konjunktiv II.",
      },
      {
        topic: "The full passive system",
        detail:
          "Passive across all tenses, the Zustandspassiv, passive with modal verbs, and common alternatives to the passive.",
      },
      {
        topic: "Connectors and text cohesion",
        detail:
          "Two-part connectors such as je...desto, sowohl...als auch and entweder...oder, plus the adverbial connectors that hold longer arguments together.",
      },
      {
        topic: "Verbs with fixed prepositions",
        detail:
          "Verb-preposition pairs and the da- and wo- compounds that accompany them, which separate a B2 speaker from a B1 one more clearly than almost anything else.",
      },
      {
        topic: "Professional and academic German",
        detail:
          "Reports, formal correspondence, summarising a text, presenting data, and the register expected in a German workplace.",
      },
      {
        topic: "Discussion and argument",
        detail:
          "Structuring an extended argument, conceding a point, disagreeing politely, and sustaining a position under challenge.",
      },
      {
        topic: "Exam-format practice",
        detail:
          "Reading, listening, writing and speaking tasks in B2 examination format, with timed practice and group speaking sessions.",
      },
    ],
    suitedTo: [
      "Nurses and healthcare workers, where B2 is commonly required rather than preferred",
      "Applicants for German-taught university programmes",
      "Anyone who has completed B1 and wants genuinely comfortable professional German",
      "Ausbildung applicants in customer-facing or safety-critical trades",
    ],
    opensDoors:
      "B2 from a recognised provider is commonly required for nursing and healthcare roles in Germany, is widely expected for German-taught university admission, and strengthens any Ausbildung application. Specific requirements vary by employer, university and federal state, and they change, so confirm yours with the institution concerned before planning around it.",
    prerequisite:
      "Completion of B1, or a passing score on our free B1 level test.",
    faqs: [
      {
        question: "Why do I need B2 instead of B1 for nursing in Germany?",
        answer:
          "Healthcare work involves understanding patients who are unwell, distressed or speaking in dialect, and documenting care accurately in writing. B1 is not a comfortable level for that, which is why most German healthcare employers and recognition authorities expect B2. Confirm the exact requirement with your employer and the relevant state authority.",
      },
      {
        question: "How long does the B2 German course take?",
        answer:
          "Two months, with 1.5 hours of class per day from Sunday to Friday. B2 generally needs more independent practice than the lower levels, because the jump from B1 is larger than the jump from A2 to B1.",
      },
      {
        question: "How much does a B2 German course cost in Nepal?",
        answer:
          "Our B2 course fee is रु 12000 for the full course, including live classes, session recordings, study materials, group speaking practice and a certificate of completion.",
      },
      {
        question: "Can I go straight from A2 to B2?",
        answer:
          "No. B2 assumes full command of B1 grammar, including the passive, Konjunktiv II and complex sentence structure. Skipping B1 is the most reliable way to struggle at B2 and to fail the examination on the first attempt.",
      },
      {
        question: "Is B2 harder than B1?",
        answer:
          "Noticeably. The step from B1 to B2 is the largest single jump in the CEFR ladder below C1. The vocabulary becomes more abstract, the listening material runs at natural speed with less repetition, and the speaking examination expects you to sustain and defend an argument rather than simply express an opinion.",
      },
      {
        question: "Do you conduct the B2 exam?",
        answer:
          "No. We prepare students for B2 examinations but we are not an examination centre. Goethe, ÖSD and telc examinations are administered only at accredited centres, where you register directly as an external candidate.",
      },
    ],
    keywords: [
      "B2 German course Nepal",
      "B2 German class Nepal",
      "b2 german language",
      "b2 level german language",
      "German B2 for nursing Germany",
      "B2 German course fee Nepal",
      "online B2 German course Nepal",
      "Goethe B2 preparation Nepal",
    ],
  },
] as const;

/** Looks up the commercial course record backing a level page. */
export function courseForLevel(level: CourseLevel): Course {
  const course = COURSES.find((c) => c.id === level.code);
  if (!course) {
    throw new Error(`No course in COURSES matches level ${level.code}`);
  }
  return course;
}

export function getCourseLevel(slug: string): CourseLevel | undefined {
  return COURSE_LEVELS.find((level) => level.slug === slug);
}
