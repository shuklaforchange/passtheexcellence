# Google Business Profile — optimisation pack

Everything below is copy-paste ready. You apply it at
[business.google.com](https://business.google.com); I have no access to your
Google account, so this is the part I can do and the clicking is the part you
do.

A profile already exists — the site links to `https://g.page/r/CQS4X4GZJf-eEBM/review`,
which means the listing is live and accepting reviews. So this is an
optimisation pass, not a first setup.

**Every value here matches `lib/constants/site.ts` exactly.** That is
deliberate. Inconsistent name/address/phone between your site, your schema and
your Google listing is the most common cause of weak local ranking, and it is
entirely self-inflicted. If you change anything below, change it in
`lib/constants/site.ts` too.

---

## 1. Storefront vs service-area — REVISED after seeing your search data

> **This section reverses the recommendation I gave before seeing your Google
> Business Profile search terms.** I previously advised switching to a
> service-area business and hiding the address. Your own data argues against
> doing that blindly, and the data wins.

### What the data shows

Your top discovery queries are overwhelmingly **local**, not "online":

| Query | Impressions |
|---|---|
| german language course kathmandu | 95 |
| german exam nepal | 89 |
| best german language institute in kathmandu | 74 |
| german classes near me | 62 |
| german language institute near me | 41 |

Plus a long tail of neighbourhood searches — *baneshwor german language
institute*, *german language class in baneshwor*, *german language institute
kathmandu new baneshwor*, *germany class in new baneshwor*, *best german
language institute in kathmandu kotewshwor*, *german language consultancy in
bagbazar*, *german language class near kumarapati*.

By contrast, explicitly online queries (*online german class in nepal*, *online
german language classes in nepal*, *online german language course in nepal*) all
sit under 15 impressions each.

**People are finding you by proximity.** Hiding the address would suppress the
exact queries currently driving most of your discovery.

### What to actually do

The guideline constraint is still real: Google requires a displayed address to
be somewhere staffed during business hours where you serve customers in person.
That has not changed. What has changed is my read of the cost of complying the
blunt way.

Work through this honestly:

1. **Do students ever come to the New Baneshwor office** — to enquire, pay fees,
   collect materials, or meet a teacher? If **yes**, keep the storefront listing,
   publish the address, and make sure someone is genuinely there during the hours
   you list. This is legitimate and it protects the local visibility the data
   shows you depend on.

2. If **nobody ever visits**, you must switch to a service-area business. But
   note that an SAB still appears in local results across its declared service
   area — it is not invisibility, it is a reduction in local-pack prominence.

3. **The better fix, if option 1 is close but not quite true:** make it true.
   Publish office hours for enquiries and demo-class sign-ups, staff them, and
   say so on the contact page. That converts a technically non-compliant listing
   into a compliant one *without* giving up the proximity signal.

I got this wrong the first time by reasoning from your FAQ ("only online
classes") without the search data in front of me. The FAQ describes how classes
are delivered; it does not establish whether anyone visits the office.

### Either way, add the neighbourhood signals

Whichever configuration you choose, these help the local queries you are already
appearing for:

- Add **Baneshwor**, **Koteshwor**, **Bagbazar**, **Putalisadak**, **Kumaripati**
  and **Lalitpur** to your service areas.
- Post content referencing the areas you serve.
- Make sure the address on your site, your schema and your GBP listing match
  exactly. One query in your data reads *"pass the excellence, sahabhagita marga,
  kathmandu"* — if Sahabhagita Marga is your actual street, add it to
  `LOCATION.streetAddress` in `lib/constants/site.ts`, because it is currently
  just "New Baneshwor" and someone is searching the specific road.

## 2. Name, address, phone (NAP)

| Field | Exact value |
|---|---|
| Business name | `PASS The Excellence` |
| Street address | `New Baneshwor` |
| City | `Kathmandu` |
| Province | `Bagmati Province` |
| Postal code | `44600` |
| Country | `Nepal` |
| Phone | `+977 9808699330` |
| Website | `https://www.passtheexcellence.com/` |
| Latitude / Longitude | `27.69657169586609`, `85.33243979931595` |

### ⚠️ Do not put keywords in the business name

It is tempting to set the name to *"PASS The Excellence — Best German Language
Institute in Nepal"*. **Do not.** Google's name guideline allows only your
real-world business name, and keyword-stuffed names are both the most reported
and most acted-upon violation in the local ecosystem. Competitors report each
other for exactly this.

If your real-world branding — signage, registration, invoices — genuinely
includes a descriptor, you may use that descriptor and nothing more.

---

## 3. Categories

| Slot | Category | Why |
|---|---|---|
| **Primary** | `Language school` | The category that decides which searches you are eligible for. Get this one right and the rest are secondary. |
| Secondary | `Educational institution` | |
| Secondary | `Tutoring service` | Matches the personalised tutoring offering |
| Secondary | `Distance learning center` | Reinforces online delivery |
| Secondary | `Education center` | |

Google's category list varies by country and changes over time. Type each into
the category search box and pick the closest match that appears. **Add only
categories you genuinely serve** — irrelevant categories dilute relevance rather
than broadening it.

---

## 4. Business description (750 character limit)

Paste verbatim — measured at 709 characters, inside the 750 limit:

```
PASS The Excellence is an online German language institute serving students
across Nepal. We teach German from A1 to B1 under the CEFR framework, with
lessons delivered in Nepali so that grammar is genuinely understood rather
than memorised.

Courses run live online six days a week, and every session is recorded so you
can catch up if you miss a class. Our students are typically preparing for
Ausbildung, university study, or work in Germany, and we prepare them for
Goethe, OSD and telc examinations.

A1 costs Rs 4,000, A2 Rs 6,000 and B1 Rs 8,000, including study materials and
a certificate of completion. Private tutoring is available. Sit a free demo
class first and pay only if you want to continue.
```

Three things this does deliberately: it leads with what you are and who you
serve, it states prices (which pre-qualifies enquiries and is your genuine
differentiator), and it ends on the demo-first offer, which is the lowest
friction action you have. No superlatives — Google does not rank on adjectives
and readers discount them.

---

## 5. Services

Add each under **Services**. Use these exact names and descriptions:

| Service | Price | Description |
|---|---|---|
| A1 German Course | Rs 4,000 | Beginner German for absolute starters. 1.5 months, 1 hour per day, 6 days a week. Covers pronunciation, articles, present tense, and nominative and accusative cases. Includes recordings, study materials and a certificate. |
| A2 German Course | Rs 6,000 | Elementary German. 2 months, 1.5 hours per day, 6 days a week. Covers the past tense, the dative case, adjective endings and subordinate clauses. Includes recordings and study materials. |
| B1 German Course | Rs 8,000 | Intermediate German, the level required for most Ausbildung and student visa applications. 2 months, 1.5 hours per day, 6 days a week. Includes speaking practice and exam-format preparation. |
| B2 German Course | Rs 12,000 | Upper-intermediate German, the level usually required for nursing and healthcare roles in Germany and for German-taught university programmes. 2 months, 1.5 hours per day, Sunday to Friday. Includes recordings, study materials and exam-format practice. |
| Personalised German Tutoring | Custom | One-to-one or small-group German lessons at a schedule and pace you choose. Price depends on timing and number of students. |
| Free German Level Test | Free | Timed online placement tests for A1 to C2, with instant scoring, to find your current CEFR level before enrolling. |

The free level test belongs here even though it earns nothing. It is the
easiest thing to say yes to, and it is the entry point to everything else.

---

## 6. Products

Products get image cards in the profile, which occupy far more visual space than
service text. Add the three paid courses as Products with a photo each, linking
to the pages I built:

| Product | Price | Link |
|---|---|---|
| A1 German Course | Rs 4,000 | `https://www.passtheexcellence.com/courses/a1-german-course` |
| A2 German Course | Rs 6,000 | `https://www.passtheexcellence.com/courses/a2-german-course` |
| B1 German Course | Rs 8,000 | `https://www.passtheexcellence.com/courses/b1-german-course` |
| B2 German Course | Rs 12,000 | `https://www.passtheexcellence.com/courses/b2-german-course` |

Use `/1pte.png`, `/2pte.png`, `/3pte.png` and `/b2.png` from your `public/` folder.

---

## 7. Attributes

Turn on:

- **Online classes** — the single most important attribute for you
- **Identifies as women-owned** — only if true
- **Online appointments** / **Online estimates**
- **Wheelchair accessible entrance** — only if you keep a visible storefront and
  it is true
- **Language spoken: Nepali, English, German**

Do not tick attributes that are not true. They surface as filters in Maps, and a
student who filters for something you claim and does not have leaves a bad
review about it.

---

## 8. Hours

| Day | Hours |
|---|---|
| Monday – Friday | 09:00 – 18:00 |
| Saturday | Closed (or set real hours — classes run 6 days a week) |
| Sunday | Closed |

⚠️ **Check this against reality.** Your site says office hours are Mon–Fri
9am–6pm, but it also says classes run **six days a week**. If enquiries are
answered on Saturday, list Saturday. Hours that say closed when you are
reachable cost you the enquiry.

Add **special hours** for Dashain, Tihar and other closures. Google prompts for
these and profiles that answer the prompt get a freshness signal.

---

## 9. Seed the Q&A section

Anyone can ask *and answer* questions on a Google profile — including
competitors and confused strangers. The defence is to populate it yourself.

Post each question from a personal Google account, then answer from the business
profile. Upvote the answers.

1. **Do you offer offline or physical classes?** — All our classes are online
   and live, six days a week. Every session is recorded, so you can catch up if
   you miss one. There is no physical classroom.
2. **How much does the A1 German course cost?** — A1 is Rs 4,000 for the full
   1.5-month course, including live classes, recordings, study materials and a
   certificate of completion.
3. **Are classes taught in Nepali or German?** — Explanations are in Nepali,
   with German used for examples and practice. Teaching grammar in Nepali is the
   fastest way for a beginner to actually understand concepts like gender and
   case.
4. **Can I join from outside Kathmandu?** — Yes. Classes are fully online, so
   students join from anywhere in Nepal and from abroad. All you need is a phone
   or laptop and an internet connection.
5. **Do you conduct the Goethe exam?** — No. We prepare students for Goethe, OSD
   and telc examinations, but those are administered only at accredited
   examination centres, where you register directly.
6. **Is B1 enough for Ausbildung in Germany?** — B1 from a recognised provider
   is the standard requirement for an Ausbildung visa, though some fields such
   as nursing prefer B2. Requirements vary by employer, so confirm with yours.
7. **Can I attend a class before paying?** — Yes. We run free demo classes
   before each new batch. Join the demo, and enrol only if the teaching suits
   you.

Answer 5 and 6 exactly as written. They are the two things people most often get
wrong about you, and a clear public answer prevents a misunderstanding becoming
a bad review.

---

## 10. Photos

Photo volume and recency are both ranking and conversion factors. Target 20+ and
add a few every month.

| Type | What to upload |
|---|---|
| Logo | `/Ptelogo.png` |
| Cover | A wide banner with the institute name |
| Team | Headshots of each instructor — you have `purushottam1.jpg`, `aarushi1.jpg`, `unish1.jpg`, `subekshya.jpg`, `sanjay.jpeg` in `public/` |
| At work | Screenshots of a live online class in progress |
| Identity | Certificates, results, student achievements |
| Video | A **30-second cut** of `PTEVideo.mp4`. The file in `public/` is 53 MB and runs far longer than 30 seconds, so it must be trimmed before upload — GBP caps clips at 30 seconds and 75 MB. |

Geotagging photos does nothing — Google strips EXIF on upload. Ignore any advice
telling you otherwise.

---

## 11. Posts

Post weekly. Posts expire after roughly six months and an active profile
outranks a dormant one with similar signals.

Rotate four types:

- **Offer** — "Free demo class for the new A1 batch, starting {date}"
- **Event** — new batch start dates, demo sessions
- **What's new** — a new blog article, a student result
- **Product** — one course, with its price and link

Each post needs an image, 150–300 words, and a call-to-action button. Use
`Sign up` or `Learn more` pointing at the relevant page.

Your `lib/data/updates.ts` already holds batch announcements — post those.

---

## 12. Reviews

Reviews are the strongest local ranking factor you can actively influence, and
you already have a review link: `https://g.page/r/CQS4X4GZJf-eEBM/review`

**Ask at the right moment:** the day a student passes their exam or finishes a
course, not mid-course.

Send this over WhatsApp:

```
Namaste {name}! Congratulations on completing {level} German.

If the classes helped you, would you leave us a Google review? It takes a
minute and genuinely helps other Nepali students find us.

https://g.page/r/CQS4X4GZJf-eEBM/review

Dhanyabad!
```

Nepali version:

```
नमस्ते {name}! {level} जर्मन कक्षा पूरा गर्नुभएकोमा बधाई छ।

कक्षा उपयोगी लाग्यो भने कृपया हामीलाई Google मा रिभ्यू दिनुहोस्। एक मिनेट
लाग्छ र यसले अरू नेपाली विद्यार्थीहरूलाई हामीलाई भेट्टाउन साँच्चै मद्दत गर्छ।

https://g.page/r/CQS4X4GZJf-eEBM/review

धन्यवाद!
```

**Reply to every review**, positive and negative, within 48 hours. Replies are
public, indexed, and prospective students read them. A calm, specific reply to a
criticism converts better than a wall of five-star reviews with no responses.

**Never** offer discounts or free classes in exchange for reviews. It violates
Google's policy, and reviews bought that way get filtered out anyway.

---

## 13. Track whether any of this worked

Set the profile's website field to a tagged URL so GBP traffic is separable in
analytics:

```
https://www.passtheexcellence.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp
```

Tag the others too:

| Button | URL |
|---|---|
| Website | `https://www.passtheexcellence.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Appointment | `https://www.passtheexcellence.com/enroll?utm_source=google&utm_medium=organic&utm_campaign=gbp_enroll` |
| Menu / Services | `https://www.passtheexcellence.com/courses?utm_source=google&utm_medium=organic&utm_campaign=gbp_courses` |

Then check **Performance** in the profile monthly for: searches that showed your
profile, calls, website clicks, direction requests, and — most useful — the
split between *direct* searches (people typing your name) and *discovery*
searches (people finding you by category). Discovery share going up is the real
signal that this worked.

---

## 14. Do it in this order

| # | Task | Time | Impact |
|---|---|---|---|
| 1 | Fix the service-area vs storefront setting | 5 min | **Prevents suspension** |
| 2 | Confirm the business name has no keywords | 1 min | **Prevents suspension** |
| 3 | Set primary category to Language school | 2 min | Very high |
| 4 | Paste the description | 2 min | High |
| 5 | Add 5 services with prices | 15 min | High |
| 6 | Seed the 7 Q&A entries | 20 min | High |
| 7 | Upload 20 photos | 30 min | Medium |
| 8 | Add 3 products with links | 15 min | Medium |
| 9 | Set attributes and hours | 10 min | Medium |
| 10 | Set the UTM-tagged links | 5 min | Measurement |
| 11 | Start weekly posts | ongoing | Compounding |
| 12 | Start asking for reviews | ongoing | **Highest long-term** |

Items 1 and 2 first, and not because they rank best — because everything else is
worthless if the listing gets suspended.

---

## 15. Two things to fix on the site while you are here

**Listings consistency.** Your NAP now appears identically in three places
(site, schema, GBP). Keep it that way anywhere else you are listed — Facebook,
LinkedIn, and Nepali directories such as consultancynepal.com and
nepalyellowpages.com. Each consistent citation reinforces the entity; each
inconsistent one weakens it.

**The contradiction I flagged in the audit.** Your A1 and A2 course descriptions
say the course *"combines online and in-person learning"*, while your homepage
FAQ says you provide online classes only. This now matters more than it did: if
you configure GBP as a service-area business (no in-person service) while the
site advertises in-person learning, that inconsistency is visible to both
reviewers and Google. Fix the copy to match reality before you submit the
profile change.
