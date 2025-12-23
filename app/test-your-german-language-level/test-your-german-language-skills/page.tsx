"use client";
import React, { useState } from "react";
import GermanQuiz from "@/components/ui/QuizComponent";

// Your data array (truncated for brevity here, paste your full 100 questions here)
const ALL_QUESTIONS = [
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

  {
    id: 26,

    question:
      "Maria möchte einen neuen Mantel kaufen; _____ Mantel ist nicht mehr modern.",

    options: ["seiner", "sein", "ihrer", "ihr"],

    correctAnswer: 3,

    level: "A2",
  },

  {
    id: 27,

    question: "Wie groß ist die _____ zwischen Hamburg und Berlin?",

    options: ["Weite", "Ferne", "Entfernung", "Distanzierung"],

    correctAnswer: 2,

    level: "B1",
  },

  {
    id: 28,

    question: "Peter isst _____ Apfel.",

    options: ["einen", "ein", "eine", "eins"],

    correctAnswer: 0,

    level: "A1",
  },

  {
    id: 29,

    question: "Kann ich _____ helfen?",

    options: ["dein", "du", "dich", "dir"],

    correctAnswer: 3,

    level: "A1",
  },

  {
    id: 30,

    question: "_____ mir bitte ein Glas Wasser!",

    options: ["Gib", "Geb", "Gebst", "Gibst"],

    correctAnswer: 0,

    level: "A1",
  },

  {
    id: 31,

    question: "_____ komme morgen nicht.",

    options: ["Wir", "Du", "Sie", "Ich"],

    correctAnswer: 3,

    level: "A1",
  },

  {
    id: 32,

    question: "Dieses schlechte Wetter ist typisch _____ Hamburg.",

    options: ["bei", "bis", "nach", "für"],

    correctAnswer: 3,

    level: "A2",
  },

  {
    id: 33,

    question:
      "Dank ... Zusammenarbeit haben wir das Projekt schnell und erfolgreich abgeschlossen.",

    options: ["unserer guten", "unserer guter", "unser guten", "unser guter"],

    correctAnswer: 0,

    level: "B2",
  },

  {
    id: 34,

    question:
      "Du _____ an seiner Stelle die Rechnung natürlich sofort bezahlt.",

    options: ["hast", "hattest", "hättest", "habst"],

    correctAnswer: 2,

    level: "B2",
  },

  {
    id: 35,

    question: "Gestern sind wir ins Theater _____.",

    options: ["gesehen", "gewesen", "geblieben", "gegangen"],

    correctAnswer: 3,

    level: "A2",
  },

  {
    id: 36,

    question: "A: Haben Sie noch Orangen? B: Ja, wir haben _____ .",

    options: ["keine", "welche", "was", "eins"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 37,

    question: "Am nächsten Tag _____ sie ins Kino.",

    options: ["ging", "hat gegangen", "gingte", "gehte"],

    correctAnswer: 0,

    level: "A2",
  },

  {
    id: 38,

    question: "Das sind Leute, _____ man gern zusammen ist.",

    options: ["mit den", "mit denen", "mit diesen", "so dass"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 39,

    question: "_____ Leute können nur über Bier und Fußball reden.",

    options: ["Alles", "Manche", "Manchmal", "Jede"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 40,

    question: "Er ist ärgerlich, _____ .",

    options: [
      "weil Manfred zu spät gekommen ist.",
      "weil Manfred ist zu spät gekommen.",
      "nämlich Manfred zu spät gekommen ist.",
      "weil ist Manfred zu spät gekommen.",
    ],

    correctAnswer: 0,

    level: "B1",
  },

  {
    id: 41,

    question: "Gestern _____ sie im Schwimmbad.",

    options: ["blieb", "bleib", "ist geblieben", "blieben"],

    correctAnswer: 3,

    level: "A2",
  },

  {
    id: 42,

    question:
      "Auf dem Tisch liegt mein Wörterbuch. Kannst du _____ bitte mal bringen?",

    options: ["mir es", "mir das", "mir", "es mir"],

    correctAnswer: 3,

    level: "B1",
  },

  {
    id: 43,

    question: "_____",

    options: [
      "Nimmst du den Bus oder fahrst du mit dem Taxi?",
      "Nehmst du den Bus oder fahrst du mit dem Taxi?",
      "Nehmst du den Bus oder fährst du mit dem Taxi?",
      "Nimmst du den Bus oder fährst du mit dem Taxi?",
    ],

    correctAnswer: 3,

    level: "A2",
  },

  {
    id: 44,

    question: "German macht Überstunden, _____ .",

    options: [
      "für seine Frau einen Brillantring kaufen.",
      "um seiner Frau einen Brillantring zu kaufen können.",
      "damit er seiner Frau einen Brillantring kaufen kann.",
      "damit er seiner Frau einen Brillantring kauft.",
    ],

    correctAnswer: 2,

    level: "B2",
  },

  {
    id: 45,

    question: "Gestern _____ ich dich besuchen, aber du warst nicht da.",

    options: ["durfte", "wollte", "konnte", "musste"],

    correctAnswer: 1,

    level: "A2",
  },

  {
    id: 46,

    question: "Sie kommt _____ .",

    options: ["keine", "kein", "nicht", "nein"],

    correctAnswer: 2,

    level: "A1",
  },

  {
    id: 47,

    question: "Susanne und Peter helfen _____ gegenseitig.",

    options: ["ihr", "ihnen", "sich", "ihm"],

    correctAnswer: 2,

    level: "B1",
  },

  {
    id: 48,

    question: "Heute ist Sonntag. Heute _____ ich nicht arbeiten.",

    options: ["muss", "soll", "kann", "darf"],

    correctAnswer: 0,

    level: "A2",
  },

  {
    id: 49,

    question: "Das hättest du früher sagen _____ .",

    options: ["musste", "gemusst", "gemüssen", "müssen"],

    correctAnswer: 3,

    level: "B2",
  },

  {
    id: 50,

    question: "Gestern habe ich im Kino _____ Film gesehen.",

    options: [
      "ein interessante",
      "den interessant",
      "einen interessanten",
      "interessanten",
    ],

    correctAnswer: 2,

    level: "A2",
  },

  {
    id: 51,

    question:
      "Wir sind nach Duisburg gefahren, _____ dort ein Stahlwerk zu besichtigen.",

    options: ["für", "um", "weil", "damit"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 52,

    question: "Jeder Mensch ist verantwortlich _____ das, was er macht.",

    options: ["mit", "für", "auf", "durch"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 53,

    question: "Unser Fußballspiel haben wir wegen _____ verschoben.",

    options: [
      "des schlechtes Wetter",
      "des schlechten Wetters",
      "des schlechte Wetters",
      "des schlechtes Wetter",
    ],

    correctAnswer: 1,

    level: "B2",
  },

  {
    id: 54,

    question: "Das hier ist _____ Buch!",

    options: ["Anna", "von Anna", "Anna's", "Annas"],

    correctAnswer: 3,

    level: "A2",
  },

  {
    id: 55,

    question: "Von _____ Geld will ich einen guten Computer kaufen.",

    options: [
      "den gesparten",
      "dem gesparten",
      "das gespartes",
      "des gesparte",
    ],

    correctAnswer: 1,

    level: "B2",
  },

  {
    id: 56,

    question: "Das 1975 _____ Buch wurde ein Bestseller.",

    options: ["geschrieben", "schreibende", "geschriebene", "geschriebende"],

    correctAnswer: 2,

    level: "B2",
  },

  {
    id: 57,

    question: "Er ist in die Stadt gefahren, _____ sagen, wann er wiederkommt.",

    options: ["ohne", "und nicht", "ohne zu", "nicht"],

    correctAnswer: 2,

    level: "B1",
  },

  {
    id: 58,

    question: "Ich wasche _____ die Hände.",

    options: ["mir", "mich", "meines", "meine"],

    correctAnswer: 0,

    level: "A2",
  },

  {
    id: 59,

    question: "Wo ist _____ Auto?",

    options: ["mein", "meiner", "meine", "meinen"],

    correctAnswer: 0,

    level: "A1",
  },

  {
    id: 60,

    question: "_____",

    options: [
      "Hat er mitgegangen oder hat er zu Hause geblieben?",
      "Ist er mitgegangen oder ist er zu Hause geblieben?",
      "Hat er mitgegangen oder ist er zu Hause geblieben?",
      "Ist er mitgegangen oder hat er zu Hause geblieben?",
    ],

    correctAnswer: 1,

    level: "A2",
  },

  {
    id: 61,

    question: "Ich bin am 13. September _____ Hamburg gekommen.",

    options: ["bei", "nach", "in", "zu"],

    correctAnswer: 1,

    level: "A2",
  },

  {
    id: 62,

    question:
      "Ich kaufe einen Blumenstrauß für meine Freundin und schenke _____.",

    options: ["den ihr", "ihn ihr", "ihr", "es sie"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 63,

    question: "Der Mann, _____ ich gestern getroffen habe, sitzt im Café.",

    options: ["den", "der", "er", "dem"],

    correctAnswer: 0,

    level: "B1",
  },

  {
    id: 64,

    question: "Frau Schröder _____ ein Auto ausleihen.",

    options: ["würde gern", "wurde", "worde gern", "wurde gern"],

    correctAnswer: 0,

    level: "B1",
  },

  {
    id: 65,

    question: "Diesen Wein kann man nur _____ verwenden.",

    options: ["um zu kochen", "zu kochen", "für kochen", "zum Kochen"],

    correctAnswer: 3,

    level: "B1",
  },

  {
    id: 66,

    question:
      "In einer so schönen Stadt _____ Hamburg möchte jeder gerne leben!",

    options: ["wie", "als", "so", "ebenso wie"],

    correctAnswer: 0,

    level: "B1",
  },

  {
    id: 67,

    question:
      "Wunsch: Wenn ich im Lotto gewinnen würde, _____ ich ein Schloss kaufen!",

    options: ["würde", "wurde", "wünsche", "sollte"],

    correctAnswer: 0,

    level: "B2",
  },

  {
    id: 68,

    question: "Ich habe in der Zeitung gelesen, _____ .",

    options: [
      "dass Sie ein Zimmer vermieten",
      "dass vermieten Sie ein Zimmer",
      "dass ein Zimmer vermieten Sie",
      "dass Sie vermieten ein Zimmer",
    ],

    correctAnswer: 0,

    level: "B1",
  },

  {
    id: 69,

    question: "Berlin ist _____ als Hamburg.",

    options: ["groß", "größer", "großer", "mehr groß"],

    correctAnswer: 1,

    level: "A2",
  },

  {
    id: 70,

    question: "Wollen Sie _____ Ausland fahren?",

    options: ["im", "ins", "nach", "in"],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 71,

    question: "Ich sehe das Flugzeug ... fliegen.",

    options: ["-", "zu", "am", "neben"],

    correctAnswer: 0,

    level: "B1",
  },

  {
    id: 72,

    question: "Ich gehe noch einkaufen, ... ich zur U-Bahn gehe.",

    options: ["als", "bei", "bevor", "nach"],

    correctAnswer: 2,

    level: "B1",
  },

  {
    id: 73,

    question: "Er muss sich heute ... seine kranke Tochter kümmern.",

    options: ["um", "-", "über", "an"],

    correctAnswer: 0,

    level: "B1",
  },

  {
    id: 74,

    question: "Ich gebe ___ Jungen ___ Buch.",

    options: ["die - das", "die - den", "dem - das", "die - den"],

    correctAnswer: 2,

    level: "A2",
  },

  {
    id: 75,

    question: "Die Mutter tut so, als ob sie alles alleine schaffen ___ .",

    options: ["können", "konnte", "könnte", "kannst"],

    correctAnswer: 2,

    level: "B2",
  },

  {
    id: 76,

    question:
      "Was hat gleiche Bedeutung: Robert raucht immer, während er im Internet surft. =",

    options: [
      "Beim Rauchen surft Robert immer im Internet.",
      "Beim Internet rauchen surft Robert.",
      "Wenn Robert raucht, surft er im Internet.",
      "Beim Surfen im Internet raucht Robert.",
    ],

    correctAnswer: 3,

    level: "B2",
  },

  {
    id: 77,

    question: "Das Haus ___ gestern sehr gut gebaut.",

    options: ["wird", "seid", "wurde", "wurd"],

    correctAnswer: 2,

    level: "B1",
  },

  {
    id: 78,

    question: "Welches Satzende ist richtig?",

    options: [
      "Petra kommt total stressig nach Hause.",
      "Petra kommt total stressiert nach Hause.",
      "Petra kommt total stressend nach Hause.",
      "Petra kommt total gestresst nach Hause.",
    ],

    correctAnswer: 3,

    level: "B2",
  },

  {
    id: 79,

    question: "Hast du das Buch schon gesehen?",

    options: [
      "Ja, jegliche Bücher gibt es jetzt überall.",
      "Ja, manche Bücher gibt es jetzt überall.",
      "Ja, welche Bücher gibt es jetzt überall.",
      "Ja, solche Bücher gibt es jetzt überall.",
    ],

    correctAnswer: 3,

    level: "B2",
  },

  {
    id: 80,

    question: "Welcher Satz ist richtig?",

    options: [
      "In der Firma wird oft diskutieren.",
      "In der Firma wird oft diskutiert.",
      "In der Firma wurd oft diskutiert.",
      "In der Firma wird oft diskutieren wurde.",
    ],

    correctAnswer: 1,

    level: "B1",
  },

  {
    id: 81,

    question:
      "Welcher Satz hat die gleiche Bedeutung: Ich habe die Fähigkeit zu fliegen.",

    options: [
      "Ich könnte fliegen.",
      "Ich kann fliegen.",
      "Ich muss fliegen.",
      "Ich kann fliegen müssen.",
    ],

    correctAnswer: 1,

    level: "B1",
  },
  {
    id: 82,
    question: "Wir _____ gestern den ganzen Tag zu Hause.",
    options: ["waren", "sind gewesen", "hatten", "sein"],
    correctAnswer: 0,
    level: "A2",
  },
  {
    id: 83,
    question: "_____ du schon einmal in der Schweiz?",
    options: ["Bist", "Warst", "Hast", "Wirst"],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 84,
    question: "Der Lehrer erklärt _____ Schülern die Grammatik.",
    options: ["die", "der", "den", "dem"],
    correctAnswer: 2,
    level: "A2",
  },
  {
    id: 85,
    question: "Ich freue mich _____ meinen Urlaub.",
    options: ["auf", "über", "für", "an"],
    correctAnswer: 0,
    level: "B1",
  },
  {
    id: 86,
    question: "Das ist der Mann, _____ Frau Ärztin ist.",
    options: ["der", "dessen", "den", "dem"],
    correctAnswer: 1,
    level: "B1",
  },
  {
    id: 87,
    question: "Nachdem ich die Hausaufgaben _____ hatte, ging ich spazieren.",
    options: ["gemacht", "machen", "machte", "gemachen"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 88,
    question: "Er tat so, _____ nichts passiert wäre.",
    options: ["ob", "als ob", "wenn", "dass"],
    correctAnswer: 1,
    level: "B2",
  },
  {
    id: 89,
    question: "_____ des starken Regens fand das Konzert statt.",
    options: ["Wegen", "Trotz", "Während", "Durch"],
    correctAnswer: 1,
    level: "B2",
  },
  {
    id: 90,
    question: "Die Aufgabe ist _____ zu lösen.",
    options: ["leichte", "leicht", "leichten", "leichter"],
    correctAnswer: 1,
    level: "B1",
  },
  {
    id: 91,
    question: "Er behauptet, er _____ das Geld nicht genommen.",
    options: ["hat", "hätte", "habe", "haben"],
    correctAnswer: 2,
    level: "C1",
  },
  {
    id: 92,
    question: "Möchtest du Kaffee _____ Tee?",
    options: ["und", "aber", "oder", "sondern"],
    correctAnswer: 2,
    level: "A1",
  },
  {
    id: 93,
    question: "Die Kinder spielen _____ Garten.",
    options: ["in den", "im", "in dem", "in"],
    correctAnswer: 1,
    level: "A1",
  },
  {
    id: 94,
    question: "Hast du Lust, mit _____ ins Kino zu gehen?",
    options: ["mich", "mir", "ich", "meiner"],
    correctAnswer: 1,
    level: "A2",
  },
  {
    id: 95,
    question: "Je mehr man lernt, _____ besser wird man.",
    options: ["umso", "als", "wie", "so"],
    correctAnswer: 0,
    level: "B2",
  },
  {
    id: 96,
    question: "Der Vertrag muss bis morgen _____ werden.",
    options: [
      "unterschreiben",
      "unterschrieben",
      "unterschreibt",
      "zu unterschreiben",
    ],
    correctAnswer: 1,
    level: "B2",
  },
  {
    id: 97,
    question: "Anstatt zur Arbeit zu gehen, _____ er den ganzen Tag.",
    options: ["schläft", "schlief", "geschlafen", "schlafen"],
    correctAnswer: 1,
    level: "B2",
  },
  {
    id: 98,
    question: "Ich gehe schlafen, _____ ich müde bin.",
    options: ["weil", "aber", "oder", "sondern"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 99,
    question: "Sie liest _____ Buch.",
    options: ["ein", "eine", "einen", "eins"],
    correctAnswer: 0,
    level: "A1",
  },
  {
    id: 100,
    question: "Er muss heute _____ arbeiten.",
    options: ["nicht", "kein", "nein", "keine"],
    correctAnswer: 0,
    level: "A1",
  },
];

///quiz complete

export default function GermanTestPage() {
  const [activeQuiz, setActiveQuiz] = useState<number | null>(null);

  // Split into 4 chunks
  const quizzes = [
    { title: "Quiz 1: Anfänger (A1-A2)", data: ALL_QUESTIONS.slice(0, 25) },
    {
      title: "Quiz 2: Grundkenntnisse (A2-B1)",
      data: ALL_QUESTIONS.slice(25, 50),
    },
    { title: "Quiz 3: Mittelstufe (B1-B2)", data: ALL_QUESTIONS.slice(50, 75) },
    {
      title: "Quiz 4: Fortgeschrittene (B2-C1)",
      data: ALL_QUESTIONS.slice(75, 100),
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          Deutsch Sprachtest
        </h1>
        <p className="text-lg text-gray-600">
          Wähle einen Test aus, um dein Niveau zu prüfen.
        </p>
      </div>

      {!activeQuiz && activeQuiz !== 0 ? (
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {quizzes.map((quiz, idx) => (
            <button
              key={idx}
              onClick={() => setActiveQuiz(idx)}
              className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 text-left group"
            >
              <div className="text-blue-500 font-bold mb-2">Teil {idx + 1}</div>
              <h2 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                {quiz.title}
              </h2>
              <p className="text-gray-500 mt-2">{quiz.data.length} Fragen</p>
            </button>
          ))}
        </div>
      ) : (
        <div>
          <button
            onClick={() => setActiveQuiz(null)}
            className="mb-6 text-blue-600 hover:underline flex items-center mx-auto"
          >
            ← Zurück zur Auswahl
          </button>
          <GermanQuiz
            questions={quizzes[activeQuiz].data}
            quizTitle={quizzes[activeQuiz].title}
          />
        </div>
      )}
    </main>
  );
}
