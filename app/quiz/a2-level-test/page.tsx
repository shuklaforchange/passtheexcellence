"use client";

import GermanQuiz from "@/components/ui/QuizComponent";

const germanQuizA2 = [
  {
    id: 1,
    question: "Er hat (...) Bauch.",
    options: ["einen dicken", "einer dicker", "einen dicker"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 2,
    question: "Gaby will Modell werden, weil (...).",
    options: [
      "sie mag schöne Kleider",
      "sie schöne Kleider mag",
      "mag sie schöne Kleider",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 3,
    question:
      "Manfred soll noch ein Jahr warten, sagen die Eltern, aber (...).",
    options: [
      "er die Schule verlassen will",
      "will er die Schule verlassen",
      "er will die Schule verlassen",
    ],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 4,
    question: "Wir ärgern (...) das schlechte Fernsehprogramm.",
    options: ["sich über", "uns über", "sich auf"],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 5,
    question: "Wenn er Probleme (...), (...) er mich sicher anrufen.",
    options: [
      "hätte, würde",
      "hättet, würdet",
      "hatte, würde",
    ],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 6,
    question: "Die Kinder (...) von der Mutter (...).",
    options: [
      "wurden, wecken",
      "werden, geweckt",
      "würden, geweckt",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 7,
    question:
      "- Welches Wort passt zum Thema «Auto» nicht? - (...).",
    options: [
      "Der Reifen",
      "Der Verkehr",
      "Die Tankstelle",
      "Die Niederschrift",
    ],
    correctAnswer: 3,
    level: "A2",
  },
  {
    id: 8,
    question:
      "Morgen gehen wir ins Theater. Ich freue (...) schon (...).",
    options: [
      "mich, darauf",
      "sich, darauf",
      "mich, auf das",
    ],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 9,
    question: "Die Freundin (...) ist Stewardess von Beruf.",
    options: [
      "Bruder",
      "meines älteren Bruders",
      "mein älterer Bruder",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 10,
    question:
      "Sandra durfte im Zimmer bleiben, (...) sie die Erwachsenen störte.",
    options: ["obwohl", "weil", "denn"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 11,
    question:
      "Die Kinder (...) beim Essen nicht sprechen.",
    options: ["durften", "dürften", "durftet"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 12,
    question:
      "Ich habe keine Lust, mit der Arbeit (...).",
    options: ["anfangen", "zu anfangen", "anzufangen"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 13,
    question:
      "Ich mache Urlaub auf einer Insel, (...) Bewohner sehr freundlich sind.",
    options: ["deren", "die", "dessen"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 14,
    question:
      "Ich habe sie gefragt, (...) sie eine Arbeitserlaubnis hat.",
    options: ["ob", "wie", "----"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 15,
    question:
      "Wegen (...) fahren die Busse und Straßenbahnen nicht.",
    options: ["den Streik", "dem Streik", "des Streiks"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 16,
    question:
      "Sie arbeitet im Ausland, (...).",
    options: [
      "um interessante Leute kennen zu lernen",
      "um interessante Leute lernen zu kennen",
      "um interessante Leute kennen lernen",
    ],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 17,
    question:
      "Im Theater langweile ich (...) meistens.",
    options: ["mich", "mir", "sich"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 18,
    question:
      "Meine Freundin heiratet bald. Ich weiß noch nicht, was ich (...) schenken könnte.",
    options: ["sie", "ihr", "ihm"],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 19,
    question:
      "Kennst du meinen Freund Peter, mit (...) ich im Urlaub war.",
    options: ["welchem", "damit", "dem"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 20,
    question:
      "Das Restaurant ist immer voll. Wir müssen einen Tisch (...) lassen.",
    options: ["beantragen", "bestellen", "reservieren"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 21,
    question:
      "In Deutschland (...) wir 30 Millionen Tonnen (...) auf dem Müll. Ein großer (...) davon wurde industriell (...). Das (...) Arbeitskraft, Energie und (...). Dabei gibt es (...) für Glas, Papier und (...) eine viel bessere (...), nämlich das Recycling.",
    options: [
      "landen, Produkts, Prozent, hergestellt, bedeutet, Rohstoffe, immer, Bierdosen, Entscheidung",
      "landen, Abfälle, Teil, produziert, kostet, Rohstoffe, zum Beispiel, Blechdosen, Lösung",
      "schicken, Abfälle, Prozent, produziert, ist, Stoffe, zum Beispiel, Flaschen, Ablösung",
    ],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 22,
    question:
      "Wenn man mehr Stunden am Tag arbeitet, als man sonst muss, macht man (...).",
    options: ["Schichtarbeit", "Überstunden", "Gehalt"],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 23,
    question:
      "- In Deutschland dürfen alle Personen über 18 Jahre wählen. Wie kann man das anders sagen?",
    options: [
      "Vor 18 Jahren durften in Deutschland alle Personen wählen.",
      "In Deutschland dürfen alle Personen nach 18 Jahren wählen.",
      "Nur Personen, die mindestens 18 Jahre alt sind, dürfen in Deutschland wählen.",
    ],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 24,
    question:
      "Immer mehr Ausländer (...) nach Deutschland (...) oder beantragen hier politisches (...). (...) sind die (...) Deutschen für eine Änderung des Ausländer- und (...). Sie glauben, dass es für sie in Zukunft (...) nicht genug (...) und Wohnungen geben wird.",
    options: [
      "dürfen, auswandern, Asyl, deshalb, vielen, Gesetzes, sonst, Beschäftigungsstellen",
      "möchten, kommen, Asyl, darum, Mehrheit, Asylgesetz, anderenfalls, Beschäftigung",
      "wollen, einwandern, Asyl, deshalb, meisten, Asylgesetzes, sonst, Arbeitsstellen",
    ],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 25,
    question:
      "Ich gehe ins Schwimmbad. Willst du (...) kommen?",
    options: ["aus", "weg", "mit"],
    correctAnswer: 2,
    level: "A2",
  },
];




export default function GermanTestPage() {
  const quizTitle = "A1 Level German Test";
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
        A1 Level German Test
      </h1>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <GermanQuiz questions={germanQuizA2} quizTitle={quizTitle} />
      </div>
    </main>
  );
}