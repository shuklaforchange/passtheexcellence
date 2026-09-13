import Link from "next/link";

import {
  BlogArticle,
  BlogCta,
  Callout,
  FaqList,
  Lead,
  Section,
  SimpleTable,
} from "../BlogArticle";
import { articleGraph, articleMetadata } from "../articleMeta";
import type { ArticleConfig } from "../articleMeta";

const config: ArticleConfig = {
  slug: "german-word-order-explained",
  title: "German Word Order Explained for Nepali Speakers",
  seoTitle: "German Word Order Explained Simply",
  description:
    "German word order rules explained for Nepali learners: verb second, verb last after weil and dass, and the TeKaMoLo order for time, manner and place.",
  summary:
    "Nepali puts the verb at the end. English puts it second. German does both, depending on the clause — and that is exactly why it feels confusing. Here is the underlying system.",
  category: "German Grammar",
  publishedAt: "2026-09-13",
  readTime: "10 min read",
  keywords: [
    "german word order",
    "german sentence structure",
    "verb second german",
    "weil dass word order",
    "tekamolo",
    "learn german in nepali",
    "german grammar nepali",
  ],
  about: [
    {
      name: "German language",
      sameAs: "https://en.wikipedia.org/wiki/German_language",
    },
    {
      name: "Word order",
      sameAs: "https://en.wikipedia.org/wiki/Word_order",
    },
  ],
  faqs: [
      {
        question: "What is the basic word order rule in German?",
        answer:
          "In a main-clause statement the conjugated verb is always the second element. The first position can hold the subject, a time expression, a place or an object, and whatever goes there, the verb follows it immediately and the subject moves to just after the verb.",
      },
      {
        question: "Why does the verb go to the end after weil?",
        answer:
          "Because weil is a subordinating conjunction, and subordinating conjunctions push the conjugated verb to the final position of their clause. The same happens after dass, wenn, ob, obwohl, damit, bevor, nachdem and während. Nepali speakers often find this natural, since Nepali is verb-final by default.",
      },
      {
        question: "What is the difference between weil and denn?",
        answer:
          "Both mean because and can usually be swapped. Weil is subordinating and sends the verb to the end of the clause; denn is coordinating and changes nothing. If your word order is shaky under pressure, denn is the safer option in speaking, though weil is far more common in writing.",
      },
      {
        question: "What does TeKaMoLo mean?",
        answer:
          "It is a mnemonic for the default order of information in the middle of a German sentence: Temporal, Kausal, Modal, Lokal — time, reason, manner, place. English usually puts place before time, so reversing that habit is what makes a German sentence stop sounding translated.",
      },
      {
        question: "Where does nicht go in a German sentence?",
        answer:
          "To negate a whole sentence, nicht goes near the end, but before any final verb part such as a participle or infinitive. To negate one specific word, it goes directly before that word. Nouns with ein or with no article take kein rather than nicht.",
      },
      {
        question: "Is German word order easier for Nepali speakers than for English speakers?",
        answer:
          "In one respect, yes. Nepali is verb-final, so subordinate clauses like weil ich müde bin feel intuitive rather than strange. The harder part for Nepali speakers is the verb-second rule in main clauses and the inversion it forces, since Nepali does not work that way.",
      },
    ],
};

export const metadata = articleMetadata(config);

export default function GermanWordOrderPage() {
  return (
    <BlogArticle
      category={config.category}
      title={config.title}
      description={config.summary}
      publishedAt="13 September 2026"
      readTime={config.readTime}
      jsonLd={articleGraph(config)}
    >
      <Lead>
        Nepali speakers have an unusual experience with German word order. Parts
        of it feel instantly natural — more natural than they do to an English
        speaker — and other parts feel impossible. Both reactions come from the
        same source.
      </Lead>

      <p>
        Nepali is a verb-final language. म भात खान्छु — literally &ldquo;I rice
        eat&rdquo;. The verb waits until the end. English almost never does this.
        German does it sometimes, and the &ldquo;sometimes&rdquo; is the whole
        difficulty.
      </p>

      <p>
        So when your teacher says <em>weil ich müde bin</em> — because I tired
        am — and the class of English speakers groans, you may find yourself
        thinking that it sounds perfectly reasonable. It does. You already have
        the instinct. What you need is the rule that tells you{" "}
        <strong>when</strong> to use it.
      </p>

      <Callout title="The short version">
        <ul>
          <li>
            In a normal statement, the conjugated verb is{" "}
            <strong>always the second element</strong>. Not the second word — the
            second element.
          </li>
          <li>
            After <em>weil</em>, <em>dass</em>, <em>wenn</em>, <em>ob</em> and
            their relatives, the verb goes <strong>to the very end</strong>.
          </li>
          <li>
            After <em>und</em>, <em>aber</em>, <em>oder</em>, <em>denn</em> and{" "}
            <em>sondern</em>, <strong>nothing changes</strong>.
          </li>
          <li>
            When the middle of a sentence gets crowded, the order is{" "}
            <strong>time, manner, place</strong> — TeKaMoLo.
          </li>
        </ul>
      </Callout>

      <Section title="Rule one: the verb is the second element">
        <p>
          This is the backbone of German, and it is worth stating precisely
          because the usual phrasing misleads people. The rule is not &ldquo;the
          verb is the second word&rdquo;. It is that the verb occupies the second{" "}
          <strong>position</strong>, and a position can hold several words.
        </p>

        <SimpleTable
          headers={["Position 1", "Position 2 (verb)", "Rest"]}
          rows={[
            ["Ich", "lerne", "jeden Tag Deutsch."],
            ["Jeden Tag", "lerne", "ich Deutsch."],
            ["Deutsch", "lerne", "ich jeden Tag."],
            ["Seit drei Monaten", "lerne", "ich Deutsch."],
            ["Mit meinem Bruder", "lerne", "ich Deutsch."],
          ]}
        />

        <p>
          Look at row four. <em>Seit drei Monaten</em> is three words, but it is
          one element — one unit of meaning — so the verb still counts as second.
        </p>

        <p>
          Now look at what happened to <em>ich</em>. When something else takes
          first position, the subject does not disappear; it moves to just after
          the verb. This is called inversion, and it is not optional. The most
          common beginner mistake in German is writing{" "}
          <em>Jeden Tag ich lerne Deutsch</em>, which pushes the verb to third
          position and is simply wrong.
        </p>

        <p>
          The flexibility is the point. German lets you front almost anything for
          emphasis, and the verb-second rule is what keeps the sentence
          parseable while you do it. Starting with <em>Deutsch</em> emphasises
          the subject matter; starting with <em>seit drei Monaten</em> emphasises
          the duration. In Nepali you would achieve the same shift with particles
          and stress. German does it with position.
        </p>

        <Callout title="Questions and commands break the rule on purpose">
          <p>
            <strong>Yes/no questions</strong> put the verb first:{" "}
            <em>Lernst du Deutsch?</em>
          </p>
          <p>
            <strong>W-questions</strong> keep verb-second, with the question word
            in first position: <em>Wann lernst du Deutsch?</em>
          </p>
          <p>
            <strong>Commands</strong> put the verb first:{" "}
            <em>Lern Deutsch!</em> / <em>Lernen Sie Deutsch!</em>
          </p>
          <p>
            These are not exceptions so much as a signal. Verb-first tells the
            listener immediately that something other than a statement is coming.
          </p>
        </Callout>
      </Section>

      <Section title="Rule two: the bracket">
        <p>
          German has a structure that English lacks and that trips up almost
          everyone: when a sentence has two verb parts, they split and wrap
          around the middle of the sentence.
        </p>

        <SimpleTable
          headers={["Structure", "Example", "Literally"]}
          rows={[
            [
              "Modal verb",
              "Ich muss heute Deutsch lernen.",
              "I must today German learn.",
            ],
            [
              "Perfect tense",
              "Ich habe gestern Deutsch gelernt.",
              "I have yesterday German learned.",
            ],
            [
              "Future tense",
              "Ich werde morgen Deutsch lernen.",
              "I will tomorrow German learn.",
            ],
            [
              "Separable verb",
              "Ich stehe um sechs Uhr auf.",
              "I stand at six o'clock up.",
            ],
            [
              "Passive",
              "Das Buch wird oft gelesen.",
              "The book is often read.",
            ],
          ]}
        />

        <p>
          The conjugated part stays in position two. The other part — the
          infinitive, the participle, the separable prefix — goes to the end.
          Everything else sits between them, inside the bracket.
        </p>

        <p>
          Separable verbs are the version that startles people most.{" "}
          <em>aufstehen</em> means to get up, but in a main clause it tears in
          half and the <em>auf</em> travels to the end of the sentence. In a long
          sentence it can end up a very long way from its verb:{" "}
          <em>Ich stehe an Wochentagen normalerweise schon um sechs Uhr auf.</em>
        </p>

        <p>
          This is also why listening to German feels harder than reading it.
          Until that final word arrives, you may not know whether the speaker is
          standing up, going out, or calling someone. German speakers are
          comfortable holding a sentence open; learners have to train for it.
        </p>
      </Section>

      <Section title="Rule three: subordinating conjunctions send the verb to the end">
        <p>
          This is the rule that will feel familiar. After certain connecting
          words, the entire conjugated verb moves to the final position.
        </p>

        <SimpleTable
          headers={["Conjunction", "Meaning", "Example"]}
          rows={[
            ["weil", "because", "Ich lerne Deutsch, weil ich nach Deutschland gehe."],
            ["dass", "that", "Ich weiß, dass du Deutsch lernst."],
            ["wenn", "if / when", "Wenn ich Zeit habe, lerne ich Deutsch."],
            ["ob", "whether", "Ich frage, ob er Deutsch spricht."],
            ["obwohl", "although", "Ich gehe, obwohl es regnet."],
            ["damit", "so that", "Ich lerne, damit ich B1 schaffe."],
            ["bevor", "before", "Bevor ich schlafe, lerne ich Vokabeln."],
            ["nachdem", "after", "Nachdem ich gegessen habe, lerne ich."],
            ["während", "while", "Während ich koche, höre ich Deutsch."],
            ["seit / seitdem", "since", "Seitdem ich hier wohne, lerne ich Deutsch."],
          ]}
        />

        <p>
          Compare the two halves of this sentence carefully:
        </p>

        <p>
          <em>Ich lerne Deutsch, weil ich nach Deutschland gehen will.</em>
        </p>

        <p>
          In the main clause, <em>lerne</em> is in position two. In the
          subordinate clause, both verb parts pile up at the end —{" "}
          <em>gehen will</em> — with the conjugated verb dead last. Note that
          order: the infinitive comes first and the conjugated verb takes the
          final slot. Learners usually get this backwards on the first attempt.
        </p>

        <Callout title="If the subordinate clause comes first">
          <p>
            A subordinate clause can lead the sentence. When it does, the whole
            clause counts as <strong>position one</strong>, so the main verb
            still has to come immediately after it.
          </p>
          <p>
            <em>Weil ich müde bin, gehe ich ins Bett.</em>
          </p>
          <p>
            Two verbs end up side by side across the comma —{" "}
            <em>bin, gehe</em>. That looks alarming and is completely correct.
            Nepali learners often accept this more readily than English speakers,
            because किनभने म थाकेको छु, म सुत्न जान्छु has a similar shape.
          </p>
        </Callout>
      </Section>

      <Section title="The conjunctions that change nothing">
        <p>
          Five common conjunctions are coordinating rather than subordinating,
          and they leave word order completely alone. They sit outside the
          sentence and join two independent clauses.
        </p>

        <SimpleTable
          headers={["Conjunction", "Meaning", "Example"]}
          rows={[
            ["und", "and", "Ich lerne Deutsch und ich arbeite."],
            ["aber", "but", "Ich lerne Deutsch, aber es ist schwer."],
            ["oder", "or", "Lernst du Deutsch oder arbeitest du?"],
            ["denn", "because", "Ich lerne Deutsch, denn ich gehe nach Deutschland."],
            ["sondern", "but rather", "Ich lerne nicht Englisch, sondern Deutsch."],
          ]}
        />

        <p>
          The pair to watch is <em>weil</em> and <em>denn</em>. Both translate as
          &ldquo;because&rdquo; and mean effectively the same thing, but{" "}
          <em>weil</em> sends the verb to the end and <em>denn</em> does not.
        </p>

        <p>
          <em>Ich lerne Deutsch, weil ich nach Deutschland gehe.</em>
          <br />
          <em>Ich lerne Deutsch, denn ich gehe nach Deutschland.</em>
        </p>

        <p>
          Both are correct. If you are unsure of your word order under pressure —
          in a speaking examination, for instance — <em>denn</em> is the safer
          choice, because it asks nothing of you. Use it as a fallback, not as a
          permanent avoidance strategy.
        </p>
      </Section>

      <Section title="TeKaMoLo: ordering the middle">
        <p>
          Once a sentence has several pieces of information in the middle, German
          has a default order. The mnemonic is <strong>TeKaMoLo</strong>:{" "}
          <em>Temporal, Kausal, Modal, Lokal</em> — time, reason, manner, place.
        </p>

        <SimpleTable
          headers={["Te — when?", "Ka — why?", "Mo — how?", "Lo — where?"]}
          rows={[
            ["heute", "wegen der Arbeit", "mit dem Bus", "nach Kathmandu"],
            ["morgen", "aus Interesse", "allein", "in die Schule"],
            ["jeden Tag", "—", "gern", "zu Hause"],
          ]}
        />

        <p>Put together:</p>

        <p>
          <em>
            Ich fahre heute wegen der Arbeit mit dem Bus nach Kathmandu.
          </em>
        </p>

        <p>
          English tends to put place before time — &ldquo;I&rsquo;m going to
          Kathmandu today&rdquo;. German reverses that, and the reversal is the
          single most common source of sentences that are grammatically legal but
          sound foreign.
        </p>

        <p>
          TeKaMoLo is a default, not a law. Moving an element to the front for
          emphasis is normal and native speakers do it constantly. But when you
          have no particular emphasis in mind, this order will always sound
          right.
        </p>
      </Section>

      <Section title="Where nicht goes">
        <p>
          Negation placement is a genuinely fiddly corner, and the practical
          version fits in four lines.
        </p>

        <SimpleTable
          headers={["Situation", "Position of nicht", "Example"]}
          rows={[
            ["Negating a whole sentence", "Near the end", "Ich lerne heute nicht."],
            ["With a verb bracket", "Before the final verb part", "Ich habe gestern nicht gelernt."],
            ["Negating one word", "Directly before that word", "Ich lerne nicht Deutsch, sondern Französisch."],
            ["With an adjective", "Before the adjective", "Das ist nicht gut."],
            ["With a place", "Before the place", "Ich gehe nicht nach Hause."],
          ]}
        />

        <p>
          One thing to keep separate: <em>nicht</em> negates verbs, adjectives
          and specific things, while <em>kein</em> negates nouns that carry{" "}
          <em>ein</em> or no article at all. <em>Ich habe kein Auto</em>, never{" "}
          <em>Ich habe nicht ein Auto</em>.
        </p>
      </Section>

      <Section title="How to practise this so it becomes automatic">
        <p>
          Word order is a motor habit more than a knowledge problem. You can
          recite the rules perfectly and still produce the wrong sentence at
          speed, because speaking does not leave time to consult a rule. The fix
          is repetition of the pattern, not review of the explanation.
        </p>

        <Callout title="A four-week routine">
          <ul>
            <li>
              <strong>Week one.</strong> Verb-second only. Take ten simple
              sentences and rewrite each one three times, starting with a
              different element each time. Say them aloud.
            </li>
            <li>
              <strong>Week two.</strong> The bracket. Ten sentences a day using a
              modal verb, then ten in the perfect tense. Focus on getting the
              final element right.
            </li>
            <li>
              <strong>Week three.</strong> <em>weil</em> and <em>dass</em> only.
              Answer every <em>warum?</em> question you can invent, using{" "}
              <em>weil</em> each time and forcing the verb to the end.
            </li>
            <li>
              <strong>Week four.</strong> TeKaMoLo. Describe your daily routine
              in five long sentences, each containing a time, a manner and a
              place.
            </li>
          </ul>
        </Callout>

        <p>
          Reading aloud is undervalued here. Take any A2 text and read it out at
          normal speed for ten minutes a day. You are not studying the grammar;
          you are letting the rhythm of German sentences become familiar enough
          that a wrong order starts to sound wrong. That instinct is what you are
          actually building.
        </p>
      </Section>

      <Section title="Frequently asked questions">
        <FaqList faqs={config.faqs ?? []} />
      </Section>

      <Section title="What to study alongside this">
        <p>
          Word order and cases reinforce each other, because German can only
          afford flexible order thanks to the case endings that mark who is doing
          what. Read{" "}
          <Link href="/blogs/akkusativ-vs-dativ-german-cases">
            the guide to Akkusativ and Dativ
          </Link>{" "}
          next, and make sure your{" "}
          <Link href="/blogs/der-die-das-german-articles">
            article genders
          </Link>{" "}
          are solid underneath both.
        </p>
        <p>
          To check where you stand, the free{" "}
          <Link href="/quiz/a1-level-test">A1</Link> and{" "}
          <Link href="/quiz/a2-level-test">A2 level tests</Link> both include
          word-order questions and take only a few minutes.
        </p>
      </Section>

      <BlogCta
        title="Practise word order with a teacher who speaks Nepali"
        description="Rules are quick to read and slow to internalise. Our classes drill sentence structure aloud, every day, in Nepali. Sit a free demo class first."
        primaryHref="/courses"
        primaryLabel="View German courses"
      />
    </BlogArticle>
  );
}
