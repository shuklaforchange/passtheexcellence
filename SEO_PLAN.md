# SEO Improvement Plan for passtheexcellence.com

> Paste this into Claude Code from the root of the website's repository, or save it in the repo as `SEO_PLAN.md` and tell Claude Code: "Read SEO_PLAN.md and work through it phase by phase."

---

## Context

You are working on the codebase for **Pass The Excellence** (https://www.passtheexcellence.com), an online German language institute in Nepal. It teaches A1 to B2 German in Nepali, with live and recorded classes, and is based in New Baneshwor, Kathmandu.

- **Stack:** Next.js (App Router), deployed on Vercel. Canonical host is `https://www.passtheexcellence.com`.
- **Main pages:** `/`, `/courses`, `/courses/{a1,a2,b1,b2}-german-course`, `/enroll`, `/about`, `/contact`, `/study`, `/blogs`, `/blogs/[slug]`, `/quiz`, `/quiz/[slug]`.
- **Primary goal:** rank in Google for "German language class(es) in Nepal", "online German classes Nepal", "A1/A2/B1/B2 German course Nepal", "learn German in Nepali" and "German classes Kathmandu". Also get cited by AI assistants for those queries.

An external audit (October 2026) found the issues below. **Fix them in the order of the phases.** Before each phase, explore the relevant files and show me a short plan. After each phase, run `npm run build` (and lint/typecheck if configured), fix any errors, and summarize what changed with file paths.

### Ground rules
1. **Don't guess. Look first.** Find where metadata, layouts, headers, footers, JSON-LD, the sitemap and robots are defined (`app/layout.tsx`, `app/**/page.tsx`, `generateMetadata`, `app/sitemap.ts`, `app/robots.ts`, `next.config.*`, `components/`) before editing.
2. **Ask me before anything destructive or irreversible:** deleting or merging pages, adding 301 redirects between existing URLs, changing URL slugs, or changing prices, claims or instructor credentials.
3. **Never invent facts.** That covers student numbers, ratings, credentials, prices and dates. If a value is missing or contradictory, list it under "Needs owner input" and use a clearly marked TODO.
4. Keep the existing visual design. These are SEO fixes, not a redesign.
5. Make small, reviewable commits, one per logical fix, with clear messages.

### What is already good (don't break it)
- Every page has exactly **one H1**. Inner-page H1s are keyword-targeted.
- JSON-LD is already present: EducationalOrganization/LocalBusiness, WebSite + SearchAction, Course, CourseInstance, FAQPage, BreadcrumbList, BlogPosting, Quiz, Person, ItemList. **Extend and validate it. Don't duplicate it.**
- Self-referencing canonicals, `index, follow`, `lang="en"`, viewport meta.
- `robots.txt` allows all crawlers, AI bots included, and references the sitemap.
- All 35 sitemap URLs return 200 with no redirects. Unknown URLs return a real 404.
- HSTS (preload), X-Content-Type-Options, X-Frame-Options, Referrer-Policy and Permissions-Policy are set.
- Brotli compression, Vercel edge caching, `next/image` with lazy loading, preloaded fonts.

---

## Phase 1: Technical SEO

### 1.1 Redirects (Vercel config, possibly outside the code)
Current behavior:
- `https://passtheexcellence.com/` → **307 (temporary)** → `https://www.passtheexcellence.com/`
- `http://passtheexcellence.com/` → 308 → `https://passtheexcellence.com/` → 307 → `https://www.` (a **2-hop chain**)

Target: every non-canonical variant reaches `https://www.passtheexcellence.com/<path>` in **one permanent (301/308) hop**.
- Check whether a redirect is defined in `next.config.*`, `vercel.json` or `middleware.ts`. If it is, fix it there.
- If it's controlled by the Vercel dashboard (Settings → Domains → apex domain → "Redirect to www" with status 308), **tell me the exact steps** instead of editing code.
- Afterwards, give me `curl -sI` commands to verify all four variants (http/https × apex/www).

### 1.2 Sitemap (`app/sitemap.ts` or equivalent)
- `lastmod` is the same build timestamp (`2026-09-13T11:01:04.368Z`) on all 22 non-blog URLs. Replace it with real per-page dates: blog `updatedAt`/`publishedAt` from post data, and for static pages a hard-coded "last meaningfully edited" date or the file's git commit date. Never use `new Date()`.
- Drop `changefreq` and `priority` if they're all the same (Google ignores them).
- Make sure the sitemap reads from the same source of truth as the routes, so new blog posts and quizzes appear automatically.

### 1.3 Server-render the real stats
- The homepage achievement counters render as **"0+"** in the server HTML (4 counters). Crawlers and link previews see zeros.
- Change the counter component so the **final value is in the server-rendered HTML** and only the animation runs on the client, e.g. render the number and animate from 0 with a CSS/JS effect after hydration, or only when JS is available.
- Verify with `curl -s https://www.passtheexcellence.com/ | grep -o '[0-9]\+<!-- -->+'` (or equivalent) after deploying locally with `npm run build && npm start`.

### 1.4 Quiz pages: indexable content
- `/quiz/*` pages load questions client-side, so each test page indexes only about 250–300 words.
- Add a server-rendered section to each quiz page: "What this test covers" (topics/skills), 3–5 sample questions **with answers and short explanations**, the number of questions and the time limit, and "What your score means / what to study next" linking to the matching course page.
- Keep the interactive quiz unchanged.
- Rename the inconsistent slug `/quiz/c1-level-quiz` → `/quiz/c1-level-test` **only after asking me**, with a 301 redirect in `next.config` `redirects()` and updated internal links and sitemap.

### 1.5 Homepage payload / Core Web Vitals
- The homepage HTML is about 224 KB with 56 `<script>` tags and 32 RSC payload chunks. Inner pages are 90–115 KB.
- Audit `"use client"` usage. Move static sections (FAQ, course cards, testimonials text, footer, nav markup) to **Server Components** and keep client components only for genuinely interactive parts (menu toggle, carousel, counter animation, quiz).
- Use `next/dynamic` for below-the-fold interactive widgets such as carousels and video embeds.
- If the LCP element is an image, give it `priority` (fetchpriority high). Make sure every `<img>`/`next/image` has width/height or `fill` with a sized container (12 homepage images had no explicit width in the HTML) to avoid CLS.
- Use `font-display: swap` (check the `next/font` config).
- Report before/after HTML size for `/` (`curl -s URL | wc -c`).
- I'll run PageSpeed Insights separately, so tell me which metrics you expect to improve.

### 1.6 Security headers (`next.config` `headers()`)
- Add a **Content-Security-Policy**. Start in `Content-Security-Policy-Report-Only` mode, allowing the domains the site actually uses (find them in the code: YouTube embeds, Google Maps, analytics, etc.).
- Remove `Access-Control-Allow-Origin: *` from HTML routes if it's set in the code. Leave it only where an API genuinely needs it.

### 1.7 Clean up the head
- Remove the `keywords` meta tag (Google ignores it).
- Find out why an empty `next-size-adjust` meta appears and remove it if it's ours.
- Find the visible **"Loading…"** text that shows up in the server HTML on every page (it's in the header area). Replace it with a non-text skeleton or render the real content on the server.

---

## Phase 2: On-page SEO

### 2.1 Heading structure (sitewide)
- The nav and footer use **H2s** ("Menu", "PASS The Excellence", "Quick Links", "Contact Us", "German Courses & Free Resources"), and they come before the main content on every page. Change them to non-heading elements (`<p>`, `<div>` or `<span>` with the same classes) so each page's outline starts with its own H1.
- Homepage H1 is currently "Welcome to 👋 PASS The Excellence!", which has no keyword. Change it to something like **"Online German Language Classes in Nepal — Learn A1 to B2 in Nepali"** and keep the welcome greeting as a smaller non-heading line above or below it.
- Homepage: "Our Courses" and "Testimonials" are plain text and should be section headings (H2).
- About page: "Our Mission" and "Our Vision" are H3s that currently sit under footer H2s. "Why Us" and "Milestones in Our Story" are plain text. Fix the hierarchy.
- Course pages: make each syllabus topic (e.g. "Nouns, gender and articles") an **H3** under "A1 syllabus".
- Blog posts: "In this guide" is an H3 with no parent H2. Fix it.
- Write a small script or test that prints the heading outline (h1–h4) of each route's built HTML, and run it before and after.

### 2.2 Metadata per page (`generateMetadata`)
For **every** route (static pages, 4 courses, 8 quizzes, all blog posts):
- **Title:** unique, about 50–60 characters, primary keyword first, brand at the end ("| Pass The Excellence"). Several blog titles are too long (about 98 characters).
- **Meta description:** unique, 140–155 characters, includes the keyword and a call to action. Several are 156–174 characters and get cut off.
- **Fix the `&amp;` double-encoding.** The A1 course title and og:title contain `&amp;`, so make sure `&` isn't pre-escaped in the source strings.
- **Open Graph / Twitter:** every page needs its own `og:title`, `og:description`, `og:url` (= its canonical) and `og:image`, plus `twitter:image`.
  - Quiz pages currently have `og:url` pointing to the **homepage** and generic homepage OG descriptions. Fix this.
  - Course and blog pages have **no og:image**. Add a dynamic `opengraph-image.tsx` per route segment (`/courses/[slug]`, `/blogs/[slug]`, `/quiz/[slug]`) that renders the page title in the brand style.
- Produce a table of every route with its title and description lengths before and after.

### 2.3 Images
- Add descriptive alt text to `PTEThumbnail.png` (the video thumbnail on the homepage).
- The second header logo (`ptelogo3.png`) has `alt=""`. That's fine if it's purely decorative (e.g. a dark-mode variant), but confirm it's hidden from screen readers and not a duplicate visible logo.
- Check that all content images go through `next/image`.

### 2.4 Structured data: validate and extend
JSON-LD already exists. Now:
- Validate every type against Google's requirements (required and recommended properties). Write a small script that extracts JSON-LD from each built page and checks it parses and has required fields.
- **Course** (each course page): `name`, `description`, `provider` (link the Organization by `@id`), `offers` (price in NPR, `priceCurrency: "NPR"`, `category`), `hasCourseInstance` (`courseMode: "online"`, `courseWorkload`/`courseSchedule`), `inLanguage` for the teaching language, `educationalLevel` (CEFR A1 etc.).
- **BlogPosting** (each post): `headline`, `datePublished`, `dateModified`, `author` (a real Person, see 3.2), `image`, `mainEntityOfPage`, `publisher` (Organization `@id`).
- **FAQPage:** make sure the FAQ JSON-LD matches the visible FAQ text exactly, on home, course, quiz and blog pages that have FAQs.
- **Organization/LocalBusiness:** check that `name`, `address`, `geo`, `telephone`, `email`, `sameAs` (Facebook, Instagram, LinkedIn, YouTube, TikTok, Google Business Profile URL) and `openingHoursSpecification` are accurate and identical everywhere. Use one `@id` (e.g. `https://www.passtheexcellence.com/#organization`) and reference it from other schemas instead of repeating the full object on every page.
- **Don't add `aggregateRating`/`review` markup** unless the reviews are first-party and displayed on the page (Google penalizes self-serving review markup).
- Give me the Rich Results Test URLs to check after deploying.

### 2.5 Internal linking
- Blog posts have **no in-body contextual links**, only CTA buttons at the end. For each post, add 3–6 contextual links in the body to:
  - the matching course page (e.g. an A1-focused post → `/courses/a1-german-course`),
  - the matching level test (`/quiz/a1-level-test`),
  - 1–3 related blog posts,
  - `/study` (study roadmap) where relevant.
- Add a "Related articles" block (3 posts, chosen by tag or level) at the end of every blog post.
- Course pages: link to the matching level test, the next level's course, and 2–3 relevant blog posts.
- Use descriptive anchor text such as "A1 German course in Nepal". Avoid "click here" and repeated "Enroll Now" everywhere.
- Report pages with fewer than 3 incoming internal links (orphan check) from the built HTML.

---

## Phase 3: Content quality, trust and cannibalization

### 3.1 Keyword cannibalization (propose a plan and ask me before changing URLs)
These URLs all target nearly the same query ("German language class in Nepal"):
- `/` (homepage)
- `/blogs/german-language-class-in-nepal` (about 330 words, thin)
- `/blogs/online-german-language-class-in-nepal` (about 700 words)
- `/blogs/german-language-classes-in-kathmandu`
- `/blogs/a1-german-language-class-in-nepal`
- `/blogs/learn-german-in-nepali`

Propose a mapping with **one primary keyword per URL**, for example:
- `/` → "online German language classes in Nepal" (commercial, the main money page)
- `/courses/a1-german-course` → "A1 German course in Nepal"
- `/blogs/german-language-classes-in-kathmandu` → re-angle to local intent (Kathmandu learners, online vs physical, New Baneshwor office)
- `/blogs/learn-german-in-nepali` → "learn German in Nepali" (language-of-instruction angle)
- `/blogs/a1-german-language-class-in-nepal` → beginner's guide that links up to the A1 course page
- **Merge** `german-language-class-in-nepal` into `online-german-language-class-in-nepal` (or the reverse), with a 301 redirect

Show me the mapping and the proposed redirects as a table. **Wait for my approval**, then implement the redirects in `next.config` `redirects()`, update internal links and the sitemap, and rewrite titles and H1s to match.

### 3.2 E-E-A-T on blog posts
- Show **author name, role and photo**, linked to an author/instructor bio (use the existing instructor data from the About page). Also show **published and updated dates** on every post.
- Add an author page or anchor (`/about#instructor-name`) and reference it from BlogPosting `author.url`.
- Expand thin posts (anything under about 800 words of body text) only where I approve. Draft expansions and mark them for my review. Don't publish invented facts, statistics, visa rules or fees.

### 3.3 Fix contradictions and placeholders (list everything in "Needs owner input")
- About page: every instructor shows the placeholder text **"Demo"**. Replace it with real qualifications or ask me.
- About page: typo **"Lauched"** → "Launched".
- About page timeline is out of order (the February 2025 entry comes after March 2025).
- Student numbers conflict: "400+" and "500+" vs "thousands of students". Use one number everywhere and keep it in a single shared constant.
- The A1 course card says "online and in-person learning", but the FAQ says online only. Ask me which is true, then make them consistent.
- Superlatives ("Nepal's most affordable", "the leading online German institute") appear in titles, descriptions and copy without evidence. Suggest factual alternatives, e.g. "A1 from रु 6,000 — taught in Nepali", and let me choose.
- One instructor is listed as "Native German Speaker" while the meta keywords say the team is "certified". Make sure credential claims are accurate.

---

## Phase 4: Off-page and local SEO support

Claude Code can't build backlinks or edit external profiles, but it can prepare everything I need. Create a folder `seo/` (not deployed) containing:

1. `seo/NAP.md`: the single canonical Name, Address, Phone, Email, website URL, opening hours, categories and a 750-character business description. It must match the site's JSON-LD exactly. Use it everywhere off-site.
2. `seo/google-business-profile.md`: a checklist for the Google Business Profile: primary category (e.g. "Language school"), secondary categories, services (A1/A2/B1/B2 courses with prices), products, Q&A seed questions taken from the site FAQ, a weekly post plan (12 post ideas linking to blog posts and quizzes), a photo checklist, and a review-request message template in English and Nepali to send students after course completion.
3. `seo/citations.md`: a list of relevant Nepali and education directories and platforms to get listed on, with fields to fill from NAP.md. Mark each as "verify this site exists and is reputable" (don't assume).
4. `seo/backlink-plan.md`: realistic link opportunities for a Nepali language institute: education consultancies and Ausbildung agencies (partnerships), Nepali student and expat blogs, guest posts on studying in Germany, local news about German-language demand, YouTube channel descriptions (link to the site), alumni success stories, and free resources others would link to (the level tests, a downloadable A1 vocabulary PDF, a "German exam dates in Nepal" page that's kept updated). Include outreach email templates.
5. `seo/social-profiles.md`: make sure Facebook, Instagram, LinkedIn, YouTube and TikTok profiles all link to the website with consistent NAP, and that the site's `sameAs` lists all of them.
6. `seo/ai-visibility.md`: how the brand should be described consistently so AI assistants recommend it. Include a clear "About" summary paragraph, a facts list (levels, price, language of instruction, format, location), and an FAQ that answers "best online German class in Nepal" style questions factually. Check the site has an `/llms.txt` and consider adding a concise one.

---

## Phase 5: Verification (required before you say you're done)

1. `npm run build` passes with no new warnings.
2. Run the production build locally (`npm start`) and, for every route in the sitemap:
   - status 200,
   - exactly one H1, with no nav or footer H2s before it,
   - title 30–60 characters and description 120–155 characters, all unique,
   - canonical = own URL, og:url = canonical, og:image present,
   - JSON-LD parses, and each type has its required fields,
   - no visible "Loading…" or "0+" in the server HTML.
   Put this check in a reusable script, `scripts/seo-check.mjs`, that I can run anytime (`node scripts/seo-check.mjs http://localhost:3000`).
3. Redirect checks with `curl -sI` for the http/https × apex/www variants and any new 301s.
4. A final summary:
   - what was fixed, grouped by phase, with file paths,
   - **"Needs owner input"**: every fact, number or decision I must supply,
   - **"Do outside the code"**: Vercel domain redirect, Google Search Console (submit sitemap, request indexing of the changed pages, check the Pages report), Google Business Profile, PageSpeed Insights test, Rich Results Test.

---

## After deployment (my checklist)
- [ ] Google Search Console: verify the domain property, submit `https://www.passtheexcellence.com/sitemap.xml`, and use URL Inspection → Request indexing for the homepage, course pages and changed posts.
- [ ] Run PageSpeed Insights (mobile) for `/` and one course page. Aim for LCP < 2.5s, INP < 200ms, CLS < 0.1.
- [ ] Rich Results Test on `/`, a course page, a blog post and a quiz page.
- [ ] Re-check in 4–6 weeks: Search Console Performance (queries, CTR) and Pages (indexed vs not indexed).
