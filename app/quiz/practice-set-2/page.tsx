import GermanQuiz from "@/components/ui/QuizComponent";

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

    question: "Gestern _____ sie im Schwimmbad.",

    options: ["blieb", "bleib", "ist geblieben", "blieben"],

    correctAnswer: 3,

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
      "für seine Frau einen Brillantring kaufen.",
      "um seiner Frau einen Brillantring zu kaufen können.",
      "damit er seiner Frau einen Brillantring kaufen kann.",
      "damit er seiner Frau einen Brillantring kauft.",
    ],

    correctAnswer: 2,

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
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15">
      <div className="flex flex-col items-center justify-center mt-12">
        <GermanQuiz
          questions={practiceQuiz2}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>

      <article className="max-w-4xl mx-auto mt-14 space-y-6">
        <header className="space-y-3 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            German Practice Set 2: Strengthen Consistency Under Time Pressure
          </h1>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Practice Set 2 continues mixed-level training with a stronger focus
            on grammar precision and sentence structure recognition. It is ideal
            for learners who want fewer random mistakes and more stable scores
            across different question types.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            Why This Set Matters
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
            <li>Improves stability in mixed-level grammar decisions</li>
            <li>Reinforces noun gender, cases, and verb forms in context</li>
            <li>Builds speed without sacrificing accuracy</li>
            <li>Helps close gaps before moving to higher-level material</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-slate-50 dark:bg-slate-800/60">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            Practical Review Method
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            After completing the quiz, group mistakes into three buckets:
            grammar, vocabulary, and sentence logic. Revise each bucket in short
            focused sessions, then retake the set to track improvement.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            Quick Notes
          </h2>
          <div className="space-y-2 text-slate-600 dark:text-slate-300">
            <p>25 questions • 30 minutes • mixed A1 to B2 coverage</p>
            <p>
              Recommended target: 72 percent or higher before Practice Set 3.
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
