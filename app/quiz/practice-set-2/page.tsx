import { QuizLearningPage } from "../QuizLearningPage";

const practiceQuiz2 = [
  {
    id: 26,

    question:
      "Maria möchte einen neuen Mantel kaufen; _____ Mantel ist nicht mehr modern.",

    options: ["seiner", "sein", "ihrer", "ihr"],

    correctAnswer: 3,

    level: "A2",
  },

  {
    id: 27,

    question: "Wie groß ist die _____ zwischen Hamburg und Berlin?",

    options: ["Weite", "Ferne", "Entfernung", "Distanzierung"],

    correctAnswer: 2,

    level: "B1",
  },

  {
    id: 28,

    question: "Peter isst _____ Apfel.",

    options: ["einen", "ein", "eine", "eins"],

    correctAnswer: 0,

    level: "A1",
  },

  {
    id: 29,

    question: "Kann ich _____ helfen?",

    options: ["dein", "du", "dich", "dir"],

    correctAnswer: 3,

    level: "A1",
  },

  {
    id: 30,

    question: "_____ mir bitte ein Glas Wasser!",

    options: ["Gib", "Geb", "Gebst", "Gibst"],

    correctAnswer: 0,

    level: "A1",
  },

  {
    id: 31,

    question: "_____ komme morgen nicht.",

    options: ["Wir", "Du", "Sie", "Ich"],

    correctAnswer: 3,

    level: "A1",
  },

  {
    id: 32,

    question: "Dieses schlechte Wetter ist typisch _____ Hamburg.",

    options: ["bei", "bis", "nach", "für"],

    correctAnswer: 3,

    level: "A2",
  },

  {
    id: 33,

    question:
      "Dank ... Zusammenarbeit haben wir das Projekt schnell und erfolgreich abgeschlossen.",

    options: ["unserer guten", "unserer guter", "unser guten", "unser guter"],

    correctAnswer: 0,

    level: "B2",
  },

  {
    id: 34,

    question:
      "Du _____ an seiner Stelle die Rechnung natürlich sofort bezahlt.",

    options: ["hast", "hattest", "hättest", "habst"],

    correctAnswer: 2,

    level: "B2",
  },

  {
    id: 35,

    question: "Gestern sind wir ins Theater _____.",

    options: ["gesehen", "gewesen", "geblieben", "gegangen"],

    correctAnswer: 3,

    level: "A2",
  },

  {
    id: 36,

    question: "A: Haben Sie noch Orangen? B: Ja, wir haben _____ .",

    options: ["keine", "welche", "was", "eins"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 37,

    question: "Am nächsten Tag _____ sie ins Kino.",

    options: ["ging", "hat gegangen", "gingte", "gehte"],

    correctAnswer: 0,

    level: "A2",
  },

  {
    id: 38,

    question: "Das sind Leute, _____ man gern zusammen ist.",

    options: ["mit den", "mit denen", "mit diesen", "so dass"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 39,

    question: "_____ Leute können nur über Bier und Fußball reden.",

    options: ["Alles", "Manche", "Manchmal", "Jede"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 40,

    question: "Er ist ärgerlich, _____ .",

    options: [
      "weil Manfred zu spät gekommen ist.",
      "weil Manfred ist zu spät gekommen.",
      "nämlich Manfred zu spät gekommen ist.",
      "weil ist Manfred zu spät gekommen.",
    ],

    correctAnswer: 0,

    level: "B1",
  },

  {
    id: 41,

    question: "Gestern _____ die Kinder im Schwimmbad.",

    options: [
      "ist geblieben",
      "blieben",
      "blieb",
      "bleib",
    ],

    correctAnswer: 1,

    level: "A2",
  },

  {
    id: 42,

    question:
      "Auf dem Tisch liegt mein Wörterbuch. Kannst du _____ bitte mal bringen?",

    options: ["mir es", "mir das", "mir", "es mir"],

    correctAnswer: 3,

    level: "B1",
  },

  {
    id: 43,

    question: "_____",

    options: [
      "Nimmst du den Bus oder fahrst du mit dem Taxi?",
      "Nehmst du den Bus oder fahrst du mit dem Taxi?",
      "Nehmst du den Bus oder fährst du mit dem Taxi?",
      "Nimmst du den Bus oder fährst du mit dem Taxi?",
    ],

    correctAnswer: 3,

    level: "A2",
  },

  {
    id: 44,

    question: "German macht Überstunden, _____ .",

    options: [
      "damit er seiner Frau einen Brillantring kaufen kann.",
      "für seine Frau einen Brillantring kaufen.",
      "um seiner Frau einen Brillantring zu kaufen können.",
      "damit seiner Frau einen Brillantring kaufen kann.",
    ],

    correctAnswer: 0,

    level: "B2",
  },

  {
    id: 45,

    question: "Gestern _____ ich dich besuchen, aber du warst nicht da.",

    options: ["durfte", "wollte", "konnte", "musste"],

    correctAnswer: 1,

    level: "A2",
  },

  {
    id: 46,

    question: "Sie kommt _____ .",

    options: ["keine", "kein", "nicht", "nein"],

    correctAnswer: 2,

    level: "A1",
  },

  {
    id: 47,

    question: "Susanne und Peter helfen _____ gegenseitig.",

    options: ["ihr", "ihnen", "sich", "ihm"],

    correctAnswer: 2,

    level: "B1",
  },

  {
    id: 48,

    question: "Heute ist Sonntag. Heute _____ ich nicht arbeiten.",

    options: ["muss", "soll", "kann", "darf"],

    correctAnswer: 0,

    level: "A2",
  },

  {
    id: 49,

    question: "Das hättest du früher sagen _____ .",

    options: ["musste", "gemusst", "gemüssen", "müssen"],

    correctAnswer: 3,

    level: "B2",
  },

  {
    id: 50,

    question: "Gestern habe ich im Kino _____ Film gesehen.",

    options: [
      "ein interessante",
      "den interessant",
      "einen interessanten",
      "interessanten",
    ],

    correctAnswer: 2,

    level: "A2",
  },
];

export default function GermanTestPage() {
  const quizTitle = "Practice Set 2";
  return (
    <QuizLearningPage
      path="/quiz/practice-set-2"
      quizTitle={quizTitle}
      eyebrow="German Practice Set 2"
      title="Timed German Practice for Grammar Consistency"
      description="Use Practice Set 2 to improve consistency across common German grammar patterns, cases, verb forms, sentence order, and vocabulary under time pressure."
      questions={practiceQuiz2}
      level="mixed A1 to B2"
      focus="consistent grammar"
      sections={[
        {
          title: "Why This Set Matters",
          body: "Practice Set 2 is designed for learners who make random mistakes even when they know the rules. It helps stabilize your grammar choices across beginner and intermediate German.",
          items: [
            "Noun gender, articles, and case endings",
            "Verb forms and modal constructions",
            "Sentence structure after connectors",
            "Accuracy under a 30-minute time limit",
          ],
        },
        {
          title: "Practical Review Method",
          body: "After completing the quiz, group mistakes into three buckets: grammar, vocabulary, and sentence logic. Revise each bucket in short focused sessions, then retake the set to track improvement.",
        },
        {
          title: "Recommended Target",
          body: "Try to reach 72 percent or higher before Practice Set 3. More important than the number is whether your mistakes become fewer and more predictable.",
        },
      ]}
      faqs={[
        {
          question: "Why do I make mistakes in topics I already studied?",
          answer: "This usually happens when recognition is stronger than active control. Timed mixed practice helps transfer rules from memory into quick usage.",
        },
        {
          question: "Should I study grammar before or after the quiz?",
          answer: "Take the quiz first for diagnosis, then study the exact grammar areas where you made repeated mistakes.",
        },
        {
          question: "Is Practice Set 2 harder than Practice Set 1?",
          answer: "It is more focused on consistency and sentence logic, so it may feel harder if your foundations are uneven.",
        },
      ]}
    />
  );
}
