"use client";

import GermanQuiz from "@/components/ui/QuizComponent";

const germanQuizC2 = [
  {
    id: 1,
    question:
      "Die Argumentation ist in sich schlüssig, weist jedoch bei näherer Betrachtung gewisse _____ auf.",
    options: ["Inkonsistenzen", "Widersprüche", "Unstimmigkeiten"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 2,
    question:
      "Die Studie erhebt keinen Anspruch auf Vollständigkeit, sondern versteht sich vielmehr als _____ Analyse.",
    options: ["exemplarische", "beispielhafte", "illustrative"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 3,
    question:
      "Er formulierte seine Kritik mit einer Zurückhaltung, die kaum Raum für _____ ließ.",
    options: ["Missverständnisse", "Missdeutungen", "Fehlinterpretationen"],
    correctAnswer: 1,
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
    options: ["reflexiven", "reflektierten", "reflektierenden"],
    correctAnswer: 1,
    level: "C2",
  },
  {
    id: 6,
    question:
      "Die Diskussion wurde weniger von Sachargumenten als vielmehr von persönlichen _____ bestimmt.",
    options: ["Befindlichkeiten", "Empfindungen", "Gefühlen"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 7,
    question:
      "Der Autor versteht es, komplexe Zusammenhänge präzise und zugleich _____ darzustellen.",
    options: ["zugänglich", "verständlich", "nachvollziehbar"],
    correctAnswer: 0,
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
    options: ["Souveränität", "Selbstsicherheit", "Gelassenheit"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 10,
    question:
      "Die Kritik zielte nicht auf Einzelaspekte, sondern auf die konzeptionelle _____ des gesamten Vorhabens.",
    options: ["Grundlage", "Basis", "Fundierung"],
    correctAnswer: 2,
    level: "C2",
  },
  {
    id: 11,
    question:
      "Die Aussagen sind differenziert zu bewerten, da sie in einem spezifischen _____ getroffen wurden.",
    options: ["Kontext", "Zusammenhang", "Rahmen"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 12,
    question:
      "Seine Wortwahl ließ erkennen, dass er sich der Tragweite seiner Aussagen durchaus _____ war.",
    options: ["bewusst", "klar", "gewahr"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 13,
    question:
      "Die Argumentationslinie ist stringent, auch wenn sie an einigen Stellen einer weiteren _____ bedurft hätte.",
    options: ["Differenzierung", "Präzisierung", "Konkretisierung"],
    correctAnswer: 1,
    level: "C2",
  },
  {
    id: 14,
    question:
      "Die Debatte nahm einen Verlauf, der in dieser Form kaum _____ gewesen wäre.",
    options: ["absehbar", "voraussehbar", "vorhersehlich"],
    correctAnswer: 0,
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
    options: ["Schärfe", "Tiefe", "Genauigkeit"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 17,
    question:
      "Die Ergebnisse sind mit Vorsicht zu interpretieren, da sie auf einer begrenzten Datenbasis _____.",
    options: ["beruhen", "basieren", "aufbauen"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 18,
    question:
      "Der Autor vermeidet bewusst jede Form von Polemik und wahrt einen _____ Ton.",
    options: ["sachlichen", "neutralen", "nüchternen"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 19,
    question:
      "Die Kritik ist differenziert formuliert und entzieht sich damit einer vorschnellen _____.",
    options: ["Einordnung", "Kategorisierung", "Bewertung"],
    correctAnswer: 2,
    level: "C2",
  },
  {
    id: 20,
    question:
      "Die Argumente sind überzeugend vorgetragen, lassen jedoch an analytischer _____ zu wünschen übrig.",
    options: ["Tiefe", "Schärfe", "Präzision"],
    correctAnswer: 1,
    level: "C2",
  },
  {
    id: 21,
    question:
      "Die Entscheidung fiel unter Umständen, die eine rationale Abwägung nahezu _____ machten.",
    options: ["unmöglich", "illusorisch", "hinfällig"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 22,
    question:
      "Seine Ausführungen waren pointiert, ohne dabei ins _____ abzugleiten.",
    options: ["Polemische", "Polemik", "Polemisieren"],
    correctAnswer: 1,
    level: "C2",
  },
  {
    id: 23,
    question:
      "Die Analyse überzeugt weniger durch ihre Originalität als durch ihre methodische _____.",
    options: ["Stringenz", "Kohärenz", "Konsistenz"],
    correctAnswer: 0,
    level: "C2",
  },
  {
    id: 24,
    question:
      "Der Text entfaltet seine Wirkung vor allem durch die subtile _____ von Argumenten.",
    options: ["Verknüpfung", "Verbindung", "Verschränkung"],
    correctAnswer: 2,
    level: "C2",
  },
  {
    id: 25,
    question:
      "Die Position des Autors bleibt bewusst offen und entzieht sich damit einer eindeutigen _____.",
    options: ["Festlegung", "Zuordnung", "Bestimmung"],
    correctAnswer: 0,
    level: "C2",
  },
];

export default function GermanTestPage() {
  const quizTitle = "C2 Level German Test";
  return (
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15  ">
      <div className="flex flex-col items-center justify-center mt-15">
        <GermanQuiz
          questions={germanQuizC2}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>
    </main>
  );
}
