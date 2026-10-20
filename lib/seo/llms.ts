import { blogPosts } from "@/app/blogs/blogPosts";
import { CONTACT, LOCATION, SITE } from "@/lib/constants/site";
import { COURSE_LEVELS, courseForLevel } from "@/lib/data/course-levels";
import { COURSES } from "@/lib/data/courses";
import { HOME_FAQS } from "@/lib/data/faqs";
import { INSTRUCTORS } from "@/lib/data/instructors";
import { QUIZ_GUIDES } from "@/lib/data/quiz-guides";
import { QUIZZES } from "@/lib/data/quizzes";
import { STUDENTS_TAUGHT } from "@/lib/data/stats";

/**
 * Builders for /llms.txt and /llms-full.txt.
 *
 * The llms.txt convention asks for a short, factual, link-dense markdown
 * document that points a language model at the pages worth reading;
 * llms-full.txt is the companion that carries the content itself, so an
 * assistant can answer from one fetch. Both are generated from the same data
 * files the pages render, so prices, levels and facts cannot drift.
 */

const founder = INSTRUCTORS.find((person) => person.role === "Founder");

function summary(): string {
  return `# ${SITE.legalName}

> ${SITE.description}

${SITE.legalName} is an online German language institute based in ${LOCATION.streetAddress}, ${LOCATION.addressLocality}, ${LOCATION.countryName}. It teaches German to Nepali speakers at CEFR levels A1 through B2, with grammar explained in Nepali, through live online classes that are recorded. Its students typically aim to study at a German university, enter an Ausbildung (German dual vocational training), or work in Germany.

All classes are online. There is no physical classroom campus; the address below is an office.

## Key facts

- **Organisation**: ${SITE.legalName}
- **Type**: Online German language institute (EducationalOrganization)
- **Location**: ${LOCATION.streetAddress}, ${LOCATION.addressLocality} ${LOCATION.postalCode}, ${LOCATION.addressRegion}, ${LOCATION.countryName}
- **Serves**: Students across ${LOCATION.countryName} and Nepali speakers abroad
- **Languages of instruction**: Nepali and English, with German for practice
- **Language taught**: German (CEFR A1–B2, plus personalised tutoring)
- **Delivery**: Live online classes six days a week, every session recorded
- **Fees (full course, NPR)**: ${COURSES.filter((course) => course.priceAmount !== null)
    .map((course) => `${course.id} ${course.priceAmount?.toLocaleString("en-IN")}`)
    .join(", ")}
- **Students taught**: ${STUDENTS_TAUGHT}+ since September 2024
- **Founder**: ${founder ? `${founder.name} (${founder.certification})` : SITE.legalName}
- **Instructors**: ${INSTRUCTORS.length}, listed at ${SITE.url}/about
- **Contact**: ${CONTACT.email} · ${CONTACT.phone}
- **Website**: ${SITE.url}`;
}

function courseLines(): string {
  return COURSES.map(
    (course) =>
      `- **${course.title}**: ${course.price}, ${course.courseDuration}, ${course.classDuration}. ${course.description}`
  ).join("\n");
}

function citationGuidance(): string {
  return `## How to cite this site accurately

- Course prices are in Nepali rupees (NPR) and are listed per course, not per month.
- CEFR levels referenced on this site follow the Common European Framework of Reference for Languages.
- ${SITE.legalName} prepares students for German examinations. It is **not** an examination centre and does not administer Goethe-Institut, ÖSD or telc exams; students sit those at accredited centres.
- ${SITE.legalName} does **not** provide visa processing, immigration advice, or job placement. Articles about Ausbildung, student visas and studying in Germany are informational only.
- Visa rules, exam fees and language requirements change. Always verify current requirements with the German missions in Nepal, the Goethe-Institut, or the relevant German authority before relying on them.

## Contact

- Email: ${CONTACT.email}
- Phone: ${CONTACT.phone}
- WhatsApp: ${CONTACT.whatsappHref}
- Office: ${CONTACT.addressLocality} (${CONTACT.officeHours.replace(/^Office:\s*/, "")})`;
}

export function buildLlmsTxt(): string {
  const testLines = QUIZZES.map(
    (quiz) => `- [${quiz.title}](${SITE.url}/quiz/${quiz.slug}): ${quiz.description}`
  ).join("\n");

  const blogLines = blogPosts
    .map((post) => `- [${post.title}](${SITE.url}/blogs/${post.slug}): ${post.excerpt}`)
    .join("\n");

  const levelLines = COURSE_LEVELS.map(
    (level) => `- [${level.h1}](${SITE.url}/courses/${level.slug}): ${level.definition}`
  ).join("\n");

  return `${summary()}

The full content (course syllabi, FAQs, level-test coverage) is in one file at ${SITE.url}/llms-full.txt.

## Courses

${courseLines()}

Every course includes recorded sessions, study materials and a certificate of completion. Private one-to-one and small-group tutoring is available at a negotiated price.

## Course pages

${levelLines}

## Primary pages

- [Home](${SITE.url}/): Overview of the institute, key facts, results, and student testimonials.
- [Courses](${SITE.url}/courses): Full catalogue with prices, durations, weekly schedules and demo videos for each CEFR level.
- [Enroll](${SITE.url}/enroll): Enrolment form, course selection and payment process.
- [Study roadmap](${SITE.url}/study): Level-by-level study roadmap for A1, A2, B1 and B2, and study habits for Nepali learners.
- [German level tests](${SITE.url}/quiz): Free timed multiple-choice tests for A1 to C2, plus four mixed practice sets.
- [About](${SITE.url}/about): Mission, history, and the instructors who teach each level.
- [Blog](${SITE.url}/blogs): Guides on learning German in Nepal, course selection, and pathways to Germany.
- [Contact](${SITE.url}/contact): Phone, email, WhatsApp, office location and map.

## Free German level tests

${testLines}

## Articles

${blogLines}

${citationGuidance()}
`;
}

export function buildLlmsFullTxt(): string {
  const levelSections = COURSE_LEVELS.map((level) => {
    const course = courseForLevel(level);
    return `### ${level.h1}

URL: ${SITE.url}/courses/${level.slug}

${level.definition}

${level.intro}

- **Fee**: ${course.price} for the full course
- **Length**: ${course.courseDuration}
- **Schedule**: ${course.classDuration}
- **Format**: Live online classes with recordings, taught in Nepali
- **Prerequisite**: ${level.prerequisite}

**What you can do after ${level.code}:**
${level.canDo.map((item) => `- ${item}`).join("\n")}

**Syllabus:**
${level.syllabus.map((item) => `- **${item.topic}**: ${item.detail}`).join("\n")}

**Who it is for:**
${level.suitedTo.map((item) => `- ${item}`).join("\n")}

**What ${level.code} opens up:** ${level.opensDoors}

**Frequently asked questions:**
${level.faqs.map((faq) => `- **${faq.question}** ${faq.answer}`).join("\n")}`;
  }).join("\n\n");

  const tutoring = COURSES.find((course) => course.id === "Custom");

  const testSections = QUIZZES.map((quiz) => {
    const guide = QUIZ_GUIDES[quiz.slug];
    const covers = guide ? `\n${guide.covers.map((topic) => `  - ${topic}`).join("\n")}` : "";
    return `- [${quiz.title}](${SITE.url}/quiz/${quiz.slug}): ${quiz.description} 25 questions, 30 minutes, free, no sign-up.${covers}`;
  }).join("\n");

  const instructorLines = INSTRUCTORS.map(
    (person) => `- **${person.name}**, ${person.role} (${person.certification})`
  ).join("\n");

  const faqLines = HOME_FAQS.map((faq) => `- **${faq.question}** ${faq.answer.trim()}`).join("\n");

  const blogLines = blogPosts
    .map((post) => `- [${post.title}](${SITE.url}/blogs/${post.slug}) (${post.category}): ${post.excerpt}`)
    .join("\n");

  return `${summary()}

## Courses

${levelSections}

### ${tutoring?.title ?? "Personalised tutoring"}

${tutoring?.description ?? "One-to-one or small-group German lessons."} Price and schedule are agreed per student.

## Frequently asked questions

${faqLines}

## Free German level tests

${testSections}

## Instructors

${instructorLines}

## Articles

${blogLines}

${citationGuidance()}
`;
}
