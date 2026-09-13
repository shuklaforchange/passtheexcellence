import { QuizLearningPage } from "../QuizLearningPage";

const germanQuizA1 = [
  {
    id: 1,
    question: "Guten Tag! Ich (...) Paul. Und wie (...) Sie?",
    options: ["heiße, heißen", "heißet, heißen", "bin, heißet"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 2,
    question: "Siebenhundertsiebenundzwanzig",
    options: ["777", "727", "773"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 3,
    question: "Das ist mein Bett. (...) ist sehr bequem.",
    options: ["Es", "Er", "Sie"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 4,
    question: "Die Kamera ist kaputt. Du (...) keine Fotos machen.",
    options: ["möchtest", "darfst", "kannst"],
    correctAnswer: 2,
    level: "A1",
  },
  {
    id: 5,
    question: "Welches Wort passt nicht?",
    options: ["Grippe", "Husten", "Mietvertrag", "Schnupfen"],
    correctAnswer: 2,
    level: "A1",
  },
  {
    id: 6,
    question: "Beim Arzt (...) wir immer warten.",
    options: ["müssen", "muss", "soll"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 7,
    question: "Kann ich (...) Telefonnummer haben?",
    options: ["dein", "ihre", "ihres"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 8,
    question: "Hier muss man (...) Eintritt zahlen.",
    options: ["den", "das", "der"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 9,
    question: "Er (...) gerne Bücher.",
    options: ["lest", "leset", "liest"],
    correctAnswer: 2,
    level: "A1",
  },
  {
    id: 10,
    question: "Ich möchte (...) Schweinebraten.",
    options: ["den", "das", "der"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 11,
    question: "Suchen Sie einen Anzug? Hier ist (...).",
    options: ["einen", "ein", "einer"],
    correctAnswer: 2,
    level: "A1",
  },
  {
    id: 12,
    question: "- Hast du ein Haus? - Nein, ich habe (...).",
    options: ["keins", "kein", "eines"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 13,
    question: "Wo kann ich Auskunft bekommen? (...) Rezeption.",
    options: ["Am", "An der", "Am der"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 14,
    question: "Wir (...) gestern umgezogen.",
    options: ["sind", "haben", "seid"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 15,
    question: "Sie nimmt ein Medikament. (...) Medikament schmeckt nicht gut.",
    options: ["Sein", "Ihres", "Ihr"],
    correctAnswer: 2,
    level: "A1",
  },
  {
    id: 16,
    question: "Hast du die Waschmaschine (...) ?",
    options: ["repariert", "reparierst", "reparieren"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 17,
    question: "Warum bist du nicht gekommen? (...) du krank?",
    options: ["Seiest", "Warst", "Hattest"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 18,
    question: "Er stellt das Fahrrad (...).",
    options: ["hinter den Turm", "hinter dem Turm", "hinter der Turm"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 19,
    question: "Ich mag den Fisch nicht. Der Fisch schmeckt (...) nicht.",
    options: ["mich", "sich", "mir"],
    correctAnswer: 2,
    level: "A1",
  },
  {
    id: 20,
    question: "Mein Wörterbuch ist (...) als dein Wörterbuch.",
    options: ["am besten", "güter", "besser"],
    correctAnswer: 2,
    level: "A1",
  },
  {
    id: 21,
    question: "Wir (...) eine Wohnung in Leipzig.",
    options: ["finden", "wohnen", "suchen"],
    correctAnswer: 2,
    level: "A1",
  },
  {
    id: 22,
    question: "Die Preise für (...) sind zu hoch.",
    options: ["die Lebensmitteln", "den Lebensmitteln", "die Lebensmittel"],
    correctAnswer: 2,
    level: "A1",
  },
  {
    id: 23,
    question: "Der Wanderweg (...) Bodensee ist 316 Kilometer lang.",
    options: ["über den", "um den", "um die"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 24,
    question:
      "Eine Lampe für 15 Euro und eine sogar für 10! Das ist billig, ich nehme (...).",
    options: ["beide", "zusammen", "gern"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 25,
    question:
      "- Gibt es noch Wein? - Nein, wir haben (...) Wein mehr, nur noch Bier.",
    options: ["keinen", "kein", "nicht"],
    correctAnswer: 0,
    level: "A1",
  },
];

export default function GermanTestPage() {
  const quizTitle = "A1 Level German Test";
  return (
    <QuizLearningPage
      path="/quiz/a1-level-test"
      quizTitle={quizTitle}
      eyebrow="A1 German Language Course Readiness"
      title="A1 German Level Test for Beginners in Nepal"
      description="Use this free A1 German test to check your beginner grammar, vocabulary, sentence order, articles, pronouns, and everyday communication basics before joining an A1 German language course in Nepal."
      questions={germanQuizA1}
      level="A1 beginner"
      focus="grammar and everyday usage"
      sections={[
        {
          title: "What A1 German Means",
          body: "A1 is the foundation level of German. Learners should be able to introduce themselves, ask simple questions, understand slow speech, read short messages, and use common expressions for daily life. For Nepali students, this is usually the first step toward Goethe A1, Ausbildung preparation, dependent visa goals, or structured German classes.",
          items: [
            "Understand familiar everyday phrases",
            "Use basic verbs, articles, and pronouns",
            "Talk about family, food, time, health, shopping, and travel",
            "Write short notes and simple personal information",
          ],
        },
        {
          title: "How to Use This A1 Quiz",
          body: "Take the test once without notes. After finishing, review every wrong answer and group mistakes by topic. If you repeatedly miss article, verb, or word-order questions, revise that area before moving to A2.",
        },
        {
          title: "Best Study Plan After A1",
          body: "A good A1 plan combines daily vocabulary, pronunciation practice, simple speaking drills, and grammar exercises. Do not only memorize word lists. Use each new word in a short sentence so your German becomes active.",
        },
      ]}
      faqs={[
        {
          question: "What score is good for A1 German?",
          answer: "A score of 70 percent or higher is a useful benchmark before starting A2 material, but weak topics should still be revised carefully.",
        },
        {
          question: "Is this useful for Goethe A1 preparation?",
          answer: "Yes. It reinforces core grammar and vocabulary used in A1 exam-style communication, though full Goethe preparation should also include listening, writing, and speaking practice.",
        },
        {
          question: "Can absolute beginners take this test?",
          answer: "Yes, but if many questions feel unfamiliar, treat the result as a placement signal and begin with a structured A1 German course.",
        },
      ]}
    />
  );
}
