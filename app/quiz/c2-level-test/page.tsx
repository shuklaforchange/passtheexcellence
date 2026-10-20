import { QuizLearningPage } from "../QuizLearningPage";

const germanQuizC2 = [
  {
    id: 1,
    question:
      "Die Argumentation ist in sich schlüssig, weist jedoch bei näherer Betrachtung gewisse _____ auf.",
    options: [
      "Konsistenzen",
      "Inkonsistenzen",
      "Konsequenzen",
    ],
    correctAnswer: 1,
    level: "C2",
  },
  {
    id: 2,
    question:
      "Die Studie erhebt keinen Anspruch auf Vollständigkeit, sondern versteht sich vielmehr als _____ Analyse.",
    options: [
      "exemplarisch",
      "exemplarischen",
      "exemplarische",
    ],
    correctAnswer: 2,
    level: "C2",
  },
  {
    id: 3,
    question:
      "Er formulierte seine Kritik mit einer Zurückhaltung, die kaum Raum für _____ ließ.",
    options: [
      "Missverständnisse",
      "Einverständnisse",
      "Verständigungen",
    ],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 4,
    question:
      "Die Maßnahme erwies sich als wenig praktikabel und war daher von vornherein zum _____ verurteilt.",
    options: ["Scheitern", "Misserfolg", "Fehlschlag"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 5,
    question:
      "Seine Ausführungen bewegten sich durchweg auf einem bemerkenswert hohen _____ Niveau.",
    options: [
      "reflektiert",
      "reflektierendes",
      "reflektierten",
    ],
    correctAnswer: 2,
    level: "C2",
  },
  {
    id: 6,
    question:
      "Die Diskussion wurde weniger von Sachargumenten als vielmehr von persönlichen _____ bestimmt.",
    options: [
      "Befindlichkeiten",
      "Befindlichkeit",
      "Befinden",
    ],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 7,
    question:
      "Der Autor versteht es, komplexe Zusammenhänge präzise und zugleich _____ darzustellen.",
    options: [
      "zugegangen",
      "zugänglich",
      "zugänglichen",
    ],
    correctAnswer: 1,
    level: "C2",
  },
  {
    id: 8,
    question:
      "Die Schlussfolgerung erscheint plausibel, ist jedoch keineswegs _____.",
    options: ["zwingend", "verpflichtend", "bindend"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 9,
    question:
      "Er entzog sich der Debatte nicht, sondern stellte sich ihr mit bemerkenswerter _____.",
    options: [
      "Souveränität",
      "souverän",
      "Souveräne",
    ],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 10,
    question:
      "Die Kritik zielte nicht auf Einzelaspekte, sondern auf die konzeptionelle _____ des gesamten Vorhabens.",
    options: [
      "gründlich",
      "Grundlage",
      "Grundlagen",
    ],
    correctAnswer: 1,
    level: "C2",
  },
  {
    id: 11,
    question:
      "Die Aussagen sind differenziert zu bewerten, da sie in einem spezifischen _____ getroffen wurden.",
    options: [
      "Kontexte",
      "kontextuell",
      "Kontext",
    ],
    correctAnswer: 2,
    level: "C2",
  },
  {
    id: 12,
    question:
      "Seine Wortwahl ließ erkennen, dass er sich der Tragweite seiner Aussagen durchaus _____ war.",
    options: [
      "bewusst",
      "bewusste",
      "Bewusstsein",
    ],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 13,
    question:
      "Die Argumentationslinie ist stringent, auch wenn sie an einigen Stellen einer weiteren _____ bedurft hätte.",
    options: [
      "Präzisierungen",
      "Präzisierung",
      "präzisiert",
    ],
    correctAnswer: 1,
    level: "C2",
  },
  {
    id: 14,
    question:
      "Die Debatte nahm einen Verlauf, der in dieser Form kaum _____ gewesen wäre.",
    options: [
      "absehbare",
      "abgesehen",
      "absehbar",
    ],
    correctAnswer: 2,
    level: "C2",
  },
  {
    id: 15,
    question:
      "Die Studie liefert wertvolle Impulse, ohne jedoch endgültige Schlüsse _____ zu wollen.",
    options: ["ziehen", "gezogen", "ziehend"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 16,
    question:
      "Seine Darstellung zeichnet sich durch eine bemerkenswerte analytische _____ aus.",
    options: [
      "Schärfen",
      "Schärfe",
      "scharf",
    ],
    correctAnswer: 1,
    level: "C2",
  },
  {
    id: 17,
    question:
      "Die Ergebnisse sind mit Vorsicht zu interpretieren, da sie auf einer begrenzten Datenbasis _____.",
    options: [
      "bestehen",
      "gründen",
      "beruhen",
    ],
    correctAnswer: 2,
    level: "C2",
  },
  {
    id: 18,
    question:
      "Der Autor vermeidet bewusst jede Form von Polemik und wahrt einen _____ Ton.",
    options: [
      "sachlichen",
      "sachlich",
      "sachlicher",
    ],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 19,
    question:
      "Die Kritik ist differenziert formuliert und entzieht sich damit einer vorschnellen _____.",
    options: [
      "bewertet",
      "Bewertung",
      "Bewertungen",
    ],
    correctAnswer: 1,
    level: "C2",
  },
  {
    id: 20,
    question:
      "Die Argumente sind überzeugend vorgetragen, lassen jedoch an analytischer _____ zu wünschen übrig.",
    options: [
      "scharf",
      "verschärft",
      "Schärfe",
    ],
    correctAnswer: 2,
    level: "C2",
  },
  {
    id: 21,
    question:
      "Die Entscheidung fiel unter Umständen, die eine rationale Abwägung nahezu _____ machten.",
    options: [
      "unmöglich",
      "unmögliche",
      "Unmöglichkeit",
    ],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 22,
    question:
      "Seine Ausführungen waren pointiert, ohne dabei ins _____ abzugleiten.",
    options: [
      "polemisch",
      "Polemische",
      "Polemik",
    ],
    correctAnswer: 1,
    level: "C2",
  },
  {
    id: 23,
    question:
      "Die Analyse überzeugt weniger durch ihre Originalität als durch ihre methodische _____.",
    options: [
      "stringent",
      "Stringenzen",
      "Stringenz",
    ],
    correctAnswer: 2,
    level: "C2",
  },
  {
    id: 24,
    question:
      "Der Text entfaltet seine Wirkung vor allem durch die subtile _____ von Argumenten.",
    options: [
      "Verknüpfung",
      "verknüpft",
      "Verknüpfungen",
    ],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 25,
    question:
      "Die Position des Autors bleibt bewusst offen und entzieht sich damit einer eindeutigen _____.",
    options: [
      "Festlegungen",
      "Festlegung",
      "festgelegt",
    ],
    correctAnswer: 1,
    level: "C2",
  },
];

export default function GermanTestPage() {
  const quizTitle = "C2 Level German Test";
  return (
    <QuizLearningPage
      path="/quiz/c2-level-test"
      quizTitle={quizTitle}
      eyebrow="C2 German Test for Near-Native Precision"
      title="C2 German Level Test for Expert-Level Language Control"
      description="Challenge your highest-level German with questions focused on lexical nuance, formal style, argumentation, interpretation, and near-native precision."
      questions={germanQuizC2}
      level="C2 proficiency"
      focus="precision and style"
      sections={[
        {
          title: "What Makes C2 Different",
          body: "C2 is the highest CEFR level. It is not simply correct grammar; it is the ability to understand almost everything, interpret subtle meaning, and express complex ideas naturally across demanding contexts.",
          items: [
            "Recognize implicit meaning and author stance",
            "Choose precise vocabulary for tone and context",
            "Evaluate complex arguments with analytical control",
            "Switch register without losing clarity or impact",
          ],
        },
        {
          title: "What This C2 Quiz Reveals",
          body: "This quiz targets high-complexity language decisions: lexical nuance, discourse cohesion, and advanced interpretation. It is designed to show whether your German is merely strong or truly expert-level.",
        },
        {
          title: "How to Keep Improving at C2",
          body: "Work with demanding materials: academic essays, legal or policy texts, literary commentary, and advanced debates. Summarize, paraphrase, and critique arguments to sharpen both comprehension and production.",
        },
      ]}
      faqs={[
        {
          question: "Is C2 equal to native speaker level?",
          answer: "C2 is near-native proficiency in function and flexibility, though exposure, field knowledge, and personal style still vary.",
        },
        {
          question: "What does a high C2 score indicate?",
          answer: "It indicates robust control over subtle meaning, formal expression, register, and context-aware interpretation under time pressure.",
        },
        {
          question: "How should I improve if my score is low?",
          answer: "Focus on high-register reading, paraphrasing, argument mapping, and careful analysis of repeated error patterns.",
        },
      ]}
    />
  );
}
