import { QuizLearningPage } from "../QuizLearningPage";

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
    correctAnswer: 0,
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
    options: [
      "je",
      "desto",
      "als",
    ],
    correctAnswer: 1,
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
    options: [
      "wenn",
      "damit",
      "ob",
    ],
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
    options: [
      "für",
      "bei",
      "zu",
    ],
    correctAnswer: 2,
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
    question: "Das ist eine Entscheidung, die gut _____ sein sollte.",
    options: [
      "überlegen",
      "überlegend",
      "überlegt",
    ],
    correctAnswer: 2,
    level: "B2",
  },
  {
    id: 18,
    question:
      "Er konnte sich nicht erinnern, _____ er den Termin verschoben hatte.",
    options: [
      "warum",
      "weil",
      "damit",
    ],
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
    <QuizLearningPage
      path="/quiz/b2-level-test"
      quizTitle={quizTitle}
      eyebrow="B2 German Test for Study and Professional Readiness"
      title="B2 German Level Test for Upper-Intermediate Accuracy"
      description="Evaluate your B2 German grammar, formal sentence control, reading precision, and readiness for advanced study, professional communication, or C1 preparation."
      questions={germanQuizB2}
      level="B2 upper intermediate"
      focus="accuracy and nuance"
      sections={[
        {
          title: "Why B2 Is a Turning Point",
          body: "B2 is where German becomes sharper and more professional. You should be able to discuss abstract topics, understand arguments, read more complex texts, and communicate with less effort in academic or workplace settings.",
          items: [
            "Use passive voice, nominalization, and advanced connectors",
            "Understand opinion texts, reports, and formal announcements",
            "Express arguments with structure and supporting reasons",
            "Adapt language for study, work, and exam contexts",
          ],
        },
        {
          title: "What This B2 Quiz Tests",
          body: "This quiz targets advanced grammar decisions, collocations, prepositions, sentence logic, and contextual meaning. B2 mistakes often happen when learners know a rule but choose the wrong expression for the situation.",
        },
        {
          title: "How to Prepare for C1 After B2",
          body: "Read longer German texts, summarize arguments, practice formal writing, and build vocabulary by topic. C1 preparation becomes easier when your B2 grammar decisions are quick and reliable.",
        },
      ]}
      faqs={[
        {
          question: "Is B2 enough for studying in Germany?",
          answer: "Many pathways require B2 or C1 depending on institution and course type, so B2 is often a critical stepping stone rather than the final goal.",
        },
        {
          question: "What score should I target before C1?",
          answer: "A consistent 75 to 80 percent in timed quizzes usually indicates a solid B2 base for beginning C1 preparation.",
        },
        {
          question: "Which mistakes are common at B2?",
          answer: "Common mistakes include fixed prepositions, passive forms, nominalized expressions, complex connectors, and register-specific word choices.",
        },
      ]}
    />
  );
}
