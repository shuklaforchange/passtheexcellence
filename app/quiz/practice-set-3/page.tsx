import { QuizLearningPage } from "../QuizLearningPage";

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
    question: "Was hat die gleiche Bedeutung wie: „Immer wenn Robert raucht, surft er im Internet.“?",
    options: [
      "Beim Internet rauchen surft Robert.",
      "Robert raucht, weil er im Internet surft.",
      "Beim Surfen im Internet raucht Robert.",
      "Beim Rauchen surft Robert immer im Internet.",
    ],
    correctAnswer: 3,
    level: "A2",
  },
];

export default function GermanTestPage() {
  const quizTitle = "Practice Set 3";
  return (
    <QuizLearningPage
      path="/quiz/practice-set-3"
      quizTitle={quizTitle}
      eyebrow="German Practice Set 3"
      title="German Practice for Retention and Context Control"
      description="Use Practice Set 3 to strengthen long-term retention, spot subtle wrong options, and apply A1-A2 grammar rules in real sentence context."
      questions={practiceQuiz3}
      level="mixed A1 to A2"
      focus="retention and context"
      sections={[
        {
          title: "Why Retention Matters",
          body: "Many learners understand German grammar during class but forget it during quizzes or conversation. Practice Set 3 helps move rules from short-term memory into active control.",
          items: [
            "Recall core grammar without notes",
            "Detect subtle distractors in answer options",
            "Move from memorization to application",
            "Improve accuracy in timed exam environments",
          ],
        },
        {
          title: "Smart Error Journal Method",
          body: "Keep an error journal with the question number, topic, and correct rule. Review that journal before your next attempt instead of retaking the quiz blindly.",
        },
        {
          title: "Recommended Target",
          body: "Aim for 75 percent or higher before Practice Set 4. If you miss many A1 questions, review the foundation before adding harder material.",
        },
      ]}
      faqs={[
        {
          question: "Why is this set mostly A1 and A2?",
          answer: "A strong German foundation depends on reliable beginner grammar. Weak A1-A2 control creates problems in every higher level.",
        },
        {
          question: "How can I improve retention?",
          answer: "Use spaced repetition, short daily revision, and sentence writing instead of only rereading notes.",
        },
        {
          question: "Should I time myself strictly?",
          answer: "Yes. Timing helps reveal whether you can apply rules automatically or only when you have unlimited time.",
        },
      ]}
    />
  );
}
