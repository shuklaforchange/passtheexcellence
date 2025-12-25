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
  const quizTitle = "A1 Level German Test";
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
        A1 Level German Test
      </h1>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <GermanQuiz questions={practiceQuiz2} quizTitle={quizTitle} />
      </div>
    </main>
  );
}
