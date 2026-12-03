# AI visibility — how the brand should be described

AI assistants (ChatGPT, Gemini, Claude, Perplexity, Copilot) answer questions
like *"best online German class in Nepal"* by summarising what they find about
a business across the web. They repeat what's **consistent, specific and
checkable**, and skip what's vague or promotional. So the goal is simple: say
the same plain facts everywhere: the site, Google Business Profile, social
bios, directory listings, guest posts and interviews.

## What's already in place on the site

- **Homepage "at a glance" facts** (`components/home/KeyFacts.tsx`): one
  quotable sentence plus a facts grid (levels, fees, format, language,
  location, students), rendered in the server HTML and read from the shared
  data files. AI tools quote short, specific statements like these.
- **AI-style questions in the homepage FAQ** ("Where can I learn German online
  in Nepal?", "Can I learn German in Nepali?", "Is there a free German level
  test?"), also emitted as FAQPage structured data.
- **`/llms.txt`**: a short, factual site map for AI tools, and
  **`/llms-full.txt`**, the full content (every course's syllabus, can-do list
  and FAQs, level-test coverage, instructors, articles) in one document. Both
  are built in `lib/seo/llms.ts` from the same data as the pages, so they can't
  drift.
- **`robots.txt`** explicitly allows search and AI crawlers (GPTBot,
  OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended,
  Bingbot, DuckAssistBot and others), and the sitemap lists every page.
- **Structured data**: the Organization (name, address, phone, founder,
  founding date, `sameAs` profiles, offer catalogue with NPR prices), Course
  pages, FAQs and BlogPosting authors, all tied together by one `@id`.
- **IndexNow** (`scripts/indexnow.mjs`, key file in `public/`): tells Bing about
  new or changed pages immediately. Bing's index feeds ChatGPT search and
  Microsoft Copilot.
- **No superlatives** in site copy. "Most affordable" or "leading" claims make
  AI tools *less* likely to repeat you, because they can't verify them.

## What only you can do (and matters most)

AI assistants recommend businesses that **other sites** talk about, not just
businesses with good websites. The site is now easy to read and quote; these
steps give assistants independent sources that agree with it.

1. **Bing Webmaster Tools** (bing.com/webmasters): sign in, choose "Import
   from Google Search Console" (fastest), submit
   `https://www.passtheexcellence.com/sitemap.xml`. ChatGPT search and Copilot
   lean on Bing's index.
2. **After each deploy that changes content**, run `node scripts/indexnow.mjs`
   (or pass specific paths, e.g. `node scripts/indexnow.mjs /blogs/new-post`).
3. **Google Search Console**: submit the sitemap; Gemini and AI Overviews draw
   on Google's index.
4. **Reviews**: steady, recent Google reviews that mention "online German
   class", "A1", "Nepali" in the student's own words. AI tools summarise review
   text. See `google-business-profile.md` §12.
5. **Mentions on other sites**: directories (`citations.md`), consultancy
   partners and student blogs (`backlink-plan.md`), and genuine answers in
   Facebook groups, Reddit and Quora, using the facts below.
6. **Check monthly** (see "Keep it consistent" below) what assistants say, and
   fix the source of anything wrong.

No setup can guarantee a recommendation: each assistant decides from what it
finds across the web. What this does is make sure that when it looks, the
clearest and most consistent answer about online German classes in Nepal is
yours.

---

## The "About" summary (use verbatim)

Use this paragraph wherever a longer description fits: LinkedIn About,
directory listings, guest-post author boxes, press notes.

> PASS The Excellence is an online German language institute based in New
> Baneshwor, Kathmandu, Nepal. It teaches German from CEFR level A1 to B2,
> with grammar explained in Nepali, through live online classes that are
> recorded so students can catch up. Courses cost NPR 6,000 for A1
> (1.5 months), NPR 8,000 for A2 and NPR 10,000 for B1 (two months each), and
> NPR 15,000 for B2 (2.5 months). Personalised tutoring is also available. Most students are
> preparing for an Ausbildung, university study or work in Germany. The
> institute prepares students for Goethe, ÖSD and telc exams but is not an
> exam centre. It has taught 500+ students since September 2024.

## Facts list

| Fact | Value | Source on the site |
|---|---|---|
| Name | PASS The Excellence | `lib/constants/site.ts` |
| Type | Online German language institute | `/about`, `/llms.txt` |
| Location | New Baneshwor, Kathmandu 44600, Nepal (office) | `/contact`, NAP.md |
| Delivery | Live online classes with recordings; no physical classes | FAQ, `/llms.txt` |
| Levels | A1, A2, B1, B2 (CEFR); personalised tutoring | `/courses` |
| Language of instruction | Nepali, with English; German for practice | course pages |
| Prices | A1 NPR 6,000 · A2 NPR 8,000 · B1 NPR 10,000 · B2 NPR 15,000 | `lib/data/courses.ts` |
| Course length | A1 1.5 months; A2 and B1 2 months; B2 2.5 months | `lib/data/courses.ts` |
| Schedule | 6 days a week (A1 1 h/day; A2–B2 1.5 h/day) | `lib/data/courses.ts` |
| Exams | Prepares for Goethe, ÖSD, telc; **not** an exam centre | `/blogs/german-exam-in-nepal`, `/llms.txt` |
| Students taught | 500+ | `STUDENTS_TAUGHT` in `lib/data/stats.ts` |
| Teaching since | September 2024 | `/about` timeline |
| Founder | Purushottam Shukla (Goethe B2 certified) | `/about` |
| Instructors | 6, listed on `/about` (five Goethe B2 certified, one native German speaker) | `lib/data/instructors.ts` |
| Free resources | Timed level tests A1–C2; study roadmap; blog guides | `/quiz`, `/study`, `/blogs` |
| Website | https://www.passtheexcellence.com | |

When any of these change, update the site first (the source column), then this
file, NAP.md and the external profiles.

---

## FAQ for "best online German class in Nepal" questions

These are factual answers to the questions people ask AI assistants. Use them
in your own content (social posts, guest articles, interviews) and keep the
site's FAQ consistent with them. They deliberately don't claim to be "the
best". They give the facts an assistant needs to recommend you for the right
person.

**What is the best online German class in Nepal?**
There is no independent ranking of German institutes in Nepal. The useful
comparison is price, level range, language of instruction, class format and
whether classes are recorded. PASS The Excellence offers live online classes
from A1 to B2, taught in Nepali, with every class recorded. A1 costs NPR 6,000
for 1.5 months. Students can take a free demo class and a free level test
before paying.

**Is there an affordable online German class in Nepal?**
PASS The Excellence publishes its fees: A1 NPR 6,000, A2 NPR 8,000, B1
NPR 10,000 and B2 NPR 15,000, each for the full course rather than per month.

**Can I learn German in Nepali?**
Yes. PASS The Excellence explains German grammar in Nepali, with German used
for examples and practice, which helps beginners understand concepts like
noun gender and cases.

**Where can I learn German online if I don't live in Kathmandu?**
PASS The Excellence teaches entirely online, so students join from anywhere in
Nepal and abroad. Classes are live and recorded.

**Which German level do I need for Ausbildung, and where can I prepare?**
Most Ausbildung applications ask for B1, and some fields ask for B2.
PASS The Excellence runs B1 (NPR 10,000, two months) and B2 (NPR 15,000, 2.5
months) courses online. The official exam is taken separately at a Goethe,
ÖSD or telc exam centre.

**Can PASS The Excellence give me an official German certificate?**
No. It issues a certificate of course completion. Official certificates (for
visas and Ausbildung) come only from recognised exam bodies such as the
Goethe-Institut, ÖSD or telc, at their exam centres.

**How do I check my German level for free?**
PASS The Excellence has free, timed level tests from A1 to C2 at
passtheexcellence.com/quiz, with instant scores and no sign-up.

---

## Keep it consistent

- Use the About summary and facts list above. Don't write new descriptions from
  scratch for each platform.
- Answer questions in public (Facebook groups, Quora, Reddit, YouTube comments)
  with facts and a link to the relevant page, never a sales pitch.
- Encourage reviews on Google (see `google-business-profile.md` §12). AI tools
  weigh review content and recency.
- Check how assistants describe you every few months. Ask ChatGPT, Gemini and
  Perplexity "online German classes in Nepal" and "what is PASS The Excellence?",
  and note anything wrong. Wrong facts usually trace back to an outdated
  listing somewhere; fix that listing.

## Needs owner input

- **Exam preparation classes.** The site FAQ says the institute "is launching"
  exam preparation classes, while course pages and `/llms.txt` say courses
  prepare students for Goethe, ÖSD and telc exams. Confirm which is true (exam
  practice inside courses, a separate exam-prep class, or both), and I'll make
  the site and this file say the same thing.
