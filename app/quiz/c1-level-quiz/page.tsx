"use client";

import GermanQuiz from "@/components/ui/QuizComponent";

const germanQuizC1 = [
  {
    id: 1,
    question:
      "Die Ergebnisse der Studie lassen darauf schließen, dass die These nicht eindeutig _____ ist.",
    options: ["belegbar", "belegt", "belegen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 2,
    question:
      "Er äußerte sich zurückhaltend, um keinen Anlass zu weiterer Kritik _____.",
    options: ["zu geben", "gegeben", "zu geben sein"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 3,
    question:
      "Die unter enormem Zeitdruck _____ Entscheidung erwies sich im Nachhinein als problematisch.",
    options: ["getroffene", "getroffenes", "getroffenen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 4,
    question:
      "Die Annahme, man könne das Problem kurzfristig lösen, hat sich als _____ erwiesen.",
    options: ["trügerisch", "täuschend", "irreführend gewesen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 5,
    question: "Er war bestrebt, die Diskussion in konstruktive Bahnen _____.",
    options: ["zu lenken", "gelenkt", "lenkend"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 6,
    question:
      "Die Frage ist weniger, ob wir handeln sollten, _____ vielmehr, wie wir es tun.",
    options: ["als", "sondern", "jedoch"],
    correctAnswer: 1,
    level: "C1",
  },
  {
    id: 7,
    question:
      "Angesichts der vorliegenden Daten erscheint eine Revision der Strategie _____.",
    options: ["unumgänglich", "unabdingbar gewesen", "unmöglich"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 8,
    question:
      "Der Autor verzichtet bewusst darauf, seine Position explizit _____.",
    options: ["darzulegen", "dargelegt", "darlegen zu sein"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 9,
    question:
      "Die Debatte wurde durch mehrere sachfremde Argumente unnötig _____.",
    options: ["verzerrt", "verzerren", "verzerrend"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 10,
    question:
      "Es bedarf einer differenzierten Betrachtung, um der Komplexität des Sachverhalts _____ zu werden.",
    options: ["gerecht", "gerechtfertigt", "gerecht werden zu können"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 11,
    question:
      "Die Kritik zielte weniger auf die Maßnahme selbst als auf deren _____ Umsetzung.",
    options: ["mangelhafte", "mangelnden", "mangelhaft"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 12,
    question:
      "Er sah sich außerstande, die Verantwortung für die Entscheidung _____ zu übernehmen.",
    options: ["vollumfänglich", "vollständig", "völlig"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 13,
    question:
      "Die These ist insofern problematisch, _____ sie zentrale Aspekte außer Acht lässt.",
    options: ["als", "dass", "weil"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 14,
    question:
      "Seine Argumentation wirkte schlüssig, war jedoch bei näherer Betrachtung nicht frei von _____.",
    options: ["Widersprüchen", "Widersprüche", "widersprüchlich"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 15,
    question:
      "Die Studie erhebt nicht den Anspruch, allgemeingültige Aussagen _____.",
    options: ["zu liefern", "geliefert zu haben", "liefernd"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 16,
    question:
      "Er reagierte auf die Vorwürfe mit einer Gelassenheit, die durchaus als _____ zu bezeichnen ist.",
    options: ["bemerkenswert", "bemerkenswerte", "bemerkenswerten"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 17,
    question:
      "Die Umsetzung des Projekts scheiterte weniger an fehlenden Mitteln als an _____ Abstimmungen.",
    options: ["unzureichenden", "unzureichende", "unzureichend"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 18,
    question:
      "Er ließ keinen Zweifel daran, dass er zu einem Kompromiss _____ sei.",
    options: ["bereit", "bereitwillig", "bereit gewesen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 19,
    question:
      "Die Diskussion nahm eine Wendung, die in dieser Form kaum _____ war.",
    options: ["absehbar", "vorhergesehen", "voraussagen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 20,
    question:
      "Die Argumente wurden so vorgetragen, dass sie den Eindruck von Objektivität _____.",
    options: ["vermittelten", "vermitteln", "vermittelt"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 21,
    question:
      "Er sah sich mit einer Vielzahl an Problemen konfrontiert, deren Lösung alles andere als _____ war.",
    options: ["trivial", "einfach gewesen", "vereinfachend"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 22,
    question:
      "Die Entscheidung wurde getroffen, ohne die langfristigen Konsequenzen hinreichend _____ zu haben.",
    options: ["bedacht", "bedenken", "bedenkend"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 23,
    question:
      "Seine Ausführungen ließen erkennen, dass er mit der Materie bestens _____ war.",
    options: ["vertraut", "vertraulich", "vertraut gewesen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 24,
    question:
      "Die Kritik an dem Vorhaben erwies sich im Nachhinein als durchaus _____.",
    options: ["berechtigt", "berechtigend", "gerechtfertigt gewesen"],
    correctAnswer: 0,
    level: "C1",
  },
  {
    id: 25,
    question:
      "Der Text zeichnet sich durch eine präzise und zugleich _____ Sprache aus.",
    options: ["differenzierte", "differenzierend", "differenziert"],
    correctAnswer: 0,
    level: "C1",
  },
];


export default function GermanTestPage() {
  const quizTitle = "C1 Level German Test";
  return (
    <main className="min-h-[80vh] py-12 px-4 bg-white dark:bg-slate-900 transition-colors duration-300 mt-15  ">
      <div className="flex flex-col items-center justify-center mt-15">
        <GermanQuiz
          questions={germanQuizC1}
          quizTitle={quizTitle}
          timeLimit={30}
        />
      </div>
    </main>
  );
}
