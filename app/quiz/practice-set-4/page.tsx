import GermanQuiz from "@/components/ui/QuizComponent";

const practiceQuiz4 = [
  {
    id: 76,
    question: "Das Haus _____ gestern sehr gut gebaut.",
    options: ["wird", "seid", "wurde", "wurd"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 77,
    question: "Welches Satzende ist richtig?",
    options: [
      "Petra kommt total stressig nach Hause.",
      "Petra kommt total stressiert nach Hause.",
      "Petra kommt total stressend nach Hause.",
      "Petra kommt total gestresst nach Hause.",
    ],
    correctAnswer: 3,
    level: "A1",
  },
  {
    id: 78,
    question: "Hast du das Buch schon gesehen?",
    options: [
      "Ja, jegliche Bücher gibt es jetzt überall.",
      "Ja, manche Bücher gibt es jetzt überall.",
      "Ja, welche Bücher gibt es jetzt überall.",
      "Ja, solche Bücher gibt es jetzt überall.",
    ],
    correctAnswer: 3,
    level: "A2",
  },
  {
    id: 79,
    question: "Welcher Satz ist richtig?",
    options: [
      "In der Firma wird oft diskutieren.",
      "In der Firma wird oft diskutiert.",
      "In der Firma wurd oft diskutiert.",
      "In der Firma wird oft diskutieren wurde.",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 80,
    question:
      "Welcher Satz hat die gleiche Bedeutung: Ich habe die Fähigkeit zu fliegen.",
    options: [
      "Ich könnte fliegen.",
      "Ich kann fliegen.",
      "Ich muss fliegen.",
      "Ich kann fliegen müssen.",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 81,
    question: "Ich interessiere mich _____ Musik.",
    options: ["für", "an", "über", "mit"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 82,
    question: "Er wartet schon lange _____ den Bus.",
    options: ["für", "auf", "mit", "an"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 83,
    question: "Sie spricht besser Deutsch _____ Englisch.",
    options: ["wie", "als", "so", "denn"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 84,
    question: "Ich bleibe zu Hause, _____ es regnet.",
    options: ["weil", "damit", "obwohl", "sonst"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 85,
    question: "Das ist der Mann, _____ ich gestern getroffen habe.",
    options: ["den", "dem", "der", "dessen"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 86,
    question: "Ich freue mich _____ deinen Besuch.",
    options: ["auf", "über", "für", "mit"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 87,
    question: "Er hat Angst, _____ er die Prüfung nicht besteht.",
    options: ["dass", "ob", "weil", "wenn"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 88,
    question: "Kannst du mir bitte _____ helfen?",
    options: ["etwas", "etwa", "irgend", "nichts"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 89,
    question: "Wir haben _____ Zeit für eine Pause.",
    options: ["kein", "keine", "nicht", "nichts"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 90,
    question: "Er kommt heute _____ später.",
    options: [
      "ein bisschen",
      "ein bisschenes",
      "ein bisschenem",
      "ein bisserl",
    ],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 91,
    question: "Ich habe keine Lust, _____ auszugehen.",
    options: ["heute", "jetzt", "dann", "noch"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 92,
    question: "Wir fahren morgen _____ Zug.",
    options: ["mit dem", "mit den", "bei dem", "auf den"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 93,
    question: "Er arbeitet, _____ seine Familie zu unterstützen.",
    options: ["um", "damit", "weil", "dass"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 94,
    question: "Sie hat das Essen _____ vorbereitet.",
    options: ["selbst", "selber", "eigen", "eigenen"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 95,
    question: "Ich kann heute nicht kommen, _____ ich krank bin.",
    options: ["weil", "damit", "obwohl", "sonst"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 96,
    question: "Er liest ein Buch, _____ sehr interessant ist.",
    options: ["der", "das", "den", "dem"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 97,
    question: "Wir bleiben hier, _____ es dunkel wird.",
    options: ["bis", "wenn", "nachdem", "während"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 98,
    question: "Ich habe das Auto _____ repariert.",
    options: ["selbst", "selber", "eigen", "eigenen"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 99,
    question: "Er spricht so leise, _____ man ihn kaum hört.",
    options: ["dass", "weil", "obwohl", "wenn"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 100,
    question: "Welcher Satz ist richtig?",
    options: [
      "Ich habe gestern viel gelernt.",
      "Ich bin gestern viel gelernt.",
      "Ich habe gestern viel lernen.",
      "Ich bin gestern viel lernen.",
    ],
    correctAnswer: 0,
    level: "A1",
  },
];

export default function GermanTestPage() {
  const quizTitle = "Practice Set 4";
  return (
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15">
      <div className="flex flex-col items-center justify-center mt-12">
        <GermanQuiz
          questions={practiceQuiz4}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>

      <article className="max-w-4xl mx-auto mt-14 space-y-6">
        <header className="space-y-3 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            German Practice Set 4: Final Mixed-Level Readiness Check
          </h1>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Practice Set 4 functions as a final mixed checkpoint before you move
            into targeted level preparation. It combines familiar and tricky
            structures to test your concentration, control, and consistency.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            What This Final Set Evaluates
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
            <li>Accuracy under continuous timed pressure</li>
            <li>Grammar flexibility across multiple CEFR bands</li>
            <li>Reading attention to detail and distractors</li>
            <li>Overall readiness for focused exam-level practice</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-slate-50 dark:bg-slate-800/60">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            Next Step After This Quiz
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Use your result as a placement signal. If your mistakes are mostly
            in beginner items, return to A-level revision. If errors are mostly
            in complex structures, shift to B2 and C1 focused drills.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            Quick Notes
          </h2>
          <div className="space-y-2 text-slate-600 dark:text-slate-300">
            <p>25 questions • 30 minutes • mixed A1 to A2 with revision value</p>
            <p>
              Recommended target: maintain 75 percent plus across two attempts.
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
