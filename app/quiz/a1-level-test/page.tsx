import GermanQuiz from "@/components/ui/QuizComponent";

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
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15">
      <div className="flex flex-col items-center justify-center mt-12">
        <GermanQuiz
          questions={germanQuizA1}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>

      <article className="max-w-4xl mx-auto mt-14 space-y-6">
        <header className="text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            A1 German Level Guide: Your First Real Step Into German
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            A1 is the beginner stage of German, but it is not &quot;easy German.&quot;
            It is where you build the foundation for everything that comes
            later: introducing yourself, asking basic questions, understanding
            signs, and handling simple daily conversations. This page gives you
            a complete A1 roadmap and a timed quiz so you can test your level
            immediately.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-slate-50 dark:bg-slate-800/60">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              What A1 Means in CEFR
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              At A1, you can understand and use everyday expressions, talk
              about personal details, and communicate in familiar situations as
              long as the other person speaks slowly and clearly. It is ideal
              for complete beginners preparing for Goethe A1, language school
              entry checks, or a first structured learning plan.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              Who Should Take This A1 Quiz
            </h2>
            <ul className="space-y-2 text-slate-600 dark:text-slate-300 list-disc pl-5">
              <li>Absolute beginners in German</li>
              <li>Students restarting after a long break</li>
              <li>Learners preparing for Goethe or TELC A1 basics</li>
              <li>Anyone checking if they are ready for A2</li>
            </ul>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-white dark:bg-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Core Skills You Should Master at A1
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Grammar Basics
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Present tense verb forms, nominative and accusative, simple word
                order, modal verbs like konnen and mussen, and essential
                articles.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Everyday Vocabulary
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Greetings, numbers, family, food, transport, home, health, and
                common verbs for daily tasks and routines.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Reading and Listening
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Understanding simple notices, short messages, and routine
                questions in predictable real-life contexts.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Speaking and Writing
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Introducing yourself, asking basic personal questions, and
                writing short forms or simple personal notes.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-slate-50 dark:bg-slate-800/60">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            About This A1 Quiz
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
                Grammar + Usage
              </p>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            The A1 quiz checks practical beginner German: articles, pronouns,
            sentence patterns, essential verbs, and basic comprehension. Treat
            your score as a diagnostic tool. If you make repeated mistakes in
            one grammar area, review that topic first before attempting A2.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 bg-white dark:bg-slate-900">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Quick A1 FAQ
          </h2>
          <div className="space-y-4 text-slate-600 dark:text-slate-300">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                What score is good for A1?
              </h3>
              <p>
                Aiming for at least 70 percent is a healthy benchmark before
                moving to A2-level material.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                How often should I take this quiz?
              </h3>
              <p>
                Once a week is ideal. Use your incorrect answers to build your
                weekly revision list.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Is this useful for Goethe A1 preparation?
              </h3>
              <p>
                Yes. It helps reinforce core grammar and vocabulary required for
                A1 exam-style communication tasks.
              </p>
            </div>
          </div>
        </section>
      </article>

    </main>
  );
}
