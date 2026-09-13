# Technical and on-page SEO audit

Audited against the live codebase. Every row marked **Fixed** was implemented
and verified against a production build; the verification method is stated.
Rows marked **Open** need a decision or information I do not have.

---

## Critical

| # | Issue | Why it matters | Status | Implementation |
|---|---|---|---|---|
| 1 | Title template doubled the brand on every child page — `Blogs \| Pass The Excellence \| Pass The Excellence` | Wastes the highest-weighted on-page element and pushes the real keyword past Google's truncation point. Self-inflicted in the previous session when the `title.template` was added | **Fixed** | Every child title made brand-free; the root template appends the brand exactly once. Verified by reading `<title>` from the rendered HTML of 14 routes |
| 2 | Blog posts appended `\| Pass The Excellence Blog` *on top of* the template — triple branding, up to 125 chars | Same as above, worse. The keyword survived but everything after it was cut | **Fixed** | Suffix removed from all 5 posts; the two longest got a separate short `seoTitle` while keeping the descriptive `<h1>` |
| 3 | Two `<h1>` elements on all 10 quiz pages | The `Quiz` widget rendered its own `<h1>` inside pages that already had one. Splits the topical signal and breaks the heading outline for screen readers | **Fixed** | Widget heading demoted to `<h2>` in `components/shared/Quiz.tsx`. Verified: all routes now report exactly one `<h1>` |
| 4 | `/instructors` is a duplicate of `/enroll` with mismatched metadata — title says "Meet Our Teachers", `<h1>` says "Enroll in Excellence" | Duplicate content competing with `/enroll`, plus a title/content mismatch that Google treats as a site-wide quality signal | **Fixed (defensively)** | `noindex, follow` applied and removed from the sitemap, protecting `/enroll` until the page gets real content. **This is a holding action — see Open items** |
| 5 | No `LocalBusiness` schema, no NAP, no geo coordinates | A Nepal-targeted business was invisible to local and map ranking signals | **Fixed** | Organisation entity now typed `["EducationalOrganization","LocalBusiness"]` with full `PostalAddress`, `GeoCoordinates`, `openingHoursSpecification`, `areaServed` and `priceRange` |
| 6 | Only one URL (`/courses`) targeting A1, A2 and B1 | A searcher for "A1 German course Nepal" landed on a page about four courses. One blurred ranking instead of three focused ones | **Fixed** | Three new pages at `/courses/{a1,a2,b1}-german-course`, each with its own syllabus, fee table, CEFR outcomes, FAQ and `Course` schema |

## High

| # | Issue | Why it matters | Status | Implementation |
|---|---|---|---|---|
| 7 | No `llms.txt` | AI assistants had to infer site structure from HTML; no way to signal which pages are authoritative | **Fixed** | `/llms.txt` generated from live course and blog data, so it cannot drift. Includes an explicit "how to cite this site accurately" section correcting the two things an LLM would most likely get wrong |
| 8 | `robots.txt` never addressed AI crawlers | Silence is permissive, but nothing distinguished retrieval bots (which drive citations) from training bots | **Fixed** | Both groups named explicitly and allowed, with a comment explaining the trade and how to revoke training access without losing AI search visibility |
| 9 | All four `Course` entities shared `@id` `#course` | Four courses collapsed into one entity for any consumer | **Fixed** | `@id` now `#course-a1`, `#course-a2`, etc. Verified in rendered JSON-LD |
| 10 | No `Person` schema for instructors | Teaching credentials are the primary EEAT asset of a language school and were invisible to machines | **Fixed** | Instructor data extracted to `lib/data/instructors.ts`; six `Person` entities emitted from `/about`, each `worksFor` the organisation with `hasCredential` |
| 11 | `/courses` `<h1>` read "Choose Your Learning Path" | The strongest on-page element after the title contained none of the target terms | **Fixed** | Now "German Language Courses in Nepal", gradient styling unchanged |
| 12 | `/tools` had metadata declared in *two* places | `page.tsx` exported metadata inline, silently overriding `metadata.ts`. The `noindex` would have had no effect | **Fixed** | Inline exports removed from both tools pages; `metadata.ts` is now the single source, consistent with every other route |
| 13 | Unknown course slugs returned HTTP 200 | Soft 404s waste crawl budget and can be indexed as thin content | **Fixed** | `dynamicParams = false` on `/courses/[level]`. Verified: `/courses/nonexistent` returns 404 |
| 14 | Home and about meta descriptions were 240 and 181 chars | Truncated in results, cutting off the call to action | **Fixed** | Trimmed to 159 and 146. Full-length copy retained in JSON-LD, where there is no display limit |
| 15 | No breadcrumbs anywhere, visible or structured | No hierarchy signal; loses breadcrumb display in results | **Fixed** | `components/shared/Breadcrumbs.tsx` emits the visible trail and matching `BreadcrumbList` from one component, so they cannot drift |
| 16 | Internal `<a href="/courses">` on `/about` | Forces a full document reload and skips prefetching | **Fixed** | Converted to `next/link` |

## Medium

| # | Issue | Why it matters | Status | Implementation |
|---|---|---|---|---|
| 17 | New level pages would have been orphans | Pages reachable only from the sitemap get almost no crawl priority. Internal links are how relevance flows | **Fixed** | Linked from `/courses` (a prominent level nav), from each other, and from a new sitewide footer resource nav |
| 18 | Sitemap listed `/tools` while robots blocked it | Search Console reports this contradiction as an error | **Fixed** | Switched to `allow` + `noindex` (the only combination that reliably de-indexes — a blocked URL is never crawled, so its `noindex` is never seen) and removed from the sitemap |
| 19 | No `SearchAction` on the `WebSite` entity | Forgoes the sitelinks search box and gives crawlers no declared search entry point | **Fixed** | `potentialAction` added |
| 20 | Entity relationships were implicit | Nothing machine-readable connected the business to German, CEFR, Goethe or Ausbildung | **Fixed** | `lib/constants/site.ts` now defines an `ENTITIES` map with Wikipedia `sameAs` identifiers, surfaced via `knowsAbout` and `about` |
| 21 | 5 of 6 instructors have no bio | Named, qualified humans are the cheapest strong EEAT signal available | **Open** | `bio` made optional and omitted from schema when absent, so it degrades cleanly — but **these need writing**. See Open items |

## Already healthy before this work

Worth recording so it is not re-litigated: canonical tags were present on every
route; the sitemap and `robots.ts` existed and were typed; blog posts already
carried `BlogPosting` and `FAQPage` schema; image optimisation, Core Web Vitals
work, security headers and accessibility were addressed in the previous session
(homepage images 12.26 MB → 962 KB, one `<h1>`-per-page now enforced, focus
rings, reduced-motion, skip link).

---

## Open items — these need you, not me

**1. `/instructors` needs a decision.** It is currently `noindex` so it cannot
damage `/enroll`. Three options: (a) write real instructor content and re-index
it, (b) 301 it to `/about`, which already has the team section, or (c) delete
it. I have not chosen because it is a content decision. Option (a) is the best
SEO outcome — an instructors page targeting "German teacher Nepal" is a genuine
EEAT and long-tail asset.

**2. Instructor bios (item 21).** Five instructors render as a name and a
certification badge. For each, 2–3 sentences covering: years teaching German,
which levels they teach, their own qualification and how they got it, and
anything specific (studied in Germany, passed C1, taught N students). This is
the highest-value-per-hour content on the entire site and only you can write it.

**3. Google Business Profile.** The `LocalBusiness` schema is live, but schema
alone does not create a local listing. Claim or verify the profile, and make the
name, address and phone match `lib/constants/site.ts` **character for
character** — inconsistent NAP is the most common cause of weak local ranking.
Category: "Language school". Add the service area (online, nationwide).

**4. A factual contradiction in existing copy.** The A1 and A2 course
descriptions say the course "combines online and in-person learning", but the
homepage FAQ says *"currently PASS The Excellence only provides online
classes"*. One of these is wrong. This is a trust problem before it is an SEO
problem, and I did not change it because I do not know which is true.

**5. Aggregate rating.** The site claims 5 stars on Google. `AggregateRating`
schema would make that eligible for star display in results — but it must
reflect a real, verifiable, on-site or clearly-sourced rating, and Google
penalises self-serving markup. Tell me the real review count and average and I
will add it correctly.

**6. Search Console + Bing Webmaster Tools.** Neither appears to be verified.
Submit `https://www.passtheexcellence.com/sitemap.xml` to both. Without this you
are optimising blind — no impression data, no query data, no index coverage.
