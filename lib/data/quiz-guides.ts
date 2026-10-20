/**
 * Server-rendered study notes for each quiz page.
 *
 * The interactive quiz renders on the client, so before this a crawler saw a
 * quiz page as little more than a heading and an intro. These notes give each
 * page indexable substance: what the test covers, a few worked examples and
 * what to do with the score.
 *
 * Samples reference questions by `id` so the question, options and keyed answer
 * are read from the quiz's own bank and can never drift from it. Only
 * questions with one unambiguous correct answer are used as samples.
 */

export type QuizGuide = {
  /** Skills and grammar areas the question bank actually tests. */
  covers: string[];
  samples: { id: number; explanation: string }[];
};

export const QUIZ_GUIDES: Record<string, QuizGuide> = {
  "a1-level-test": {
    covers: [
      "Present-tense verb forms, including stem-changing verbs like lesen and nehmen",
      "Articles and pronouns in the nominative, accusative and dative",
      "Modal verbs: können, müssen, dürfen, möchten",
      "Perfect tense with haben and sein",
      "Two-way prepositions (hinter, an, auf) and simple comparatives",
      "Everyday vocabulary: health, food, shopping, housing and numbers",
    ],
    samples: [
      {
        id: 9,
        explanation:
          "Lesen is a stem-changing verb: the e becomes ie in the du and er/sie/es forms (du liest, er liest). Lest and leset are not German forms.",
      },
      {
        id: 14,
        explanation:
          "Umziehen (to move house) describes a change of place, so its perfect tense is built with sein, not haben: wir sind umgezogen.",
      },
      {
        id: 18,
        explanation:
          "Stellen describes movement towards a place (Wohin?), so the two-way preposition hinter takes the accusative. Der Turm becomes den Turm.",
      },
      {
        id: 19,
        explanation:
          "Schmecken takes the person in the dative: Das schmeckt mir. Mich is accusative, and sich would refer back to the fish itself.",
      },
    ],
  },
  "a2-level-test": {
    covers: [
      "Word order after weil, obwohl, dass, ob and aber",
      "Reflexive verbs with prepositions (sich ärgern über, sich freuen auf)",
      "Konjunktiv II for conditions (hätte, würde) and the present passive",
      "Infinitive clauses with zu and um ... zu",
      "Relative clauses and the genitive (wegen des Streiks, deren)",
      "Topic vocabulary: work, travel, environment and society",
    ],
    samples: [
      {
        id: 2,
        explanation:
          "Weil starts a subordinate clause, which sends the conjugated verb to the end: weil sie schöne Kleider mag.",
      },
      {
        id: 3,
        explanation:
          "Aber is a coordinating conjunction. It sits outside the clause, so normal verb-second order follows: aber er will die Schule verlassen.",
      },
      {
        id: 12,
        explanation:
          "Anfangen is a separable verb. In an infinitive clause, zu goes between the prefix and the stem and the whole thing is written as one word: anzufangen.",
      },
      {
        id: 15,
        explanation:
          "In standard written German, wegen takes the genitive. Der Streik becomes des Streiks, with -s added to the masculine noun.",
      },
    ],
  },
  "b1-level-test": {
    covers: [
      "Reflexive verbs and fixed prepositions (sich kümmern um, sich beschweren über)",
      "Genitive prepositions such as außerhalb and während",
      "Prepositional adverbs: darum, dafür, darauf",
      "Konjunktiv II in the past and passive with modal verbs",
      "Imperatives of stem-changing verbs and superlatives",
      "Vocabulary for personality, opinions and the workplace",
    ],
    samples: [
      {
        id: 3,
        explanation:
          "The verb is sich kümmern um + accusative (to take care of). The preposition is fixed and has to be learned with the verb.",
      },
      {
        id: 9,
        explanation:
          "Außerhalb is a genitive preposition. Die Stadt in the genitive is der Stadt. Des Stadts is wrong because Stadt is feminine.",
      },
      {
        id: 17,
        explanation:
          "The du-imperative of treffen keeps the e-to-i stem change of du triffst and drops the -st ending: Triff!",
      },
      {
        id: 23,
        explanation:
          "An unreal condition in the past uses Konjunktiv II of haben or sein plus the past participle in both clauses: wenn ich nicht gearbeitet hätte, hätte ich ...",
      },
    ],
  },
  "b2-level-test": {
    covers: [
      "Passive voice with modal verbs and Konjunktiv II in the past",
      "Verb-noun-preposition combinations (Rücksicht auf, Interesse an, Zweifel an)",
      "Extended participle attributes (das unter Druck entstandene Ergebnis)",
      "Reported speech with Konjunktiv I",
      "Consecutive and concessive clauses (so ..., dass; obwohl)",
      "Nominalisation and formal vocabulary for work and discussion",
    ],
    samples: [
      {
        id: 2,
        explanation:
          "The condition leaves out wenn and puts hätte first. The main clause then also uses Konjunktiv II in the past: hätte er ... vorbereitet.",
      },
      {
        id: 10,
        explanation:
          "The participle entstanden works as an adjective in front of Ergebnis. After the definite article das in the nominative singular, the ending is -e: das entstandene Ergebnis.",
      },
      {
        id: 16,
        explanation:
          "Interesse is followed by an + dative: Interesse an dem (am) neuen Konzept. Für and über do not combine with Interesse in this way.",
      },
      {
        id: 24,
        explanation:
          "Reported speech in formal German uses Konjunktiv I. For sein in the third person plural that is seien.",
      },
    ],
  },
  "c1-level-test": {
    covers: [
      "Academic and argumentative collocations (Anspruch erheben, Anlass geben)",
      "Infinitive clauses with zu, including separable verbs",
      "Adjective endings after prepositions and in extended attributes",
      "Correlative conjunctions such as insofern ..., als",
      "Fixed expressions with the dative (einer Sache gerecht werden)",
      "Precise word choice between near-synonyms",
    ],
    samples: [
      {
        id: 8,
        explanation:
          "Verzichten darauf introduces an infinitive clause with zu. Darlegen is separable, so zu goes inside the verb: darzulegen.",
      },
      {
        id: 10,
        explanation:
          "Einer Sache gerecht werden (to do justice to something) is a fixed expression with the dative. Werden is already in the sentence, so only gerecht fits the gap.",
      },
      {
        id: 13,
        explanation:
          "Insofern pairs with als to give a reason that limits a statement: problematic in so far as it ignores central aspects.",
      },
      {
        id: 17,
        explanation:
          "An takes the dative here, and the plural noun has no article, so the adjective takes the strong dative plural ending -en: an unzureichenden Abstimmungen.",
      },
    ],
  },
  "c2-level-test": {
    covers: [
      "Choosing between near-synonyms by register and nuance",
      "Fixed academic collocations (zum Scheitern verurteilt, Schlüsse ziehen)",
      "Vocabulary for evaluating arguments, studies and texts",
      "Infinitive constructions with modal verbs",
      "Formal written style and tone",
    ],
    samples: [
      {
        id: 4,
        explanation:
          "Zum Scheitern verurteilt (doomed to fail) is a fixed collocation. Misserfolg and Fehlschlag are close in meaning but do not combine with zum ... verurteilt.",
      },
      {
        id: 8,
        explanation:
          "Zwingend here means logically compelling. Verpflichtend and bindend mean obligatory in a legal or rule-based sense, which does not fit a conclusion.",
      },
      {
        id: 15,
        explanation:
          "Ohne ... zu wollen needs the bare infinitive before zu wollen: Schlüsse ziehen zu wollen. Gezogen and ziehend are participles and cannot stand there.",
      },
    ],
  },
  "practice-set-1": {
    covers: [
      "Present and past forms of common verbs, including sein and haben",
      "Word order in questions, main clauses and subordinate clauses",
      "Dative and accusative articles and possessives",
      "Konjunktiv II, the passive and reported speech",
      "Conjunctions: obwohl, als, denn, weil",
    ],
    samples: [
      {
        id: 2,
        explanation:
          "Kommen aus is used for the country or city you come from: Sie kommt aus Griechenland. Von is used for people or a starting point, not origin.",
      },
      {
        id: 9,
        explanation:
          "Stellen describes movement to a place (Wohin?), so auf takes the accusative. Der Tisch becomes den Tisch.",
      },
      {
        id: 10,
        explanation:
          "When a subordinate clause (Als Klaus jung war) comes first, it fills position one, so the conjugated verb comes next: wohnte er in München.",
      },
      {
        id: 25,
        explanation:
          "Possession is shown with the genitive. Mein Vater in the genitive is meines Vaters.",
      },
    ],
  },
  "practice-set-2": {
    covers: [
      "Personal and possessive pronouns in all cases",
      "Imperatives and present-tense stem changes (nimmst, fährst)",
      "Perfect and simple past of common verbs",
      "Relative pronouns and the order of object pronouns",
      "Purpose clauses with damit and um ... zu",
    ],
    samples: [
      {
        id: 29,
        explanation:
          "Helfen always takes a dative object: Kann ich dir helfen? Dich is accusative and is a common mistake here.",
      },
      {
        id: 38,
        explanation:
          "The relative pronoun takes its case from its own clause. Mit needs the dative, and the dative plural relative pronoun is denen.",
      },
      {
        id: 40,
        explanation:
          "Weil sends the conjugated verb to the end of its clause: weil Manfred zu spät gekommen ist.",
      },
      {
        id: 42,
        explanation:
          "When both objects are pronouns, the accusative comes before the dative: Kannst du es mir bringen?",
      },
    ],
  },
  "practice-set-3": {
    covers: [
      "Prepositions with fixed cases (wegen, verantwortlich für, sich kümmern um)",
      "Adjective endings after articles",
      "Reflexive pronouns in the dative",
      "Perfect tense with sein for movement and bleiben",
      "Relative clauses, comparatives and als ob",
    ],
    samples: [
      {
        id: 52,
        explanation:
          "Wegen takes the genitive. Das schlechte Wetter becomes des schlechten Wetters, with -en on the adjective and -s on the noun.",
      },
      {
        id: 57,
        explanation:
          "When the sentence already has an accusative object (die Hände), the reflexive pronoun moves to the dative: Ich wasche mir die Hände.",
      },
      {
        id: 59,
        explanation:
          "Mitgehen describes movement and bleiben describes staying in a state, and both form the perfect tense with sein.",
      },
      {
        id: 61,
        explanation:
          "Both objects are pronouns, so the accusative (ihn, for der Blumenstrauß) comes before the dative (ihr).",
      },
    ],
  },
  "practice-set-4": {
    covers: [
      "Passive voice in the present and past",
      "Verbs with fixed prepositions (warten auf, sich freuen auf, sich interessieren für)",
      "Comparatives with als",
      "Relative pronouns and subordinate clauses with dass, weil, bis",
      "Perfect tense with haben",
    ],
    samples: [
      {
        id: 82,
        explanation:
          "Warten always goes with auf + accusative: Er wartet auf den Bus.",
      },
      {
        id: 83,
        explanation:
          "Comparatives (besser, größer) are followed by als. Wie is used for equality: so gut wie.",
      },
      {
        id: 96,
        explanation:
          "A relative pronoun takes its gender from the noun (das Buch, neuter) and its case from its role in the clause. It is the subject here, so nominative: das.",
      },
      {
        id: 100,
        explanation:
          "Lernen has an object and no change of place, so its perfect tense uses haben: Ich habe gestern viel gelernt.",
      },
    ],
  },
};
