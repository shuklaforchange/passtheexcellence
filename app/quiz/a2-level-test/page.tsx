import GermanQuiz from "@/components/ui/QuizComponent";

const germanQuizA2 = [
  {
    id: 1,
    question: "Er hat (...) Bauch.",
    options: ["einen dicken", "einer dicker", "einen dicker"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 2,
    question: "Gaby will Modell werden, weil (...).",
    options: [
      "sie mag schöne Kleider",
      "sie schöne Kleider mag",
      "mag sie schöne Kleider",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 3,
    question:
      "Manfred soll noch ein Jahr warten, sagen die Eltern, aber (...).",
    options: [
      "er die Schule verlassen will",
      "will er die Schule verlassen",
      "er will die Schule verlassen",
    ],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 4,
    question: "Wir ärgern (...) das schlechte Fernsehprogramm.",
    options: ["sich über", "uns über", "sich auf"],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 5,
    question: "Wenn er Probleme (...), (...) er mich sicher anrufen.",
    options: [
      "hätte, würde",
      "hättet, würdet",
      "hatte, würde",
    ],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 6,
    question: "Die Kinder (...) von der Mutter (...).",
    options: [
      "wurden, wecken",
      "werden, geweckt",
      "würden, geweckt",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 7,
    question:
      "- Welches Wort passt zum Thema «Auto» nicht? - (...).",
    options: [
      "Der Reifen",
      "Der Verkehr",
      "Die Tankstelle",
      "Die Niederschrift",
    ],
    correctAnswer: 3,
    level: "A2",
  },
  {
    id: 8,
    question:
      "Morgen gehen wir ins Theater. Ich freue (...) schon (...).",
    options: [
      "mich, darauf",
      "sich, darauf",
      "mich, auf das",
    ],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 9,
    question: "Die Freundin (...) ist Stewardess von Beruf.",
    options: [
      "Bruder",
      "meines älteren Bruders",
      "mein älterer Bruder",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 10,
    question:
      "Sandra durfte im Zimmer bleiben, (...) sie die Erwachsenen störte.",
    options: ["obwohl", "weil", "denn"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 11,
    question:
      "Die Kinder (...) beim Essen nicht sprechen.",
    options: ["durften", "dürften", "durftet"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 12,
    question:
      "Ich habe keine Lust, mit der Arbeit (...).",
    options: ["anfangen", "zu anfangen", "anzufangen"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 13,
    question:
      "Ich mache Urlaub auf einer Insel, (...) Bewohner sehr freundlich sind.",
    options: ["deren", "die", "dessen"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 14,
    question:
      "Ich habe sie gefragt, (...) sie eine Arbeitserlaubnis hat.",
    options: ["ob", "wie", "----"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 15,
    question:
      "Wegen (...) fahren die Busse und Straßenbahnen nicht.",
    options: ["den Streik", "dem Streik", "des Streiks"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 16,
    question:
      "Sie arbeitet im Ausland, (...).",
    options: [
      "um interessante Leute kennen zu lernen",
      "um interessante Leute lernen zu kennen",
      "um interessante Leute kennen lernen",
    ],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 17,
    question:
      "Im Theater langweile ich (...) meistens.",
    options: ["mich", "mir", "sich"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 18,
    question:
      "Meine Freundin heiratet bald. Ich weiß noch nicht, was ich (...) schenken könnte.",
    options: ["sie", "ihr", "ihm"],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 19,
    question:
      "Kennst du meinen Freund Peter, mit (...) ich im Urlaub war.",
    options: ["welchem", "damit", "dem"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 20,
    question:
      "Das Restaurant ist immer voll. Wir müssen einen Tisch (...) lassen.",
    options: ["beantragen", "bestellen", "reservieren"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 21,
    question:
      "In Deutschland (...) wir 30 Millionen Tonnen (...) auf dem Müll. Ein großer (...) davon wurde industriell (...). Das (...) Arbeitskraft, Energie und (...). Dabei gibt es (...) für Glas, Papier und (...) eine viel bessere (...), nämlich das Recycling.",
    options: [
      "landen, Produkts, Prozent, hergestellt, bedeutet, Rohstoffe, immer, Bierdosen, Entscheidung",
      "landen, Abfälle, Teil, produziert, kostet, Rohstoffe, zum Beispiel, Blechdosen, Lösung",
      "schicken, Abfälle, Prozent, produziert, ist, Stoffe, zum Beispiel, Flaschen, Ablösung",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 22,
    question:
      "Wenn man mehr Stunden am Tag arbeitet, als man sonst muss, macht man (...).",
    options: ["Schichtarbeit", "Überstunden", "Gehalt"],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 23,
    question:
      "- In Deutschland dürfen alle Personen über 18 Jahre wählen. Wie kann man das anders sagen?",
    options: [
      "Vor 18 Jahren durften in Deutschland alle Personen wählen.",
      "In Deutschland dürfen alle Personen nach 18 Jahren wählen.",
      "Nur Personen, die mindestens 18 Jahre alt sind, dürfen in Deutschland wählen.",
    ],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 24,
    question:
      "Immer mehr Ausländer (...) nach Deutschland (...) oder beantragen hier politisches (...). (...) sind die (...) Deutschen für eine Änderung des Ausländer- und (...). Sie glauben, dass es für sie in Zukunft (...) nicht genug (...) und Wohnungen geben wird.",
    options: [
      "dürfen, auswandern, Asyl, deshalb, vielen, Gesetzes, sonst, Beschäftigungsstellen",
      "möchten, kommen, Asyl, darum, Mehrheit, Asylgesetz, anderenfalls, Beschäftigung",
      "wollen, einwandern, Asyl, deshalb, meisten, Asylgesetzes, sonst, Arbeitsstellen",
    ],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 25,
    question:
      "Ich gehe ins Schwimmbad. Willst du (...) kommen?",
    options: ["aus", "weg", "mit"],
    correctAnswer: 2,
    level: "A2",
  },
];




export default function GermanTestPage() {
  const quizTitle = "A2 Level German Test";
  return (
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15">
      <div className="flex flex-col items-center justify-center mt-12">
        <GermanQuiz
          questions={germanQuizA2}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>

      <article className="max-w-4xl mx-auto mt-14 space-y-6">
        <header className="text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            A2 German Level Explained: Build Confidence Beyond Basics
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            A2 is where German starts becoming practical for everyday life. You
            move from memorized phrases to flexible communication about work,
            travel, shopping, family, and routines. This guide shows what A2
            really means, what to study, and how to use the quiz below to check
            your readiness for B1.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-slate-50 dark:bg-slate-800/60">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              What Changes from A1 to A2
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              At A2, you can handle more complete sentences, understand frequent
              expressions in context, and describe simple experiences and
              immediate needs. You are no longer only reacting; you are starting
              to express opinions in short but meaningful ways.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              Ideal Learner for This Page
            </h2>
            <ul className="space-y-2 text-slate-600 dark:text-slate-300 list-disc pl-5">
              <li>Students who already completed A1 topics</li>
              <li>Goethe A2 and TELC A2 test candidates</li>
              <li>Learners preparing for simple life situations in German</li>
              <li>Anyone checking transition readiness for B1</li>
            </ul>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-white dark:bg-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Key A2 Competencies You Need
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Stronger Grammar Control
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Separable verbs, modal constructions, subordinate clauses with
                weil or dass, relative pronouns, and past tense usage in common
                contexts.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Functional Vocabulary
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Work and education, appointments, public transport, health,
                basic services, and communication in routine social settings.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Communication Range
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Asking for clarification, giving short reasons, comparing options,
                and explaining simple plans and preferences.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Reading for Meaning
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Understanding short articles, instructions, notices, and messages
                with familiar but slightly varied sentence structures.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-slate-50 dark:bg-slate-800/60">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            About This A2 Quiz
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
                Applied Grammar
              </p>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            This A2 test is designed around real progression markers: sentence
            building, connectors, practical vocabulary, and contextual grammar.
            If your score is below target, inspect repeated errors and revise in
            units. Progress at A2 comes from consistency more than speed.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-white dark:bg-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Quick A2 FAQ
          </h2>
          <div className="space-y-4 text-slate-600 dark:text-slate-300">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Is A2 enough for daily life in German?
              </h3>
              <p>
                For simple and predictable situations, yes. For academic or
                professional communication, B1 and above is usually needed.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                What score should I target before B1?
              </h3>
              <p>
                Try to maintain 70 to 80 percent in timed attempts before moving
                to intermediate-level grammar and long texts.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                How should I use this quiz best?
              </h3>
              <p>
                First attempt for diagnosis, second attempt after revision,
                third attempt under strict time pressure.
              </p>
            </div>
          </div>
        </section>
      </article>

    </main>
  );
}