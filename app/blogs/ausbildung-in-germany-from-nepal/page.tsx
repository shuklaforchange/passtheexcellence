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
  slug: "ausbildung-in-germany-from-nepal",
  title: "Ausbildung in Germany from Nepal: A Complete Guide",
  seoTitle: "Ausbildung in Germany from Nepal — Full Guide",
  description:
    "How Ausbildung works for Nepali applicants: the German level you need, eligibility, the application sequence, costs, and the mistakes that cause rejections.",
  summary:
    "Ausbildung is paid vocational training in Germany, and it is the most realistic route there for many Nepali students. Everything below turns on one requirement: German at B1.",
  category: "Germany Pathway",
  publishedAt: "2026-09-13",
  readTime: "14 min read",
  keywords: [
    "ausbildung in germany from nepal",
    "ausbildung requirements nepal",
    "ausbildung visa nepal",
    "b1 german for ausbildung",
    "vocational training germany nepal",
    "ausbildung age limit",
    "ausbildung salary germany",
  ],
  about: [
    {
      name: "Vocational education in Germany",
      sameAs: "https://en.wikipedia.org/wiki/Vocational_education_in_Germany",
    },
    { name: "Germany", sameAs: "https://en.wikipedia.org/wiki/Germany" },
    { name: "Nepal", sameAs: "https://en.wikipedia.org/wiki/Nepal" },
  ],
  faqs: [
      {
        question: "Is B1 German enough for Ausbildung in Germany?",
        answer:
          "B1 from a recognised provider is the standard language requirement for a vocational training visa and is sufficient for many programmes. Healthcare and nursing generally require B2, and employers in customer-facing or safety-critical roles often prefer it. Treat B1 as the minimum and confirm the requirement with your specific employer.",
      },
      {
        question: "What is the age limit for Ausbildung in Germany?",
        answer:
          "Published sources disagree: some cite an upper limit of around 30, others around 35 under the relevant residence provision for vocational training. What is consistent is that employers apply their own preferences and that older applicants face more questions. If you are near either figure, confirm directly with the German mission before committing to a year of language study.",
      },
      {
        question: "Can I do Ausbildung in Germany without German?",
        answer:
          "Realistically, no. Training is delivered in German, including the vocational school classes and the final chamber examination, and interviews are conducted in German. A small number of English-taught programmes are advertised, but they are rare, and German is still required for daily life and usually for the visa.",
      },
      {
        question: "How long does the whole process take from Nepal?",
        answer:
          "Plan on 14 to 20 months from a standing start: eight to twelve months to reach and certify B1, two to four months for applications and interviews, and a variable visa processing period. Anyone promising six months is not describing a normal case.",
      },
      {
        question: "Do I get paid during Ausbildung?",
        answer:
          "In company-based Ausbildung, yes — a training wage from the first month, rising across the training period. School-based training, which is common in healthcare and social care, often pays little or nothing, which changes what you must show financially. Establish which type an offer is before accepting it.",
      },
      {
        question: "Which qualification do I need from Nepal?",
        answer:
          "Many trades accept Class 10 (SEE) as a minimum and several fields expect Class 12. Requirements vary by field and employer, and documents generally need translation and attestation. Check the specific requirement for your target trade rather than assuming a single standard.",
      },
      {
        question: "Does Pass The Excellence arrange Ausbildung placements?",
        answer:
          "No. We are a language institute. We teach German from A1 to B2 and prepare students for examinations, but we do not place students with employers, process visas or give immigration advice. For those, work with the German mission and, if you choose, a reputable licensed consultancy.",
      },
    ],
};

export const metadata = articleMetadata(config);

export default function AusbildungFromNepalPage() {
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
        Ausbildung is Germany&rsquo;s dual vocational training system. You work
        at a company, study at a vocational school, and get paid while you do
        it. For a great many Nepali students it is a more realistic route to
        Germany than university — no tuition, a salary from month one, and a
        recognised qualification at the end.
      </Lead>

      <p>
        It is also the subject of more misinformation than almost anything else
        in this field. Agents promise placements they cannot deliver, quote
        salaries that ignore tax, and describe the German requirement as
        something you can sort out later.
      </p>

      <p>
        You cannot sort it out later. German is the gate, and everything in this
        guide leads back to it.
      </p>

      <Callout title="Before anything else: what we do and do not do">
        <p>
          Pass The Excellence is a language institute. We teach German and
          prepare students for examinations. We do{" "}
          <strong>not</strong> place students with employers, process visas, or
          give immigration advice, and we are not an examination centre.
        </p>
        <p>
          This guide is written so you can plan the language half properly. For
          the visa half, the authoritative sources are the German mission
          responsible for Nepal and the official{" "}
          <em>Make it in Germany</em> portal — not a blog, ours included.
        </p>
      </Callout>

      <Callout title="⚠️ Verify the numbers before you rely on them">
        <p>
          Figures in this article were checked in September 2026 against
          publicly available guidance. Financial thresholds, age rules and
          document lists <strong>change, sometimes annually</strong>, and
          published sources disagree with each other more often than you would
          expect — the age limit in particular is reported differently by
          different sites.
        </p>
        <p>
          Treat everything here as a planning estimate to orient yourself, and
          confirm the current position with the German mission before you make a
          decision that costs money.
        </p>
      </Callout>

      <Section title="What Ausbildung actually is">
        <p>
          The word means &ldquo;training&rdquo;, and the system is genuinely
          different from anything in Nepal&rsquo;s education structure, which is
          why it is so often misunderstood.
        </p>
        <p>
          A <strong>duale Ausbildung</strong> splits your week between two
          places. Three or four days you work at a company as a trainee, doing
          real work under supervision. The other one or two days you attend a{" "}
          <em>Berufsschule</em>, a vocational school, studying the theory behind
          the trade. It runs two to three and a half years depending on the
          field, and the company pays you a training wage throughout.
        </p>
        <p>
          At the end you sit a examination set by the relevant chamber of
          commerce or crafts, and you hold a qualification that is recognised
          across Germany. A large share of trainees are kept on by the company
          that trained them.
        </p>
        <p>
          There is also <strong>schulische Ausbildung</strong> — school-based
          training, common in healthcare and social care. This is classroom-led,
          and it often pays little or nothing, which changes the financial
          picture substantially. Check which type any offer actually is before
          you accept it.
        </p>

        <SimpleTable
          headers={["", "Ausbildung", "University degree"]}
          rows={[
            ["Cost to you", "None; you are paid", "Low tuition, but living costs unfunded"],
            ["Income during study", "Training wage from month one", "Usually none"],
            ["Duration", "2–3.5 years", "3–5 years"],
            ["German needed", "B1 standard, B2 for healthcare", "B1–C1, or English-taught"],
            ["Academic entry bar", "Class 10 or 12 depending on field", "+2 / bachelor, APS, sometimes Studienkolleg"],
            ["Ends with", "Recognised vocational qualification", "Academic degree"],
          ]}
        />
      </Section>

      <Section title="The German requirement, stated plainly">
        <p>
          This is the part that decides your timeline, so it comes before
          everything else.
        </p>
        <p>
          <strong>B1 is the standard requirement</strong> for a vocational
          training visa, evidenced by a certificate from a recognised provider —
          Goethe-Institut, telc, ÖSD or TestDaF. A certificate from a private
          institute, including ours, is not a substitute. You sit the
          examination at an accredited centre.
        </p>
        <p>
          <strong>B2 is commonly required for healthcare and nursing</strong>, and
          is often preferred for customer-facing and safety-critical roles. If
          nursing is your goal, plan for{" "}
          <Link href="/courses/b2-german-course">B2</Link> from the beginning
          rather than treating it as an upgrade.
        </p>
        <p>
          Employers set their own bar on top of the visa requirement, and many
          set it higher. An employer conducting interviews in German will judge
          whether you can actually follow instructions on a workshop floor or
          speak to a patient — not whether you hold a certificate.
        </p>

        <Callout title="Why B1 is genuinely the floor, not a formality">
          <p>
            At B1 you can explain a problem, understand instructions at normal
            speed, and hold a conversation that is not scripted. At A2 you
            cannot. Vocational training is delivered entirely in German,
            including the theory classes and the final examination.
          </p>
          <p>
            Trainees who arrive with a borderline B1 tend to struggle in the
            first year — not with the work, with the Berufsschule. That is an
            expensive place to discover a language gap.
          </p>
        </Callout>
      </Section>

      <Section title="Eligibility">
        <p>
          Requirements vary by field and by employer. The commonly cited baseline
          is as follows, and each line deserves checking against your specific
          case.
        </p>

        <SimpleTable
          headers={["Requirement", "Typical position"]}
          rows={[
            ["Education", "Class 10 (SEE) minimum for many trades; Class 12 (+2) for several fields"],
            ["German", "B1 certificate from a recognised provider; B2 for healthcare"],
            ["Age", "See the note below — sources disagree"],
            ["Contract", "A signed Ausbildung contract with a German employer, before you apply"],
            ["Finances", "Proof of support; a paid contract can itself satisfy this"],
            ["Police clearance", "From Nepal"],
            ["Medical", "Health certificate; a fitness check in some trades"],
            ["Documents", "Academic certificates, translated and often attested"],
          ]}
        />

        <Callout title="On the age limit specifically">
          <p>
            You will see two different figures quoted online. Some sources give
            an upper limit of around 30; others describe a limit of about 35 tied
            to the relevant residence provision for vocational training.
          </p>
          <p>
            We are not going to pick one and present it as settled, because the
            answer determines whether some readers apply at all. What is
            consistent across sources is that{" "}
            <strong>employers apply their own preferences</strong> regardless of
            the legal position, and that older applicants face more scrutiny.
          </p>
          <p>
            If you are near either figure, confirm it directly with the German
            mission before investing a year in language training.
          </p>
        </Callout>
      </Section>

      <Section title="The sequence, in the order it actually happens">
        <p>
          Most failed attempts we hear about failed on sequencing — people
          applied for jobs before they could be interviewed in German, or waited
          for a contract before starting to learn.
        </p>

        <p>
          <strong>Step one: start German immediately.</strong> Before choosing a
          trade, before contacting an agent. Reaching B1 takes most working
          learners eight to twelve months, and nothing else in this list can
          proceed without it. Everything you do in the meantime is blocked by
          this one input, so it is the thing to start first.
        </p>

        <p>
          <strong>Step two: choose a field honestly.</strong> Not the
          highest-paid one — the one you would tolerate doing for three years and
          could argue for in an interview. Nursing, elderly care, hospitality,
          electrical trades, mechatronics, logistics and IT all recruit
          internationally, but they are genuinely different jobs.
        </p>

        <p>
          <strong>Step three: reach B1 and certify it.</strong> Sit the
          examination at an accredited centre and get the certificate in hand
          before applying. Applications that promise German later are usually
          discarded.
        </p>

        <p>
          <strong>Step four: apply to employers.</strong> You need a German CV —
          a <em>Lebenslauf</em> — and a covering letter, both in German. Apply
          directly to companies as well as through any agency; direct
          applications are free and are taken seriously.
        </p>

        <p>
          <strong>Step five: interview, usually by video, in German.</strong>{" "}
          This is where a certificate obtained by cramming falls apart. Practise
          speaking under pressure well before this point.
        </p>

        <p>
          <strong>Step six: sign the contract, then apply for the visa.</strong>{" "}
          The contract comes first; the visa application follows it. Book the
          appointment early, because slots are the most common cause of delay.
        </p>

        <Callout title="Where the time actually goes">
          <p>
            Language: 8–12 months. Applications and interviews: 2–4 months. Visa
            processing: variable, and frequently longer than published estimates.
          </p>
          <p>
            Plan on <strong>14 to 20 months</strong> from a standing start to
            arriving in Germany. Anyone promising six months is selling
            something.
          </p>
        </Callout>
      </Section>

      <Section title="Money: what you earn and what you must show">
        <p>
          Training wages vary by trade, by federal state and by year, and they
          rise across the training period. Published figures are usually gross;
          German income tax and social contributions come off the top, so net pay
          is meaningfully lower than the number in an advertisement.
        </p>
        <p>
          On the visa side, you must show your living costs are covered. Two routes
          exist, and which applies depends on the type of training:
        </p>
        <ul>
          <li>
            <strong>Paid company-based Ausbildung:</strong> the training salary
            in your contract can itself serve as proof, provided it clears the
            threshold in force at the time.
          </li>
          <li>
            <strong>Unpaid or school-based training:</strong> you will generally
            need a blocked account, a formal declaration of commitment from a
            sponsor in Germany, or a scholarship.
          </li>
        </ul>
        <p>
          Blocked-account minimums are revised regularly and the figure for one
          year should never be assumed for the next. Check the current amount at
          the point you apply.
        </p>

        <Callout title="A warning about agents and fees">
          <p>
            Nobody can guarantee you an Ausbildung placement. An employer decides
            after interviewing you, in German. Any agency guaranteeing a
            placement in advance, or asking for a large fee before you have a
            contract, should be treated with suspicion.
          </p>
          <p>
            Applying directly to German companies costs nothing. Many Nepali
            trainees do exactly that, and the only thing they needed was German
            good enough to be interviewed.
          </p>
        </Callout>
      </Section>

      <Section title="Why applications get rejected">
        <p>Recurring patterns, roughly in order of how often they appear:</p>
        <ul>
          <li>
            <strong>German below the stated level in practice.</strong> A
            certificate scraped through, then an interview that exposes it.
          </li>
          <li>
            <strong>Applying before certification.</strong> &ldquo;I will have B1
            by March&rdquo; is not a qualification.
          </li>
          <li>
            <strong>A CV written in English</strong>, or in a format German
            employers do not recognise.
          </li>
          <li>
            <strong>No coherent reason for the field.</strong> Interviewers ask
            why this trade, and &ldquo;because it was available&rdquo; is a poor
            answer.
          </li>
          <li>
            <strong>Document problems</strong> &mdash; missing attestation,
            inconsistent names across certificates, expired police clearance.
          </li>
          <li>
            <strong>Financial proof that does not match the training type</strong>{" "}
            &mdash; assuming a salary covers it when the training is
            school-based.
          </li>
        </ul>
        <p>
          Four of those six are language or preparation problems, and all four
          are entirely within your control a year in advance.
        </p>
      </Section>

      <Section title="Frequently asked questions">
        <FaqList faqs={config.faqs ?? []} />
      </Section>

      <Section title="What to do this week">
        <p>
          If Ausbildung is the goal, the sequence is not complicated. The
          language is the long pole, so it starts now; everything else can be
          researched while you study.
        </p>
        <p>
          Begin with the{" "}
          <Link href="/courses/a1-german-course">A1 course</Link> if you are
          starting from zero, and take the free{" "}
          <Link href="/quiz/a1-level-test">A1 level test</Link> first if you
          already know some German and are not sure where you stand. If you are
          already at A2, the{" "}
          <Link href="/courses/b1-german-course">B1 course</Link> is the one that
          takes you to the level this entire pathway depends on.
        </p>
        <p>
          For a realistic sense of the calendar, read{" "}
          <Link href="/blogs/how-long-does-it-take-to-learn-german">
            how long it actually takes to learn German
          </Link>{" "}
          and count backwards from the intake you are aiming at.
        </p>
      </Section>

      <BlogCta
        title="B1 is the gate. Start there."
        description="Our B1 course is taught in Nepali and built around the speaking and exam-format practice that Ausbildung interviews demand. Free demo class before you pay anything."
        primaryHref="/courses/b1-german-course"
        primaryLabel="View the B1 course"
      />
    </BlogArticle>
  );
}
