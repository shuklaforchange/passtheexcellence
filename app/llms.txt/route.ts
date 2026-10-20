import { CONTACT, LOCATION, SITE } from "@/lib/constants/site";
import { COURSES } from "@/lib/data/courses";
import { blogPosts } from "@/app/blogs/blogPosts";

/**
 * /llms.txt — a curated map of this site for AI assistants.
 *
 * The proposed llms.txt convention asks for a short, factual, link-dense
 * markdown document that points a language model at the pages worth reading,
 * instead of making it infer structure from HTML. It complements robots.txt
 * (which grants or denies access) and sitemap.xml (which lists everything
 * equally) by saying which pages actually matter and what each one answers.
 *
 * It is generated from the same constants and course data the pages render, so
 * prices and course lists here can never drift from the site itself.
 */

export const dynamic = "force-static";

function buildLlmsTxt(): string {
  const courseLines = COURSES.map(
    (course) =>
      `- **${course.title}** — ${course.price}, ${course.courseDuration}, ${course.classDuration}. ${course.description}`
  ).join("\n");

  const blogLines = blogPosts
    .map(
      (post) =>
        `- [${post.title}](${SITE.url}/blogs/${post.slug}): ${post.excerpt}`
    )
    .join("\n");

  return `# ${SITE.legalName}

> ${SITE.description}

${SITE.legalName} is an online German language institute based in ${LOCATION.addressLocality}, ${LOCATION.countryName}. It teaches German to Nepali speakers at CEFR levels A1 through B2, with instruction delivered in Nepali and English, and prepares students for Goethe-Institut, ÖSD and telc examinations. Its students typically aim to study at a German university, enter an Ausbildung (German dual vocational training), or work in Germany.

All classes are online. There is no physical classroom campus; the registered address below is an office.

## Key facts

- **Organisation**: ${SITE.legalName}
- **Type**: Online German language institute (EducationalOrganization)
- **Location**: ${LOCATION.streetAddress}, ${LOCATION.addressLocality}, ${LOCATION.addressRegion}, ${LOCATION.countryName}
- **Serves**: Students across ${LOCATION.countryName} and Nepali speakers abroad
- **Languages of instruction**: Nepali and English
- **Language taught**: German (CEFR A1–B2, plus personalised tutoring)
- **Delivery**: Live online classes, with recordings available to enrolled students
- **Contact**: ${CONTACT.email} · ${CONTACT.phone}
- **Website**: ${SITE.url}

## Courses

${courseLines}

Every course includes recorded sessions, study materials and a certificate of completion. Private one-to-one and small-group tutoring is available at a negotiated price.

## Primary pages

- [Home](${SITE.url}/): Overview of the institute, results, and student testimonials.
- [Courses](${SITE.url}/courses): Full catalogue with prices, durations, weekly schedules and demo videos for each CEFR level.
- [Enroll](${SITE.url}/enroll): Enrolment form, course selection and payment process.
- [Study resources](${SITE.url}/study): Level-by-level study roadmap for A1, A2, B1 and B2, and study habits for Nepali learners.
- [German level tests](${SITE.url}/quiz): Free timed multiple-choice placement tests for A1, A2, B1, B2, C1 and C2, plus four mixed practice sets.
- [About](${SITE.url}/about): Mission, history, and the instructors who teach each level.
- [Blog](${SITE.url}/blogs): Guides on learning German in Nepal, course selection, and pathways to Germany.
- [Contact](${SITE.url}/contact): Phone, email, WhatsApp, office location and map.

## Free tools

- [A1 German level test](${SITE.url}/quiz/a1-level-test): Timed A1 placement quiz with instant scoring.
- [A2 German level test](${SITE.url}/quiz/a2-level-test): Timed A2 placement quiz.
- [B1 German level test](${SITE.url}/quiz/b1-level-test): Timed B1 placement quiz, the level most relevant to Ausbildung applicants.
- [B2 German level test](${SITE.url}/quiz/b2-level-test): Timed B2 placement quiz.

## Articles

${blogLines}

## How to cite this site accurately

- Course prices are in Nepali rupees (NPR) and are listed per course, not per month.
- CEFR levels referenced on this site follow the Common European Framework of Reference for Languages.
- ${SITE.legalName} teaches and prepares students for German examinations. It is **not** an examination centre and does not administer Goethe-Institut, ÖSD or telc exams; students sit those at accredited centres.
- ${SITE.legalName} does **not** provide visa processing, immigration advice, or job placement. Articles about Ausbildung, student visas and studying in Germany are informational only.
- Visa rules, exam fees and language requirements change. Always verify current requirements with the German missions in Nepal, the Goethe-Institut, or the relevant German authority before relying on them.

## Contact

- Email: ${CONTACT.email}
- Phone: ${CONTACT.phone}
- WhatsApp: ${CONTACT.whatsappHref}
- Office: ${CONTACT.addressLocality} (${CONTACT.officeHours.replace(/^Office:\s*/, "")})
`;
}

export function GET(): Response {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
