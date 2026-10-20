import { QuizLearningPage } from "../QuizLearningPage";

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
    options: [
      "für",
      "mit",
      "auf",
      "an",
    ],
    correctAnswer: 2,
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
    options: [
      "gestern",
      "letzte Woche",
      "vorgestern",
      "heute",
    ],
    correctAnswer: 3,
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
    options: [
      "eigenen",
      "selbstes",
      "selbst",
      "eigen",
    ],
    correctAnswer: 2,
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
    options: [
      "eigenen",
      "selbstes",
      "selbst",
      "eigen",
    ],
    correctAnswer: 2,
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
    <QuizLearningPage
      path="/quiz/practice-set-4"
      quizTitle={quizTitle}
      eyebrow="German Practice Set 4"
      title="Final Mixed German Readiness Check"
      description="Use Practice Set 4 as a final mixed checkpoint before choosing a focused German level test or moving into structured exam preparation."
      questions={practiceQuiz4}
      level="mixed beginner review"
      focus="readiness check"
      sections={[
        {
          title: "What This Final Set Evaluates",
          body: "Practice Set 4 checks whether your core German remains accurate across familiar and tricky structures. It is useful before joining a course, starting exam prep, or deciding which level to revise.",
          items: [
            "Accuracy under continuous timed pressure",
            "Grammar flexibility across multiple CEFR bands",
            "Attention to detail in similar answer options",
            "Readiness for focused level-specific practice",
          ],
        },
        {
          title: "Next Step After This Quiz",
          body: "Use your result as a placement signal. If mistakes are mostly in beginner items, return to A-level revision. If errors are mostly in complex structures, shift to B2 or C1 focused drills.",
        },
        {
          title: "Recommended Target",
          body: "Maintain 75 percent or higher across two attempts before relying on this as a stable readiness score.",
        },
      ]}
      faqs={[
        {
          question: "Is Practice Set 4 a placement test?",
          answer: "It can act as an informal placement signal, but a full placement decision should also consider speaking, listening, and writing.",
        },
        {
          question: "What should I do after Practice Set 4?",
          answer: "Choose the level test that matches your weak area, then build a revision plan around repeated mistakes.",
        },
        {
          question: "Can beginners take this set?",
          answer: "Yes, but complete beginners may find it challenging. If your score is low, begin with A1 foundations first.",
        },
      ]}
    />
  );
}
