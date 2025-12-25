import { useState } from "react";
import GermanQuiz from "@/components/ui/QuizComponent";

const germanQuiz = [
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
    options: ["727", "772", "773"],
    correctAnswer: 0,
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
    options: ["liest", "leset", "lest"],
    correctAnswer: 0,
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
    options: ["mir", "mich", "sich"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 20,
    question: "Mein Wörterbuch ist (...) als dein Wörterbuch.",
    options: ["güter", "besser", "am besten"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 21,
    question: "Wir (...) eine Wohnung in Leipzig.",
    options: [
      "finden, keine, Zimmer, gut, dürfen, Zimmer, bezahlt, wohne, die Verbindungen",
      "suchen, eine, Etagen, viel, wollen, Bett, kostet, wohne, die Busse",
      "suchen, eine, Zimmer, wenig, möchten, Zimmer, kostet, arbeite, die Verkehrsverbindungen",
    ],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 22,
    question: "Die Preise für (...) sind zu hoch.",
    options: ["die Lebensmittel", "den Lebensmitteln", "die Lebensmitteln"],
    correctAnswer: 0,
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
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
        A1 Level German Test
      </h1>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <GermanQuiz questions={germanQuiz} quizTitle={quizTitle} />
      </div>
    </main>
  );
}
