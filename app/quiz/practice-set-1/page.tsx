import GermanQuiz from "@/components/ui/QuizComponent";

const practiceQuiz1 = [
  {
    id: 1,

    question: "Pierre Dumont _____ Französisch.",

    options: ["sprechen", "spreche", "spricht", "sprecht"],

    correctAnswer: 2,

    level: "A1",
  },

  {
    id: 2,

    question: "Alexandra kommt _____ Griechenland.",

    options: ["von", "aus", "vom", "in"],

    correctAnswer: 1,

    level: "A1",
  },

  {
    id: 3,

    question: "Wann _____?",

    options: [
      "fängt die Schule an",
      "fängt an die Schule",
      "Die Schule fängt an",
      "anfängt die Schule",
    ],

    correctAnswer: 0,

    level: "A1",
  },

  {
    id: 4,

    question: "Gestern _____ ich krank.",

    options: ["wart", "bin", "ist", "war"],

    correctAnswer: 3,

    level: "A1",
  },

  {
    id: 5,

    question: "_____ Sie bitte gleich anrufen?",

    options: ["Kann", "Können", "Könntet", "Könne"],

    correctAnswer: 1,

    level: "A2",
  },

  {
    id: 6,

    question: "Am 3. Mai _____ ich nach Berlin _____.",

    options: [
      "bin / geflogen",
      "habe / geflogen",
      "bin / gefliegt",
      "habe / gefliegt",
    ],

    correctAnswer: 0,

    level: "A2",
  },

  {
    id: 7,

    question: "Der Zug fährt nach Berlin. 'Verzeihung, _____?",
    options: [
      "woher fährt der Zug?",
      "wo fährt der Zug?",
      "wonach fährt der",
      "wohin fährt der Zug?",
    ],
    correctAnswer: 3,
    level: "A2",
  },

  {
    id: 8,

    question: "Ich gebe _____ Frau _____ Tasche.",

    options: ["der / ihre", "der / seine", "die / sein", "die / ihre"],

    correctAnswer: 0,

    level: "A2",
  },

  {
    id: 9,

    question: "Stellen Sie bitte meine Tasse auf _____ Tisch.",

    options: ["dem", "den", "das", "der"],

    correctAnswer: 1,

    level: "A2",
  },

  {
    id: 10,

    question: "Als Klaus jung war, _____.",

    options: [
      "er in München wohnte",
      "wohnte er in München",
      "in München wohnte er",
      "er wohnte in München",
    ],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 11,

    question: "Gib mir bitte die Schere, _____.",

    options: ["was da liegt", "die liegen da", "die da liegen", "die da liegt"],

    correctAnswer: 3,

    level: "B1",
  },

  {
    id: 12,

    question: "Wie gefällt dir _____ Pullover?",

    options: ["meine neue", "meinen neuen", "mein neuer", "mein neuen"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 13,

    question: "_____ er Hunger hatte, konnte er nicht viel essen.",

    options: ["Trotzdem", "Obwohl", "Da", "Weil"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 14,

    question: "Bitte nehmen Sie ihren Fotoapparat weg! _____!",

    options: [
      "Es darf hier nicht fotografiert werden",
      "Hier wird nicht fotografieren dürfen",
      "Hier werden nicht fotografiert",
      "Fotografieren darf hier nicht",
    ],

    correctAnswer: 0,

    level: "B2",
  },

  {
    id: 15,

    question: "Bitte nehmen Sie ihren Fotoapparat weg! _____!",

    options: [
      "Es darf hier nicht fotografiert werden",
      "Hier wird nicht fotografieren dürfen",
      "Hier werden nicht fotografiert",
      "Fotografieren darf hier nicht",
    ],

    correctAnswer: 0,

    level: "B2",
  },

  {
    id: 16,

    question: "Es ist wichtig, dass das Essen _____.",

    options: [
      "wird um 12 Uhr serviert",
      "serviert sein wird um 12 Uhr",
      "um 12 Uhr serviert wird",
      "um 12 Uhr ist serviert worden",
    ],

    correctAnswer: 2,

    level: "B2",
  },

  {
    id: 17,

    question: "Aus Fehlern lernt man. In Zukunft _____.",

    options: [
      "sind wir vorsichtiger geworden",
      "werden wir vorsichtiger sein werden",
      "wurden wir vorsichtiger",
      "werden wir vorsichtiger sein",
    ],

    correctAnswer: 3,

    level: "B2",
  },

  {
    id: 18,

    question: "Wenn ich viel Geld _____, _____.",

    options: [
      "hätte / wäre ich ausziehen",
      "hatte / zöge ich aus",
      "hätte / zog ich aus",
      "hätte / würde ich ausziehen",
    ],

    correctAnswer: 3,

    level: "B2",
  },

  {
    id: 19,

    question: "Wir freuen uns schon sehr _____, dich bald wiederzusehen.",

    options: ["dazu", "dass", "darauf", "dahin"],

    correctAnswer: 2,

    level: "B2",
  },

  {
    id: 20,

    question: "Diese Pilze sind äußerst giftig. Man kann davon sterben.",

    options: [
      "Sie müssen nicht gegessen werden.",
      "Sie dürfen auf keinen Fall gegessen werden.",
      "Sie werden nicht gegessen müssen.",
      "Sie werden nicht gegessen dürfen",
    ],

    correctAnswer: 1,

    level: "C1",
  },

  {
    id: 21,

    question: "Die Nachbarn haben berichtet, _____.",

    options: [
      "sie würden zu Hause gewesen",
      "sie zu Hause gewesen sind",
      "dass sie wären zu Hause",
      "dass sie zu Hause gewesen seien",
    ],

    correctAnswer: 3,

    level: "C1",
  },
  {
    id: 22,
    question:
      "A: Wann hast du dir denn dieses schöne Kleid gekauft? B: _____ ich letztes Jahr in Paris war.",
    options: ["Wenn", "Als", "Wann", "Wie"],
    correctAnswer: 1,
    level: "B1",
  },
  {
    id: 23,
    question:
      "Ich bin nach England gegangen, _____ ich hatte in Englisch eine Fünf.",
    options: ["denn", "dabei", "deshalb", "weil"],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 24,
    question:
      "Ich bin zu langsam gefahren, sonst _____ ich noch bei Grün über die Kreuzung gekommen.",
    options: ["war", "bin", "wäre", "habe"],
    correctAnswer: 2,
    level: "B2",
  },
  {
    id: 25,
    question: "Meine Tante ist die Schwester _____ Vaters.",
    options: ["meiner", "meinen", "mein", "meines"],
    correctAnswer: 3,
    level: "A2",
  },
];

export default function GermanTestPage() {
  const quizTitle = "Practice Set 1";
  return (
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15">
      <div className="flex flex-col items-center justify-center mt-12">
        <GermanQuiz
          questions={practiceQuiz1}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>

      <article className="max-w-4xl mx-auto mt-14 space-y-6">
        <header className="space-y-3 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            German Practice Set 1: Mixed-Level Accuracy Training
          </h1>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Practice Set 1 is designed to help you transition smoothly across
            levels from A1 to C1. Instead of focusing on a single level, this
            set tests how well you can switch grammar logic, vocabulary, and
            sentence interpretation under timed conditions.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            What This Practice Set Builds
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
            <li>Fast decision-making across mixed CEFR levels</li>
            <li>Better control of core grammar patterns in context</li>
            <li>Stronger awareness of similar-looking answer choices</li>
            <li>Confidence for real exam-style transitions between topics</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-slate-50 dark:bg-slate-800/60">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            How To Use Your Result
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Review incorrect answers by level tag. If most mistakes cluster in
            one level range, spend one revision cycle there before taking the
            next practice set. This approach makes your score meaningful, not
            just numerical.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            Quick Notes
          </h2>
          <div className="space-y-2 text-slate-600 dark:text-slate-300">
            <p>25 questions • 30 minutes • mixed A1 to C1</p>
            <p>
              Recommended target: 70 percent or higher before moving to
              Practice Set 2.
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
