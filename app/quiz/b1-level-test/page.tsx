import GermanQuiz from "@/components/ui/QuizComponent";

const germanQuizB1 = [
  {
    id: 1,
    question:
      "In ostasiatischen Ländern begrüßt man (...) mit einer Verbeugung.",
    options: ["sich", "uns", "----"],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 2,
    question: "(...) müsst (...) beeilen, sonst verpasst ihr den Zug!",
    options: ["Sie, sich", "Sie, mich", "Ihr, euch"],
    correctAnswer: 2,
    level: "B1",
  },
  {
    id: 3,
    question:
      "Er war ein schlechter Vater, er kümmerte sich nie (...) seine Kinder.",
    options: ["über", "um", "für"],
    correctAnswer: 1,
    level: "B1",
  },
  {
    id: 4,
    question:
      "Der ältere Herr hat (...) die Straßenmusikanten bei dem Bürgermeister beschwert.",
    options: ["über", "mich über", "sich über"],
    correctAnswer: 2,
    level: "B1",
  },
  {
    id: 5,
    question: "In der Paarprüfung sprechen zwei Prüfungsteilnehmer (...).",
    options: ["miteinander", "untereinander", "zwischeneinander"],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 6,
    question: "- Welche Wortfolge ist richtig? - (...).",
    options: [
      "Wer sich heutzutage nicht schon von Kindheit an mit dem Computer beschäftigt, hat später im Berufsleben keine Chance mehr.",
      "Wer beschäftigt sich heutzutage nicht schon von Kindheit an mit dem Computer, hat später im Berufsleben keine Chance mehr.",
      "Wer sich heutzutage schon von Kindheit an nicht beschäftigt mit dem Computer, der später im Berufsleben keine Chance mehr hat.",
    ],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 7,
    question: "Es handelt sich jetzt (...), möglichst wirksam zu helfen.",
    options: ["um das", "darum", "darüber"],
    correctAnswer: 1,
    level: "B1",
  },
  {
    id: 8,
    question:
      "Dass sein Sohn viel am Computer sitzt, (...) findet (...) Martin Huber gut.",
    options: ["----, ----", "es, ----", "----, es"],
    correctAnswer: 2,
    level: "B1",
  },
  {
    id: 9,
    question: "Er wollte zuerst außerhalb (...) wohnen.",
    options: ["die Stadt", "des Stadts", "der Stadt"],
    correctAnswer: 2,
    level: "B1",
  },
  {
    id: 10,
    question: "Machen Sie während (...) noch andere Dinge?",
    options: ["dem Essen", "des Essens", "das Essen"],
    correctAnswer: 1,
    level: "B1",
  },
  {
    id: 11,
    question:
      "Die Produktion am Fließband macht die Autoherstellung billiger, aber (...) wird die Arbeit der Menschen monotoner.",
    options: ["darum", "ansonsten", "dafür"],
    correctAnswer: 2,
    level: "B1",
  },
  {
    id: 12,
    question:
      "Heutzutage besitzen viele Großunternehmen kleine Firmen, die sie von Auszubildenden leiten (...).",
    options: ["lassen", "----", "sollen"],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 13,
    question:
      "Ich habe meiner Mutter jeden Tag zugeschaut, (...) sie sich im Bad schminkte.",
    options: ["als", "wenn", "wann"],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 14,
    question: "Ich war sehr stolz, als wir auf dem Berggipfel (...).",
    options: ["angekommen waren", "ankamen", "angekommen sind"],
    correctAnswer: 1,
    level: "B1",
  },
  {
    id: 15,
    question:
      "Den (...) Lehrer, den ich in meiner Schulzeit hatte, bekam ich in der (...) Klasse. (...) hatten viele meiner Mitschüler Probleme mit der Mathematik. Als Herr P. zu uns kam, war sein (...) Satz: Bei mir gibt es keine (...) Note als vier.",
    options: [
      "besten, zehnten, damals, erster, schlechtere",
      "besseren, zehnten, zuerst, letzter, schlechtere",
      "besten, fünfzehnten, zuerst, finaler, besser",
    ],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 16,
    question:
      "Für mich ist es weniger wichtig, ob ein Mensch humorvoll ist. Wie kann man das anders sagen?",
    options: [
      "Ob ein Mensch Humor hat, steht für mich nicht an erster Stelle.",
      "Ich finde es besonders wichtig, dass ein Mensch Humor hat.",
      "Wenn ein Mensch keinen Humor hat, finde ich ihn unsympathisch.",
    ],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 17,
    question: "(...) deine Entscheidung erst, wenn du nachgedacht hast.",
    options: ["Triff", "Treffe", "Treff"],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 18,
    question: "Welche Eigenschaft passt zu der Beschreibung?",
    options: ["zuverlässlich", "unkompliziert", "bescheiden"],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 19,
    question: 'Ein "Schleimer" ist jemand, der (...).',
    options: [
      "gar nicht auf sein Aussehen achtet, seine Haare selten wäscht und immer schmutzige Kleidung trägt",
      "seine Ziele zu erreichen versucht, indem er anderen Menschen ständig die schönsten, aber unehrliche Komplimente macht",
      "immer nur Komplimente hören will und keine Kritik verträgt",
    ],
    correctAnswer: 1,
    level: "B1",
  },
  {
    id: 20,
    question: "Meine Freundin hat (...) Augen, die ich je gesehen habe.",
    options: ["schönsten", "die schönsten", "die schönste"],
    correctAnswer: 1,
    level: "B1",
  },
  {
    id: 21,
    question: "Wir frühstückten an einem (...) Tisch.",
    options: ["bedeckten", "deckenen", "Gedeckten"],
    correctAnswer: 2,
    level: "B1",
  },
  {
    id: 22,
    question: "Welche Kundenäußerung ist negativ?",
    options: [
      "Ich bezahle doch keine 100 Euro für eine Sonnenbrille.",
      "Ich finde diesen Preis sehr günstig.",
      "Nach diesem Kleid habe ich schon lange gesucht.",
    ],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 23,
    question:
      "Wenn ich in der Juniorfirma nicht (...), (...) ich wichtige Dinge nicht gelernt.",
    options: [
      "gearbeitet hätte, hätte",
      "gearbeitet wäre, hätte",
      "gearbeitet habe, habe",
    ],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 24,
    question:
      "Welches Wort passt nicht? Charakter: natürlich, ehrlich, lieb, intelligent, bescheiden",
    options: ["natürlich", "ehrlich", "lieb", "intelligent"],
    correctAnswer: 3,
    level: "B1",
  },
  {
    id: 25,
    question: "Mein Pullover muss mal wieder (...)!",
    options: ["gewaschen sein", "gewaschen wurden", "gewaschen werden"],
    correctAnswer: 2,
    level: "B1",
  },
];

export default function GermanTestPage() {
  const quizTitle = "B1 Level German Test";
  return (
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15  ">
      <div className="flex flex-col items-center justify-center mt-12">
        <GermanQuiz
          questions={germanQuizB1}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>

      <article className="max-w-4xl mx-auto mt-14 space-y-6">
        <header className="text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            B1 German Level Guide: Reaching True Independent Communication
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            B1 is a major milestone in German learning. At this level, you are
            expected to handle real conversations, explain your opinions, and
            understand clear standard language on familiar topics. If A2 is
            survival German, B1 is independent German.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-slate-50 dark:bg-slate-800/60">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              What B1 Means in Practice
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              B1 learners can deal with travel situations, discuss familiar
              themes, produce connected text on experiences, and describe goals
              and reasons. This level is widely required for vocational tracks,
              integration pathways, and stronger exam progression.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              Who Benefits Most from This B1 Test
            </h2>
            <ul className="space-y-2 text-slate-600 dark:text-slate-300 list-disc pl-5">
              <li>Learners transitioning from A2 to intermediate German</li>
              <li>Students preparing for Goethe B1 style questions</li>
              <li>Job seekers needing stronger practical communication</li>
              <li>Anyone wanting a realistic B1 checkpoint</li>
            </ul>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-white dark:bg-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            B1 Skills That Matter Most
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Sentence Complexity
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Better control of connectors, dependent clauses, and structure
                in statements, explanations, and comparisons.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Precision in Grammar
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Correct use of cases, reflexive verbs, tense patterns, and
                sentence transformations found in intermediate exams.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Contextual Reading
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Understanding intent, tone, and logic in announcements,
                messages, and short informative passages.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Practical Fluency
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Expressing personal viewpoints, giving reasons, and handling
                everyday social and workplace communication.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-slate-50 dark:bg-slate-800/60">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            About This B1 Quiz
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
                Intermediate Logic
              </p>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            This B1 quiz emphasizes grammar in context, sentence flow, and
            practical comprehension rather than isolated memorization. Use your
            result to identify weak points and then revise with level-specific
            reading and writing exercises.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-white dark:bg-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Quick B1 FAQ
          </h2>
          <div className="space-y-4 text-slate-600 dark:text-slate-300">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Is B1 considered conversational German?
              </h3>
              <p>
                Yes. B1 typically indicates independent communication in many
                real-world situations, though advanced nuance still needs work.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                How much vocabulary should I know at B1?
              </h3>
              <p>
                Learners often work with around 2000 words, but active usage and
                context understanding are more important than raw numbers.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                What score suggests I am close to B2?
              </h3>
              <p>
                Reaching 75 percent or higher consistently under timed
                conditions is a strong sign of B1 stability.
              </p>
            </div>
          </div>
        </section>
      </article>

    </main>
  );
}
