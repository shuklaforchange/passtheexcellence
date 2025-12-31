"use client";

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
      <div className="flex flex-col items-center justify-center mt-15">
        <GermanQuiz
          questions={germanQuizB2}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>
    </main>
  );
}
