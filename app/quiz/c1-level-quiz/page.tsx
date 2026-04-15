import GermanQuiz from "@/components/ui/QuizComponent";

const germanQuizC1 = [
  {
    id: 1,
    question:
      "Die Ergebnisse der Studie lassen darauf schließen, dass die These nicht eindeutig _____ ist.",
    options: ["belegbar", "belegt", "belegen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 2,
    question:
      "Er äußerte sich zurückhaltend, um keinen Anlass zu weiterer Kritik _____.",
    options: ["zu geben", "gegeben", "zu geben sein"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 3,
    question:
      "Die unter enormem Zeitdruck _____ Entscheidung erwies sich im Nachhinein als problematisch.",
    options: ["getroffene", "getroffenes", "getroffenen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 4,
    question:
      "Die Annahme, man könne das Problem kurzfristig lösen, hat sich als _____ erwiesen.",
    options: ["trügerisch", "täuschend", "irreführend gewesen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 5,
    question: "Er war bestrebt, die Diskussion in konstruktive Bahnen _____.",
    options: ["zu lenken", "gelenkt", "lenkend"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 6,
    question:
      "Die Frage ist weniger, ob wir handeln sollten, _____ vielmehr, wie wir es tun.",
    options: ["als", "sondern", "jedoch"],
    correctAnswer: 1,
    level: "C1",
  },
  {
    id: 7,
    question:
      "Angesichts der vorliegenden Daten erscheint eine Revision der Strategie _____.",
    options: ["unumgänglich", "unabdingbar gewesen", "unmöglich"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 8,
    question:
      "Der Autor verzichtet bewusst darauf, seine Position explizit _____.",
    options: ["darzulegen", "dargelegt", "darlegen zu sein"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 9,
    question:
      "Die Debatte wurde durch mehrere sachfremde Argumente unnötig _____.",
    options: ["verzerrt", "verzerren", "verzerrend"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 10,
    question:
      "Es bedarf einer differenzierten Betrachtung, um der Komplexität des Sachverhalts _____ zu werden.",
    options: ["gerecht", "gerechtfertigt", "gerecht werden zu können"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 11,
    question:
      "Die Kritik zielte weniger auf die Maßnahme selbst als auf deren _____ Umsetzung.",
    options: ["mangelhafte", "mangelnden", "mangelhaft"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 12,
    question:
      "Er sah sich außerstande, die Verantwortung für die Entscheidung _____ zu übernehmen.",
    options: ["vollumfänglich", "vollständig", "völlig"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 13,
    question:
      "Die These ist insofern problematisch, _____ sie zentrale Aspekte außer Acht lässt.",
    options: ["als", "dass", "weil"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 14,
    question:
      "Seine Argumentation wirkte schlüssig, war jedoch bei näherer Betrachtung nicht frei von _____.",
    options: ["Widersprüchen", "Widersprüche", "widersprüchlich"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 15,
    question:
      "Die Studie erhebt nicht den Anspruch, allgemeingültige Aussagen _____.",
    options: ["zu liefern", "geliefert zu haben", "liefernd"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 16,
    question:
      "Er reagierte auf die Vorwürfe mit einer Gelassenheit, die durchaus als _____ zu bezeichnen ist.",
    options: ["bemerkenswert", "bemerkenswerte", "bemerkenswerten"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 17,
    question:
      "Die Umsetzung des Projekts scheiterte weniger an fehlenden Mitteln als an _____ Abstimmungen.",
    options: ["unzureichenden", "unzureichende", "unzureichend"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 18,
    question:
      "Er ließ keinen Zweifel daran, dass er zu einem Kompromiss _____ sei.",
    options: ["bereit", "bereitwillig", "bereit gewesen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 19,
    question:
      "Die Diskussion nahm eine Wendung, die in dieser Form kaum _____ war.",
    options: ["absehbar", "vorhergesehen", "voraussagen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 20,
    question:
      "Die Argumente wurden so vorgetragen, dass sie den Eindruck von Objektivität _____.",
    options: ["vermittelten", "vermitteln", "vermittelt"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 21,
    question:
      "Er sah sich mit einer Vielzahl an Problemen konfrontiert, deren Lösung alles andere als _____ war.",
    options: ["trivial", "einfach gewesen", "vereinfachend"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 22,
    question:
      "Die Entscheidung wurde getroffen, ohne die langfristigen Konsequenzen hinreichend _____ zu haben.",
    options: ["bedacht", "bedenken", "bedenkend"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 23,
    question:
      "Seine Ausführungen ließen erkennen, dass er mit der Materie bestens _____ war.",
    options: ["vertraut", "vertraulich", "vertraut gewesen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 24,
    question:
      "Die Kritik an dem Vorhaben erwies sich im Nachhinein als durchaus _____.",
    options: ["berechtigt", "berechtigend", "gerechtfertigt gewesen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 25,
    question:
      "Der Text zeichnet sich durch eine präzise und zugleich _____ Sprache aus.",
    options: ["differenzierte", "differenzierend", "differenziert"],
    correctAnswer: 0,
    level: "C1",
  },
];


export default function GermanTestPage() {
  const quizTitle = "C1 Level German Test";
  return (
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15  ">
      <div className="flex flex-col items-center justify-center mt-12">
        <GermanQuiz
          questions={germanQuizC1}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>

      <article className="max-w-4xl mx-auto mt-14 space-y-6">
        <header className="text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            C1 German Level Guide: Advanced Precision for Real Academic and Professional Contexts
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            C1 marks advanced command of German. You can process demanding
            texts, follow subtle arguments, and express yourself fluently with
            structured clarity. This page helps you understand C1 expectations
            and includes a timed quiz to test your high-level accuracy.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-slate-50 dark:bg-slate-800/60">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              What C1 Represents
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              At C1, you are expected to use language flexibly and effectively
              for social, academic, and professional purposes. The emphasis is
              on precision, coherence, and style rather than simple correctness.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              Who Should Use This C1 Page
            </h2>
            <ul className="space-y-2 text-slate-600 dark:text-slate-300 list-disc pl-5">
              <li>B2 learners preparing for advanced certifications</li>
              <li>Applicants for German-medium higher education</li>
              <li>Professionals requiring formal language confidence</li>
              <li>Students aiming for high-precision language performance</li>
            </ul>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-white dark:bg-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Critical Competencies at C1
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Advanced Text Processing
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Following layered arguments, identifying implication, and
                understanding rhetorical choices across sophisticated materials.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Precision in Expression
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Selecting exact vocabulary, controlling tone, and presenting
                nuanced positions with linguistic confidence.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Structural Coherence
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Organizing ideas logically across longer responses, using smooth
                transitions and context-appropriate connectors.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Error Sensitivity
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Detecting subtle inaccuracies in collocation, register, and
                grammar choices that change meaning quality.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-slate-50 dark:bg-slate-800/60">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            About This C1 Quiz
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
                Nuance + Logic
              </p>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            The C1 test challenges you with subtle distinctions, formal
            structures, and context-heavy interpretation. A strong result means
            your language system is stable enough for higher-order communication
            tasks, not just textbook exercises.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-white dark:bg-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Quick C1 FAQ
          </h2>
          <div className="space-y-4 text-slate-600 dark:text-slate-300">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Is C1 close to fluency?
              </h3>
              <p>
                Yes. C1 usually reflects advanced functional fluency with strong
                flexibility across complex communication scenarios.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Can I move from B2 to C1 quickly?
              </h3>
              <p>
                It is possible with intensive, structured practice, but C1 often
                requires sustained exposure to formal and abstract German.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                What is a strong C1 target score?
              </h3>
              <p>
                Around 80 percent under timed conditions is a strong signal of
                reliable C1-level command.
              </p>
            </div>
          </div>
        </section>
      </article>

    </main>
  );
}
