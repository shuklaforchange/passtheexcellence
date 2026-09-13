import { QuizLearningPage } from "../QuizLearningPage";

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
    <QuizLearningPage
      path="/quiz/practice-set-1"
      quizTitle={quizTitle}
      eyebrow="German Practice Set 1"
      title="Mixed German Grammar Practice for A1 to C1 Learners"
      description="Start mixed German practice with questions across beginner, intermediate, and advanced grammar so you can find weak points before choosing a focused level."
      questions={practiceQuiz1}
      level="mixed A1 to C1"
      focus="accuracy training"
      sections={[
        {
          title: "Why Mixed Practice Helps",
          body: "Mixed practice forces you to switch grammar logic quickly. This is useful for learners in Nepal who have studied multiple German levels but are unsure which topics are still weak.",
          items: [
            "Fast decision-making across CEFR levels",
            "Better control of articles, verbs, word order, and cases",
            "Awareness of similar-looking answer choices",
            "Confidence for exam-style topic switching",
          ],
        },
        {
          title: "How to Review Your Result",
          body: "Review incorrect answers by level tag. If your mistakes cluster around A1 or A2, repair the foundation first. If they appear in B2 or C1 questions, focus on advanced connectors, passive voice, and formal structures.",
        },
        {
          title: "Recommended Target",
          body: "Aim for 70 percent or higher before moving to Practice Set 2. A lower score is still useful because it shows exactly where your revision should begin.",
        },
      ]}
      faqs={[
        {
          question: "Who should take Practice Set 1?",
          answer: "It is best for learners who want a broad diagnostic test before choosing A1, A2, B1, B2, C1, or C2 focused practice.",
        },
        {
          question: "Is this practice set for Goethe exam preparation?",
          answer: "It supports grammar and vocabulary revision, but official exam preparation should also include listening, writing, reading, and speaking tasks.",
        },
        {
          question: "How often should I retake it?",
          answer: "Retake it after revising your weak topics, not immediately. A three to seven day gap usually makes the second attempt more meaningful.",
        },
      ]}
    />
  );
}
