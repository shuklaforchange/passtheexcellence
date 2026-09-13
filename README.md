# Pass The Excellence

Marketing and enrolment site for an online German language institute in Nepal.
Next.js 16 (App Router, Turbopack, React Compiler), React 19, Tailwind CSS v4,
TypeScript.

## Running it

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev                     # http://localhost:3000
```

| Command      | What it does                                  |
| ------------ | --------------------------------------------- |
| `pnpm dev`   | Dev server with hot reload                    |
| `pnpm build` | Production build (also runs `tsc`)            |
| `pnpm start` | Serve a production build                      |
| `pnpm lint`  | ESLint                                        |

`.env.example` documents every variable and explains which ones are
server-only. Anything named `NEXT_PUBLIC_*` is inlined into the browser bundle
and is readable by anyone who views source — only put values there that are
safe to publish.

## Layout of the code

```
app/                      Routes. One folder per URL.
  layout.tsx              Root shell: fonts, metadata, org-level JSON-LD
  providers.tsx           The single client boundary (theme provider)
  opengraph-image.tsx     Social share card, generated at build time
  error.tsx               Route-level error boundary
  api/                    Form endpoints (send-email, enroll)
  blogs/                  Articles + the shared BlogArticle layout
  quiz/                   Level tests; all share QuizLearningPage

components/
  layout/                 Navbar, Footer, Logo, ThemeToggle, Updates
  home/                   Homepage sections only
  shared/                 Reused across routes (FAQ, Quiz, Reveal, JsonLd…)
  tools/                  Certificate generator
  ui/                     shadcn primitives — nothing app-specific here

lib/
  constants/site.ts       Brand, contact details, social links, nav links
  data/                   Courses, testimonials, FAQs, updates, stats, results
  seo/json-ld.ts          schema.org builders
  validation.ts           Input validation + HTML escaping for the API routes
  mailer.ts               Pooled SMTP transport
  rate-limit.ts           In-memory throttle for the public endpoints
  submit-form.ts          Client-side fetch wrapper used by both forms
```

### Rules of thumb

**Content lives in `lib/data`, not in components.** Course prices, testimonials
and announcements are read from there by every view that needs them. Editing a
price in one component and not another is how the homepage and the enrolment
page previously disagreed.

**Identity lives in `lib/constants/site.ts`.** Phone number, email, social URLs
and nav links are defined once. The footer, navbar, contact page and JSON-LD
all read from it.

**Default to server components.** Add `"use client"` only when a file needs
state, effects or event handlers. Note that importing a server component *into*
a client component turns it into a client component — that is why `providers.tsx`
takes `children` instead of importing `Navbar` and `Footer` itself.

**Use the brand token, not the hex.** `text-brand`, `bg-brand`, `bg-brand/10`,
`hover:bg-brand-hover` are defined in `app/globals.css`. Do not reintroduce
`text-[#5227FF]`.

**Images go through `next/image`.** The student-result screenshots are multi-
megabyte PNGs; the image pipeline re-encodes them to AVIF at the displayed
size. A raw `<img>` ships the original bytes. The one exception is the
certificate preview, which is a canvas-generated object URL.

## Security notes for the form endpoints

`/api/send-email` and `/api/enroll` accept unauthenticated input from the open
internet and render it into HTML email. Anything crossing that boundary must:

1. be validated and length-capped in `lib/validation.ts`;
2. be escaped with `escapeHtml` / `escapeHtmlMultiline` before entering a
   template in `lib/email-templates.ts`;
3. pass through `sanitizeHeader` if it reaches a mail header such as the
   subject line, which otherwise permits header injection via CRLF.

Error responses deliberately return a generic message. Never forward
`error.message` to the client — it leaks SMTP configuration.

The rate limiter is per-process and in-memory. It stops casual scripted abuse;
it does not survive a cold start and does not coordinate across instances. If
real abuse appears, swap `lib/rate-limit.ts` for a Redis-backed implementation
behind the same interface.

## Known follow-ups

- `/instructors` is a duplicate of `/enroll` — its metadata describes an
  instructor page, but the body renders the enrolment form. Its form now posts
  to the real endpoint (it previously discarded every submission), but the page
  still needs either real instructor content or a redirect.
- `public/PTEVideo.mp4` is 55MB and is served from the app's own origin. It is
  no longer fetched until a visitor presses play, but moving it to a CDN or a
  streaming host would be better still.
- `public/` contains unreferenced assets (`commu.jpg`, `ptelogo2.png`,
  `sushant1.jpg`) that can be deleted once confirmed unused.
