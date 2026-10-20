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
import { articleMetadata } from "../articleMeta";
import type { ArticleConfig } from "../articleMeta";

const config: ArticleConfig = {
  slug: "how-to-choose-german-language-institute-nepal",
  title: "How to Choose a German Language Institute in Nepal",
  seoTitle: "Choosing a German Institute in Nepal",
  description:
    "There is no single best German institute in Nepal. These seven questions separate a good one from an expensive one, plus the claims to walk away from.",
  summary:
    "Everyone claims to be the best. Nobody publishes the numbers that would prove it. These are the questions to ask instead — including the ones to ask us.",
  category: "Choosing a Course",
  readTime: "12 min read",
  author: "Purushottam Shukla",
  about: [
    {
      name: "German language",
      sameAs: "https://en.wikipedia.org/wiki/German_language",
    },
    { name: "Nepal", sameAs: "https://en.wikipedia.org/wiki/Nepal" },
  ],
  faqs: [
    {
      question: "Which is the best German language institute in Nepal?",
      answer:
        "There is no single answer, and any institute claiming the title — including ours — is making a marketing statement rather than a measurable one. The right institute depends on your level, budget, location and schedule. What you can do is compare on class size, speaking time per student, named teachers with stated qualifications, and whether a free demo class is offered before payment.",
    },
    {
      question: "Is Goethe-Zentrum Kathmandu the best option?",
      answer:
        "It is the official Goethe examination centre for Nepal and carries the strongest institutional name, which matters to some learners. It is also generally more expensive than private institutes and requires attending in Kathmandu. Whether that trade suits you depends on your budget and where you live. You do not need to study there to sit their examination — external candidates can register having prepared anywhere.",
    },
    {
      question: "What should a German course in Nepal include?",
      answer:
        "At minimum: live teaching, study materials, and a clear syllabus mapped to a CEFR level. Good courses also include recordings of missed classes, regular speaking practice in small groups, and examination-format preparation. Ask what is included in the quoted fee and what is charged separately, because a low headline fee with everything unbundled is often more expensive overall.",
    },
    {
      question: "Is a language institute the same as an education consultancy?",
      answer:
        "No, and conflating them causes real problems. A language institute teaches German. A consultancy advises on applications, documents and visas. Some organisations do both, but the skills are different, and an institute that is primarily a consultancy may treat teaching as a side service. If your priority is learning the language well, judge the teaching on its own terms.",
    },
    {
      question: "Should I trust institutes that guarantee a visa or a job?",
      answer:
        "No. No language institute can guarantee a visa or a job placement, because neither decision is theirs to make. Visas are decided by the German mission and placements by employers after interviewing you in German. A guarantee of either is a claim nobody is in a position to honour.",
    },
    {
      question: "How important are Google reviews when choosing an institute?",
      answer:
        "Useful as a signal, but read them properly. Look for reviews that name a specific teacher or describe a specific experience rather than generic praise, check whether the institute replies to criticism, and be sceptical of a sudden cluster of five-star reviews posted within a few days of each other.",
    },
    {
      question: "Can I switch institutes partway through a level?",
      answer:
        "You can, but it costs you. Different institutes sequence a syllabus differently, so switching mid-level usually means repeating some material and skipping other parts. If you are unsure about an institute, the time to find out is during the free demo class, not in week five.",
    },
  ],
};

export const metadata = articleMetadata(config);

export default function ChooseInstitutePage() {
  return (
    <BlogArticle config={config}>
      <Lead>
        Search for the best German language institute in Nepal and every result
        will tell you it is the best German language institute in Nepal. Ours
        does too, on the homepage. That claim is worth nothing from anybody,
        because no institute publishes the data that would settle it.
      </Lead>

      <p>
        What you can do is ask better questions. Below are the seven that
        actually separate institutes, the claims that should make you walk away,
        and an honest note about where we fit.
      </p>

      <Callout title="A note on who wrote this">
        <p>
          We are a German language institute. We have an obvious interest in your
          decision, and you should read this accordingly.
        </p>
        <p>
          What we have tried to do is write the guide we would want a family
          member to read — including the sections where the answer is &ldquo;not
          us&rdquo;. Where we are not the right choice, we say so.
        </p>
      </Callout>

      <Section title="Question 1: How many students are in one class?">
        <p>
          This is the most predictive number nobody advertises, and it is the
          first thing to ask.
        </p>
        <p>
          Language is learned by producing it. In a class of forty running ninety
          minutes, the arithmetic is brutal: even with perfect distribution, you
          speak for roughly two minutes. In practice it is less, because the
          confident students speak and the quiet ones do not.
        </p>
        <p>
          Speaking is the module candidates fail most often, and the skill
          employers assess in interviews. It is also the one that degrades
          fastest as class size grows. Reading and grammar survive a large class
          reasonably well. Speaking does not.
        </p>
        <p>
          Ask for the actual number, not the maximum. &ldquo;Small
          batches&rdquo; is not a number.
        </p>
      </Section>

      <Section title="Question 2: Who will teach me, and what is their level?">
        <p>
          Not who founded the institute, not whose photograph is on the
          advertisement — who stands in front of your batch, six days a week.
        </p>
        <p>
          A reasonable answer names the teacher and states their qualification: a
          Goethe or ÖSD certificate at B2 or C1, or a degree in German. A teacher
          at B2 teaching A1 is entirely appropriate. A teacher whose level nobody
          will state is a different matter.
        </p>
        <p>
          It is a fair question and a well-run institute will answer it without
          hesitation. We publish ours on the{" "}
          <Link href="/about">about page</Link>.
        </p>
      </Section>

      <Section title="Question 3: What happens when you miss a class?">
        <p>
          A six-day-a-week course over two months is roughly fifty classes. You
          will miss some — illness, work, a family obligation, a festival.
        </p>
        <p>
          The question is whether a missed class is recorded and available, or
          simply gone. This is not a minor convenience. German is cumulative; a
          missed lesson on the dative case makes the next three lessons harder.
          Learners who fall two weeks behind frequently stop attending
          altogether, and that is how people lose a course fee.
        </p>
      </Section>

      <Section title="Question 4: What is actually included in the fee?">
        <p>
          Comparing headline fees without checking inclusions is the most common
          costly mistake, and institutes with lower advertised prices are
          sometimes the more expensive option once everything is counted.
        </p>

        <SimpleTable
          headers={["Ask about", "Why it matters"]}
          rows={[
            ["Registration or admission fee", "Often charged on top of the course fee"],
            ["Study materials", "Books and photocopies can add substantially"],
            ["Recordings", "Free at some institutes, not offered at others"],
            ["Exam preparation", "Sometimes a separate paid course after the level"],
            ["Speaking or practice sessions", "Occasionally an add-on rather than part of class"],
            ["Repeat policy", "What it costs to redo a level if you are not ready"],
          ]}
        />

        <p>
          Ask for the total cost of reaching B1 from where you are now, including
          everything. That single number is comparable between institutes. A
          per-month figure is not.
        </p>
      </Section>

      <Section title="Question 5: Is there a free demo class?">
        <p>
          This is the highest-signal question on the list, because it is the only
          one where you get to verify the answer yourself rather than trust a
          claim.
        </p>
        <p>
          An institute confident in its teaching will let you sit a class before
          you pay. One that requires payment before you see any teaching is
          asking you to take a significant amount of money on trust.
        </p>
        <p>
          When you attend a demo, watch for specific things: does the teacher
          explain in a language you actually follow, how many students speak, are
          questions answered or deferred, and does the session teach something or
          only sell something.
        </p>
      </Section>

      <Section title="Question 6: What do they say about certificates?">
        <p>
          Ask directly: &ldquo;Is the certificate you give me accepted for a
          visa?&rdquo;
        </p>
        <p>
          The correct answer, from every language institute in Nepal, is{" "}
          <strong>no</strong>. Recognised certificates are issued only by
          authorised examination bodies — Goethe, ÖSD, telc — and sat at their
          centres. An institute certificate records that you completed a course.
        </p>
        <p>
          This is the fastest integrity test available to you. An institute that
          implies otherwise is either confused about its own product or
          comfortable misleading you, and neither is a good foundation for eight
          months of study. We cover the distinction fully in{" "}
          <Link href="/blogs/german-exam-in-nepal">
            our guide to German exams in Nepal
          </Link>
          .
        </p>
      </Section>

      <Section title="Question 7: Do the promises match what is possible?">
        <p>
          Some claims are not ambitious. They are simply not deliverable by
          anyone, and hearing them should end the conversation.
        </p>

        <SimpleTable
          headers={["Claim", "Why it does not hold"]}
          rows={[
            [
              "&ldquo;Guaranteed visa&rdquo;",
              "Visas are decided by the German mission. No institute has any influence over that decision.",
            ],
            [
              "&ldquo;Guaranteed Ausbildung placement&rdquo;",
              "Employers decide after interviewing you in German. A guarantee before that interview is not the institute's to give.",
            ],
            [
              "&ldquo;B1 in two months from zero&rdquo;",
              "B1 from a standing start takes most working learners eight to twelve months.",
            ],
            [
              "&ldquo;Our certificate is valid for the embassy&rdquo;",
              "Only certificates from authorised examination bodies are accepted.",
            ],
            [
              "&ldquo;100% pass rate&rdquo;",
              "Unverifiable, and usually means only selected students are entered for the examination.",
            ],
          ]}
        />
      </Section>

      <Section title="Judge a class by speaking, not only by levels passed">
        <p>
          Many students complete A1 and A2 but still cannot hold a
          conversation. The usual cause is a class built around memorisation
          and test performance rather than communication.
        </p>
        <p>
          Real progress comes from training listening, speaking and practical
          usage every week. Those are the skills that decide how a visa
          interview goes, how you cope in a classroom in Germany, and whether
          you are ready for work. Ask any institute how much of each class you
          will spend speaking, not just how many students passed.
        </p>
      </Section>

      <Section title="The trade-offs between the types of institute">
        <p>
          Nepal&rsquo;s German teaching broadly splits into three kinds of
          provider. None is best in general; they are different trades.
        </p>

        <SimpleTable
          headers={["Type", "Strengths", "Trade-offs"]}
          rows={[
            [
              "Official cultural institute",
              "Strongest institutional name; runs the examinations; well-resourced",
              "Usually the most expensive; requires attending in Kathmandu; places are limited",
            ],
            [
              "Established physical institute",
              "Classroom routine, face-to-face contact, local reputation",
              "Fee carries rent; fixed timings; commute; class sizes vary widely",
            ],
            [
              "Online institute",
              "Lower fees; no commute; recordings; reachable from outside the valley",
              "Requires self-discipline; depends on your internet; no physical classroom",
            ],
          ]}
        />

        <Callout title="Where we honestly are not the right choice">
          <p>
            If you know from experience that you do not study unless someone is
            physically expecting you, a classroom will serve you better than we
            will. That is the single strongest argument for a physical institute
            and we are not going to argue against it.
          </p>
          <p>
            If your internet is genuinely unreliable rather than occasionally
            slow, online classes will frustrate you.
          </p>
          <p>
            And if you want to study at the examination centre itself for the
            institutional name on your course record, that is a legitimate
            preference we cannot match.
          </p>
        </Callout>
      </Section>

      <Section title="How to read reviews properly">
        <p>
          Reviews are useful, and they are also the easiest thing to manufacture.
          A few habits separate signal from noise.
        </p>
        <ul>
          <li>
            <strong>Prefer specific over glowing.</strong> A review naming a
            teacher and describing what the classes were like is worth twenty
            saying &ldquo;best institute&rdquo;.
          </li>
          <li>
            <strong>Read the replies.</strong> How an institute answers criticism
            tells you more than the criticism does.
          </li>
          <li>
            <strong>Check the dates.</strong> Thirty five-star reviews in one
            week is a campaign, not a reputation.
          </li>
          <li>
            <strong>Look for the negatives.</strong> An institute with no
            criticism at all has either very few students or very managed
            reviews.
          </li>
        </ul>
        <p>
          Searching for opinion on Reddit and student forums is sensible and a
          lot of people do it. Just remember that those threads are also small
          samples, often years old, and sometimes seeded. Treat them as one input
          rather than a verdict.
        </p>
      </Section>

      <Section title="A checklist to take with you">
        <p>Ask every institute you are considering, including us:</p>
        <ul>
          <li>How many students will be in my class?</li>
          <li>Who will teach it, and what is their German qualification?</li>
          <li>Are classes recorded if I miss one?</li>
          <li>
            What is the total cost from my level to B1, including everything?
          </li>
          <li>Can I sit a free demo class before paying?</li>
          <li>Is your certificate accepted for a visa?</li>
          <li>What happens if I fail or need to repeat a level?</li>
        </ul>
        <p>
          Seven questions, one conversation. If an institute will not answer them
          plainly, you have learned what you needed to know.
        </p>
      </Section>

      <Section title="Frequently asked questions">
        <FaqList faqs={config.faqs ?? []} />
      </Section>

      <Section title="Related reading">
        <p>
          For fees and neighbourhood options specifically in the valley, see{" "}
          <Link href="/blogs/german-language-classes-in-kathmandu">
            German language classes in Kathmandu
          </Link>
          . For a realistic sense of the time commitment before you commit money,
          see{" "}
          <Link href="/blogs/how-long-does-it-take-to-learn-german">
            how long German actually takes
          </Link>
          .
        </p>
      </Section>

      <BlogCta
        title="Ask us the seven questions"
        description="Sit a free demo class, ask everything on the checklist, and enrol only if the answers satisfy you. We would rather you chose well than chose quickly."
        primaryHref="/courses"
        primaryLabel="See courses and fees"
      />
    </BlogArticle>
  );
}
