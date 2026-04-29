import GermanQuiz from "@/components/ui/QuizComponent";

const practiceQuiz3 = [
  {
    id: 51,
    question: "Jeder Mensch ist verantwortlich _____ das, was er macht.",
    options: ["mit", "für", "auf", "durch"],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 52,
    question: "Unser Fußballspiel haben wir wegen _____ verschoben.",
    options: [
      "des schlechtes Wetter",
      "des schlechten Wetters",
      "des schlechte Wetters",
      "des schlechtes Wetter",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 53,
    question: "Das hier ist _____ Buch!",
    options: ["Anna", "von Anna", "Anna's", "Annas"],
    correctAnswer: 3,
    level: "A1",
  },
  {
    id: 54,
    question: "Von _____ Geld will ich einen guten Computer kaufen.",
    options: [
      "den gesparten",
      "dem gesparten",
      "das gespartes",
      "des gesparte",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 55,
    question: "Das 1975 _____ Buch wurde ein Bestseller.",
    options: ["geschrieben", "schreibende", "geschriebene", "geschriebende"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 56,
    question:
      "Er ist in die Stadt gefahren, _____ zu sagen, wann er wiederkommt.",
    options: ["ohne", "und nicht", "ohne zu", "nicht"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 57,
    question: "Ich wasche _____ die Hände.",
    options: ["mir", "mich", "meines", "meine"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 58,
    question: "Wo ist _____ Auto?",
    options: ["mein", "meiner", "meine", "meinen"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 59,
    question: "_____",
    options: [
      "Hat er mitgegangen oder hat er zu Hause geblieben?",
      "Ist er mitgegangen oder ist er zu Hause geblieben?",
      "Hat er mitgegangen oder ist er zu Hause geblieben?",
      "Ist er mitgegangen oder hat er zu Hause geblieben?",
    ],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 60,
    question: "Ich bin am 13. September _____ Hamburg gekommen.",
    options: ["bei", "nach", "in", "zu"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 61,
    question:
      "Ich kaufe einen Blumenstrauß für meine Freundin und schenke _____ .",
    options: ["den ihr", "ihn ihr", "ihr", "es sie"],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 62,
    question: "Der Mann, _____ ich gestern getroffen habe, sitzt im Café.",
    options: ["den", "der", "er", "dem"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 63,
    question: "Frau Schröder _____ ein Auto ausleihen.",
    options: ["würde gern", "wurde", "worde gern", "wurde gern"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 64,
    question: "Diesen Wein kann man nur _____ verwenden.",
    options: ["um zu kochen", "zu kochen", "für kochen", "zum Kochen"],
    correctAnswer: 3,
    level: "A1",
  },
  {
    id: 65,
    question:
      "In einer so schönen Stadt _____ Hamburg möchte jeder gerne leben!",
    options: ["wie", "als", "so", "ebenso wie"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 66,
    question: "Wenn ich im Lotto gewinnen würde, _____ ich ein Schloss kaufen!",
    options: ["würde", "wurde", "wünsche", "sollte"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 67,
    question: "Ich habe in der Zeitung gelesen, _____ .",
    options: [
      "dass Sie ein Zimmer vermieten",
      "dass vermieten Sie ein Zimmer",
      "dass ein Zimmer vermieten Sie",
      "dass Sie vermieten ein Zimmer",
    ],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 68,
    question: "Berlin ist _____ als Hamburg.",
    options: ["groß", "größer", "großer", "mehr groß"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 69,
    question: "Wollen Sie _____ Ausland fahren?",
    options: ["im", "ins", "nach", "in"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 70,
    question: "Ich sehe das Flugzeug _____ fliegen.",
    options: ["-", "zu", "am", "neben"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 71,
    question: "Ich gehe noch einkaufen, _____ ich zur U-Bahn gehe.",
    options: ["als", "bei", "bevor", "nach"],
    correctAnswer: 2,
    level: "A1",
  },
  {
    id: 72,
    question: "Er muss sich heute _____ seine kranke Tochter kümmern.",
    options: ["um", "-", "über", "an"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 73,
    question: "Ich gebe _____ Jungen _____ Buch.",
    options: ["die - das", "die - den", "dem - das", "die - den"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 74,
    question: "Die Mutter tut so, als ob sie alles alleine schaffen _____ .",
    options: ["können", "konnte", "könnte", "kannst"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 75,
    question: "Was hat die gleiche Bedeutung?",
    options: [
      "Beim Rauchen surft Robert immer im Internet.",
      "Beim Internet rauchen surft Robert.",
      "Wenn Robert raucht, surft er im Internet.",
      "Beim Surfen im Internet raucht Robert.",
    ],
    correctAnswer: 2,
    level: "A2",
  },
];

export default function GermanTestPage() {
  const quizTitle = "Practice Set 3";
  return (
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15">
      <div className="flex flex-col items-center justify-center mt-12">
        <GermanQuiz
          questions={practiceQuiz3}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>

      <article className="max-w-4xl mx-auto mt-14 space-y-6">
        <header className="space-y-3 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            German Practice Set 3: Improve Retention and Context Control
          </h1>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Practice Set 3 is built for learners who already have foundations
            and want better retention. The mixed format checks whether you can
            apply rules reliably, not just remember them temporarily.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            Value You Get from This Set
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
            <li>Better long-term recall of key grammar structures</li>
            <li>Improved ability to detect subtle wrong options</li>
            <li>Stronger transition from memorization to application</li>
            <li>Higher confidence in timed exam environments</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-slate-50 dark:bg-slate-800/60">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            Smart Strategy
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Keep an error journal with the question number, topic, and correct
            rule. Revisit that journal before your next attempt. This simple
            habit usually improves both speed and accuracy faster than repeated
            blind retakes.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
            Quick Notes
          </h2>
          <div className="space-y-2 text-slate-600 dark:text-slate-300">
            <p>25 questions • 30 minutes • mixed A1 to A2 heavy practice</p>
            <p>
              Recommended target: 75 percent or higher before Practice Set 4.
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
