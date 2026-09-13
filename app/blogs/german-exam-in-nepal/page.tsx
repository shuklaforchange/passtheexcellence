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
  slug: "german-exam-in-nepal",
  title: "German Exam in Nepal: Where to Take It and How It Works",
  seoTitle: "German Exam in Nepal — Where and How to Take It",
  description:
    "Where to sit Goethe, ÖSD and telc German exams in Nepal, how the four modules work, what documents you need, and how to know you are ready before you pay the fee.",
  summary:
    "You cannot sit a German exam at a private institute. Here is who actually administers them in Nepal, how registration works, and what each level tests.",
  category: "German Exams",
  publishedAt: "2026-09-13",
  readTime: "12 min read",
  keywords: [
    "german exam nepal",
    "german exam nepal kathmandu",
    "goethe exam nepal",
    "german language exam institute nepal",
    "a1 certificate german nepal",
    "goethe zertifikat nepal",
    "osd telc exam nepal",
    "german exam registration nepal",
  ],
  about: [
    {
      name: "Goethe-Institut",
      sameAs: "https://en.wikipedia.org/wiki/Goethe-Institut",
    },
    {
      name: "Common European Framework of Reference for Languages",
      sameAs:
        "https://en.wikipedia.org/wiki/Common_European_Framework_of_Reference_for_Languages",
    },
    { name: "Nepal", sameAs: "https://en.wikipedia.org/wiki/Nepal" },
  ],
  faqs: [
    {
      question: "Where can I take a German exam in Nepal?",
      answer:
        "Goethe-Zentrum Kathmandu is the official Goethe examination centre for Nepal and administers the Goethe-Zertifikat. ÖSD and telc examinations are held at their own authorised centres. No private language institute, including ours, can administer any of these — a certificate from a language school is not the same thing as an internationally recognised German certificate.",
    },
    {
      question: "Which German certificate do I need for a visa?",
      answer:
        "For an Ausbildung or student visa, a B1 certificate from a recognised provider — Goethe-Institut, ÖSD, telc or TestDaF — is the standard requirement, with B2 commonly expected in healthcare. Certificates issued by private institutes are not accepted for visa purposes. Confirm the exact requirement with the German mission and with your employer or university.",
    },
    {
      question: "How is the German exam structured?",
      answer:
        "Every level is examined in four modules: Lesen (reading), Hören (listening), Schreiben (writing) and Sprechen (speaking). At A2 and above the Goethe examination allows modules to be taken and passed separately at many centres, so a failed module can often be retaken on its own rather than repeating the whole examination.",
    },
    {
      question: "How much does the German exam cost in Nepal?",
      answer:
        "Fees vary by level and by examination body, and they are revised periodically, so any figure quoted in a blog will eventually be wrong. Check the current prices directly on the examination centre's own prices and schedules page before budgeting.",
    },
    {
      question: "How do I register for the Goethe exam in Nepal?",
      answer:
        "Goethe-Zentrum Kathmandu holds external examinations on Sundays each month and announces registration openings through its own website and social media channels. Candidates are generally expected to submit the form in person with an original identity document — citizenship, passport or national ID — plus a photocopy. Seats are limited, so register as soon as a date opens.",
    },
    {
      question: "Do I have to study at the exam centre to sit the exam?",
      answer:
        "No. External candidates can register for examinations without having studied at that centre. You can prepare anywhere — including online — and sit the examination as an external candidate.",
    },
    {
      question: "What happens if I fail one module?",
      answer:
        "At A2 and above, modules can usually be retaken individually rather than repeating the entire examination, which saves both time and fee. Rules differ between examination bodies and can change, so confirm the retake policy with your centre before you register.",
    },
    {
      question: "Does Pass The Excellence conduct German exams?",
      answer:
        "No. We are a language institute: we teach German from A1 to B2 and prepare students for examinations, but we are not an examination centre and cannot issue Goethe, ÖSD or telc certificates. Our certificate of completion records that you finished our course; it is not a substitute for an official certificate.",
    },
  ],
};

export const metadata = articleMetadata(config);

export default function GermanExamInNepalPage() {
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
        The most common misunderstanding in German learning in Nepal is the
        difference between a course certificate and an exam certificate. They are
        not the same document, they are not issued by the same organisation, and
        only one of them is accepted for a visa.
      </Lead>

      <p>
        If you have been told that finishing a course at an institute gives you
        &ldquo;your A1 certificate&rdquo;, you have been told something
        misleading. Here is how it actually works.
      </p>

      <Callout title="The short version">
        <ul>
          <li>
            German examinations in Nepal are administered by{" "}
            <strong>authorised examination centres</strong>, not by language
            schools.
          </li>
          <li>
            <strong>Goethe-Zentrum Kathmandu</strong> is the official Goethe
            examination centre for Nepal. ÖSD and telc have their own authorised
            centres.
          </li>
          <li>
            You can <strong>prepare anywhere</strong> — including online — and
            register as an external candidate.
          </li>
          <li>
            Every level tests four modules: reading, listening, writing and
            speaking.
          </li>
          <li>
            A certificate from a private institute is a record of attendance. It
            is <strong>not</strong> accepted for visa purposes.
          </li>
        </ul>
      </Callout>

      <Section title="Course certificate vs exam certificate">
        <p>
          This distinction decides whether a year of study ends in a visa
          application or in disappointment, so it is worth being precise.
        </p>

        <SimpleTable
          headers={["", "Course certificate", "Exam certificate"]}
          rows={[
            [
              "Issued by",
              "The institute you studied at",
              "An authorised examination body",
            ],
            [
              "What it proves",
              "You attended and completed a course",
              "You were independently assessed at a CEFR level",
            ],
            [
              "Assessed by",
              "Your own teachers",
              "Trained external examiners",
            ],
            ["Accepted for a visa", "No", "Yes"],
            [
              "Accepted by employers",
              "Rarely, and only as supporting evidence",
              "Yes",
            ],
            ["Recognised outside Nepal", "No", "Yes, internationally"],
          ]}
        />

        <p>
          Our own certificate of completion sits firmly in the left column, and
          we say so on every course page. It tells a future employer that you
          finished a structured course. It does not tell anyone that an
          independent examiner assessed your German, because we did not.
        </p>

        <p>
          Any institute in Nepal that implies its own certificate will satisfy an
          embassy is either confused or being dishonest. It is worth asking the
          question directly before you pay a fee.
        </p>
      </Section>

      <Section title="Who administers German exams in Nepal">
        <p>
          Three examination bodies matter for Nepali candidates. All three are
          recognised for visa purposes.
        </p>

        <SimpleTable
          headers={["Body", "Certificate", "Notes"]}
          rows={[
            [
              "Goethe-Institut",
              "Goethe-Zertifikat A1–C2",
              "The most widely recognised. Administered in Nepal by Goethe-Zentrum Kathmandu, the official examination centre for the country.",
            ],
            [
              "ÖSD",
              "ÖSD-Zertifikat A1–C2",
              "The Austrian system, accepted for German visa purposes on the same footing.",
            ],
            [
              "telc",
              "telc Deutsch A1–C2",
              "Widely used across Europe, with sector-specific versions such as telc Deutsch B1·B2 Pflege for nursing.",
            ],
            [
              "TestDaF",
              "TestDaF",
              "Aimed at university admission at B2–C1 rather than at A1–B1 learners.",
            ],
          ]}
        />

        <Callout title="Which one should you take?">
          <p>
            For most Nepali candidates the honest answer is{" "}
            <strong>whichever one you can actually get a seat for</strong>, at
            the level you need, on a date that fits your application deadline.
          </p>
          <p>
            Goethe is the most widely recognised name and the most common choice.
            But an ÖSD or telc certificate at the same level is accepted for the
            same purposes, and waiting four months for a Goethe seat when a telc
            date is available next month is a poor trade if you have a deadline.
          </p>
          <p>
            The one case where the choice genuinely matters is nursing, where
            employers sometimes specify a particular sector examination. Check
            with the employer before booking.
          </p>
        </Callout>
      </Section>

      <Section title="How the exam is structured">
        <p>
          Every level, from A1 upward, tests the same four skills. The tasks get
          harder; the structure does not change.
        </p>

        <SimpleTable
          headers={["Module", "German", "What it tests"]}
          rows={[
            [
              "Reading",
              "Lesen",
              "Notices, emails, advertisements, short articles; finding specific information",
            ],
            [
              "Listening",
              "Hören",
              "Announcements, conversations, phone messages, short broadcasts",
            ],
            [
              "Writing",
              "Schreiben",
              "Forms, messages and emails; at B1, a structured opinion piece",
            ],
            [
              "Speaking",
              "Sprechen",
              "Introducing yourself, asking and answering, and at B1 presenting and discussing a topic",
            ],
          ]}
        />

        <p>
          At A2 and above, the Goethe examination is modular at most centres,
          which matters more than it sounds. If you pass three modules and fail
          one, you can normally retake just that module rather than sitting the
          whole examination again. Policies differ between bodies and change over
          time, so confirm before you register.
        </p>

        <p>
          Speaking is the module Nepali candidates fail most often, and the
          reason is almost always the same: the candidate prepared by reading and
          doing grammar exercises, because those are the comfortable activities.
          Reading is the easiest skill to build alone and the least useful proxy
          for your actual level.
        </p>
      </Section>

      <Section title="Registering, in practice">
        <p>
          The mechanics matter, because seats are limited and deadlines are real.
        </p>

        <p>
          <strong>Watch for announcements.</strong> Goethe-Zentrum Kathmandu runs
          external examinations on Sundays each month and announces registration
          openings through its own website and social channels. Dates are not on
          a fixed annual calendar you can plan around a year ahead — you have to
          watch for them.
        </p>

        <p>
          <strong>Expect to register in person.</strong> Candidates are generally
          expected to submit the form at the centre, with an original identity
          document — citizenship, passport or national ID — plus a photocopy. If
          you live outside the Kathmandu valley, budget for the trip.
        </p>

        <p>
          <strong>Register early.</strong> Seats fill. This is the single most
          common reason a candidate misses an intake despite being ready: not the
          German, the seat.
        </p>

        <p>
          <strong>Use the same name everywhere.</strong> The name on your
          certificate must match your passport and your academic documents
          exactly. Inconsistent spellings across documents cause real problems at
          the visa stage, and correcting a certificate after the fact is slow.
        </p>

        <Callout title="Always check the centre's own page for fees and dates">
          <p>
            We deliberately do not publish examination fees here. They vary by
            level and by body, and they are revised periodically — any number
            printed in a blog post is a number that will eventually be wrong and
            that someone will budget around.
          </p>
          <p>
            Check the examination centre&rsquo;s own prices and schedules page at
            the time you plan to register, and treat any third-party figure,
            including ours, as unreliable.
          </p>
        </Callout>
      </Section>

      <Section title="Knowing you are ready before you pay">
        <p>
          Examination fees are significant, and a failed attempt costs both the
          fee and the wait for the next date. A few honest checks are worth more
          than optimism.
        </p>

        <p>
          <strong>Can you do the speaking tasks aloud, unprepared?</strong> Not
          &ldquo;do you understand them&rdquo; — can you actually produce a
          two-minute answer with someone listening? If you have only ever
          practised in your head, you have not tested this.
        </p>

        <p>
          <strong>Have you written under time pressure?</strong> Writing a B1
          email with a dictionary and unlimited time tells you nothing about
          writing one in twenty minutes without help.
        </p>

        <p>
          <strong>Can you follow audio at full speed?</strong> Not slowed down,
          not with subtitles. Listening at natural speed is a separate skill from
          understanding a transcript.
        </p>

        <p>
          <strong>Have you sat a full timed mock?</strong> All four modules, in
          order, in one sitting. Stamina is a real factor and most candidates
          have never tested it.
        </p>

        <p>
          Our free <Link href="/quiz">German level tests</Link> cover A1 to C2 and
          take a few minutes each. They are timed and multiple-choice, so they
          test grammar and reading rather than speaking or writing — treat a good
          score as a floor, not a confirmation. A weak score is a reliable signal
          that you are not yet ready to pay a fee.
        </p>
      </Section>

      <Section title="How preparation actually differs from a normal course">
        <p>
          A general course teaches you German. Examination preparation teaches
          you to demonstrate German under specific conditions, and the two are
          not the same work.
        </p>
        <p>
          Candidates lose marks for reasons that have nothing to do with language
          ability: misreading a task, answering a different question from the one
          asked, running out of time on the writing module, or giving a one-line
          answer where the examiner is waiting for development. These are
          format problems, and they are fixed by practising the format.
        </p>
        <p>
          If you have a deadline, build in a preparation phase that is separate
          from finishing your course level — ideally several weeks of timed
          practice on past-paper formats after you are comfortable with the
          language itself.
        </p>
      </Section>

      <Section title="Frequently asked questions">
        <FaqList faqs={config.faqs ?? []} />
      </Section>

      <Section title="Where to go from here">
        <p>
          If you are choosing a level, our{" "}
          <Link href="/courses/a1-german-course">A1</Link>,{" "}
          <Link href="/courses/a2-german-course">A2</Link>,{" "}
          <Link href="/courses/b1-german-course">B1</Link> and{" "}
          <Link href="/courses/b2-german-course">B2</Link> pages set out exactly
          what each level covers and what it lets you apply for.
        </p>
        <p>
          If your goal is Ausbildung, read{" "}
          <Link href="/blogs/ausbildung-in-germany-from-nepal">
            the complete guide to Ausbildung from Nepal
          </Link>
          , which explains why B1 is the gate. And to plan a realistic timeline
          backwards from an examination date, see{" "}
          <Link href="/blogs/how-long-does-it-take-to-learn-german">
            how long German actually takes
          </Link>
          .
        </p>
      </Section>

      <BlogCta
        title="Prepare properly, then sit the exam"
        description="We teach the language and the exam format in Nepali, then you register as an external candidate at an authorised centre. Free demo class before you pay anything."
        primaryHref="/courses"
        primaryLabel="View German courses"
      />
    </BlogArticle>
  );
}
