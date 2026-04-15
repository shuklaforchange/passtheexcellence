import GermanQuiz from "@/components/ui/QuizComponent";

const germanQuizB2 = [
  {
    id: 1,
    question: "Der Vertrag muss spätestens bis morgen _____ werden.",
    options: [
      "unterschrieben sein",
      "unterschrieben werden",
      "unterschrieben worden",
    ],
    correctAnswer: 1,
    level: "B2",
  },
  {
    id: 2,
    question:
      "Hätte er mehr Zeit gehabt, _____ er das Projekt sorgfältiger vorbereitet.",
    options: ["hat", "hätte", "würde"],
    correctAnswer: 1,
    level: "B2",
  },
  {
    id: 3,
    question:
      "Die Entscheidung wurde ohne Rücksicht _____ die möglichen Folgen getroffen.",
    options: ["auf", "über", "mit"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 4,
    question:
      "Das ist eine Angelegenheit, _____ wir uns noch ausführlich beschäftigen müssen.",
    options: ["mit der", "über die", "von der"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 5,
    question: "Er war nicht bereit, die Verantwortung _____ zu übernehmen.",
    options: ["dafür", "dazu", "darüber"],
    correctAnswer: 1,
    level: "B2",
  },
  {
    id: 6,
    question:
      "Die ausländischen Studenten müssen sich an die neuen Regelungen _____.",
    options: ["gewöhnen", "gewohnt sein", "gewohnt haben"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 7,
    question: "Je länger man wartet, _____ schwieriger wird die Situation.",
    options: ["desto", "umso", "je"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 8,
    question:
      "Er sprach so überzeugend, _____ niemand seine Argumente infrage stellte.",
    options: ["dass", "weil", "obwohl"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 9,
    question: "Die Mitarbeiter forderten eine _____ der Arbeitsbedingungen.",
    options: ["Verbessern", "Verbesserung", "verbesserte"],
    correctAnswer: 1,
    level: "B2",
  },
  {
    id: 10,
    question:
      "Das unter großem Druck _____ Ergebnis war nicht zufriedenstellend.",
    options: ["entstandene", "entstandenes", "entstandenen"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 11,
    question:
      "Sie warf ihm vor, sich nicht ausreichend _____ das Team zu engagieren.",
    options: ["für", "an", "mit"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 12,
    question:
      "Die Präsentation hätte überzeugender sein können, _____ sie besser strukturiert gewesen wäre.",
    options: ["wenn", "falls", "ob"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 13,
    question:
      "Der Manager bestand darauf, _____ die Besprechung pünktlich beginne.",
    options: ["dass", "ob", "weil"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 14,
    question:
      "Die Zahl der Arbeitslosen ist im Vergleich _____ dem Vorjahr gestiegen.",
    options: ["zu", "mit", "bei"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 15,
    question:
      "Er reagierte gelassen, _____ die Situation äußerst angespannt war.",
    options: ["obwohl", "weil", "damit"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 16,
    question:
      "Die Teilnehmer zeigten großes Interesse _____ dem neuen Konzept.",
    options: ["an", "für", "über"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 17,
    question: "Das ist eine Entscheidung, die gut _____ überlegt sein sollte.",
    options: ["durch", "aus", "ein"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 18,
    question:
      "Er konnte sich nicht erinnern, _____ er den Termin verschoben hatte.",
    options: ["warum", "dass", "ob"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 19,
    question:
      "Die Diskussion drehte sich hauptsächlich _____ finanzielle Fragen.",
    options: ["um", "über", "für"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 20,
    question: "Sie äußerte Zweifel _____ der Zuverlässigkeit der Quelle.",
    options: ["an", "über", "für"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 21,
    question: "Das Problem ist komplexer, _____ es zunächst schien.",
    options: ["als", "wie", "denn"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 22,
    question:
      "Er war der Meinung, man müsse die Situation differenziert _____.",
    options: ["betrachten", "betrachtet", "betrachtend"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 23,
    question:
      "Die Kritik war berechtigt, auch wenn sie nicht diplomatisch _____ wurde.",
    options: ["geäußert", "äußerte", "geäußert worden"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 24,
    question: "Man war sich einig, dass weitere Maßnahmen erforderlich _____.",
    options: ["seien", "sind", "waren"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 25,
    question:
      "Die unter Zeitdruck _____ Entscheidung hatte weitreichende Konsequenzen.",
    options: ["getroffene", "getroffenes", "getroffenen"],
    correctAnswer: 0,
    level: "B2",
  },
];


export default function GermanTestPage() {
  const quizTitle = "B2 Level German Test";
  return (
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15  ">
      <div className="flex flex-col items-center justify-center mt-12">
        <GermanQuiz
          questions={germanQuizB2}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>

      <article className="max-w-4xl mx-auto mt-14 space-y-6">
        <header className="text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            B2 German Level Guide: From Intermediate to Confident Advanced Use
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            B2 is where your German becomes sharper, more accurate, and more
            professional. You can discuss abstract topics, follow arguments, and
            communicate with less effort. This page explains B2 expectations and
            includes a targeted quiz to evaluate your upper-intermediate control.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-slate-50 dark:bg-slate-800/60">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              Why B2 Is a Turning Point
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              At B2, you are expected to engage with complex texts, present
              arguments logically, and adapt language to context. Many academic,
              workplace, and migration pathways use B2 as a practical threshold
              for functional fluency.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              This B2 Quiz Is Best For
            </h2>
            <ul className="space-y-2 text-slate-600 dark:text-slate-300 list-disc pl-5">
              <li>B1 graduates preparing for advanced grammar</li>
              <li>Students targeting Goethe or TELC B2 style exams</li>
              <li>Professionals needing stronger German accuracy</li>
              <li>Learners measuring progress before C1</li>
            </ul>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-white dark:bg-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            B2 Competencies You Should Develop
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Nuanced Grammar
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Passive voice, Konjunktiv structures, nominalization, complex
                clause linking, and precise preposition usage.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Formal Register Handling
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Switching tone for polite requests, written communication, and
                professional or academic contexts.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Argumentative Language
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Supporting and challenging ideas with cohesive, structured, and
                context-sensitive sentence patterns.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Reading Depth
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Interpreting stance, implication, and text organization in
                opinion pieces, reports, and formal announcements.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-slate-50 dark:bg-slate-800/60">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            About This B2 Quiz
          </h2>
          <div className="grid sm:grid-cols-3 gap-4 mb-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-700">
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Questions
              </p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">
                25 MCQs
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-700">
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Time Limit
              </p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">
                30 Minutes
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-700">
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Focus
              </p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">
                Accuracy + Nuance
              </p>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            The B2 quiz targets advanced grammar decisions, collocations, and
            contextual logic. Your score can indicate whether you are close to
            C1-level preparation or still need deeper control in B2 grammar and
            reading interpretation.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-white dark:bg-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Quick B2 FAQ
          </h2>
          <div className="space-y-4 text-slate-600 dark:text-slate-300">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Is B2 enough for studying in Germany?
              </h3>
              <p>
                Many pathways require B2 or C1 depending on institution and
                course type, so B2 is often a critical stepping stone.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                What score should I target before C1?
              </h3>
              <p>
                Consistent 75 to 80 percent in timed quizzes usually indicates a
                solid B2 base for beginning C1 preparation.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Which mistake is most common at B2?
              </h3>
              <p>
                Learners often know the rule but miss context-specific usage,
                especially with prepositions and fixed expressions.
              </p>
            </div>
          </div>
        </section>
      </article>

    </main>
  );
}
