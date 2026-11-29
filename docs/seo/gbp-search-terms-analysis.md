# What your Google Business Profile search terms actually say

Analysis of the GBP search-terms export (queries #2–#90; #1 was not included in
what was shared). This is first-party data and it outranks everything I inferred
from SERP inspection — where the two disagree, this wins.

---

## 1. The headline finding: you are a local business in search, whatever you are in reality

| Query | Impressions |
|---|---|
| german | 131 |
| german language | 99 |
| german language course kathmandu | 95 |
| german exam nepal | 89 |
| best german language institute in kathmandu | 74 |
| german classes near me | 62 |
| german language institute near me | 41 |

Every query above 40 impressions is either generic or **explicitly local**. Add
the long tail — Baneshwor, Koteshwor, Bagbazar, Kumaripati, Budhanilakantha,
Lalitpur, Birgunj — and the picture is unambiguous.

Meanwhile every explicitly *online* query sits under 15: *online german class in
nepal*, *online german language classes in nepal*, *online german language
course in nepal*.

**This corrects a real error in my earlier keyword map.** I positioned "online"
as your primary wedge against the physical incumbents. That positioning is still
right commercially — it is what lets you serve students outside the valley — but
it is **not where the search demand is**. People do not search for "online
German class". They search for "German class near me" and then accept an online
one if it looks good.

The implication is concrete: keep the online *proposition*, but stop leading
with the online *keyword*. Rank for the local query, then convert with the
online advantage on the page.

## 2. "german exam nepal" at 89 was your biggest content gap

Fourth-highest query in the whole export, and you had no page addressing it.
Related queries in the tail reinforce it:

- *german exam nepal kathmandu*
- *german language exam institude in nepal*
- *german institute in nepal where i can get a1 certificate*
- *goethe class timings*

This is high-intent and slightly awkward, because **you are not an examination
centre**. The instinct is to avoid the topic. That instinct is wrong: the people
searching it need preparation, which is exactly what you sell, and the honest
answer — here is who actually runs the exams, here is how registration works, a
course certificate is not an exam certificate — is genuinely useful and builds
more trust than evasion.

**Addressed:** [`/blogs/german-exam-in-nepal`](../../app/blogs/german-exam-in-nepal/page.tsx)

## 3. You are being found by people who want a recommendation

- *best german language institute in kathmandu* — 74
- *best german language institute in nepal*
- *top german language institute in kathmandu*
- *best german language institute near me*
- *best nepali institute for german language*
- *where can i take best german class*
- *place to learn a1 german classs in kahtmandu reddit*
- *where to learn german language in kathmandu reddit*

The two Reddit queries are the interesting ones. Those searchers have
specifically decided they do not trust institute marketing and want peer
opinion. You cannot win them with a page claiming to be the best. You can win
them with a page that admits there is no single best, gives real criteria, and
names where you are *not* the right choice.

**Addressed:** [`/blogs/how-to-choose-german-language-institute-nepal`](../../app/blogs/how-to-choose-german-language-institute-nepal/page.tsx)

## 4. Demand existed for a level you did not teach — now resolved

- *b2 german language*
- *b2 level german language*

B2 queries were reaching you while the catalogue stopped at B1.

**Resolved.** A full B2 course now exists — रु 15000, 2.5 months, 1.5 hours per
day Sunday to Friday — and is live at
[`/courses/b2-german-course`](../../app/courses/[level]/page.tsx), in the
`/courses` catalogue, in the sitewide footer, and cross-linked from the
Ausbildung, exam and Kathmandu articles. It is deliberately **not** on the
homepage, which keeps the three entry levels.

This matters more than the impression counts suggest: B2 is the level most
nursing and healthcare employers in Germany require, and healthcare is a large
share of the Nepal→Germany pipeline. The B2 queries reaching you were a signal
of that demand, not a curiosity.

## 5. Brand confusion worth knowing about

- *center of excellence* / *centre of excellence*
- *excellence bagbazar*
- *excellence education*
- *pas* / *pass*

You are surfacing for "excellence" searches aimed at other organisations. Some
of this is unavoidable — the brand name contains a common word. Two notes:

- Do **not** respond by stuffing the GBP business name. That is a suspension
  risk and it is covered in the profile pack.
- *excellence bagbazar* suggests a different organisation in Bagbazar is the
  intended target. Nothing to fix; just do not read those impressions as demand
  for you.

One query is more useful: **"pass the excellence, sahabhagita marga,
kathmandu"** — somebody searched your brand with a specific street. If
Sahabhagita Marga is your actual address, put it in
`LOCATION.streetAddress` in `lib/constants/site.ts`, which currently holds only
"New Baneshwor". That single change improves NAP precision across the site,
schema and GBP.

## 6. Nepali-language search is real but small so far

One query in Devanagari: **जर्मन भाषा विद्यालय** (German language school).

A single query under 15 impressions is not a mandate to build Nepali-language
pages. It *is* confirmation that the audience searches in Nepali at least
sometimes, which supports the existing strategy of teaching in Nepali and saying
so prominently in English-language content.

Worth revisiting in six months. If Devanagari queries multiply, a Nepali version
of the highest-value pages becomes a genuine opportunity that no competitor is
serving.

## 7. Institute vs consultancy confusion

- *german consultancy* / *german consultancy in nepal* / *german consultancy near me*
- *all german language consultancy in kathmandu*
- *german language consultancy in bagbazar*
- *german languague best consultancy in nepal*

A meaningful slice of searchers use "consultancy" to mean "language institute".
They are often looking for the whole package — language, application, visa —
from one place.

You do not offer visa services, and the audit already flagged that you should
not imply you do. But the **"how to choose" article** addresses this directly
with a FAQ distinguishing an institute from a consultancy, which is both honest
and captures the query.

---

## Revised priority list

Replacing the build order in `keyword-map.md`, which was written before this
data existed:

| # | Action | Driven by | Status |
|---|---|---|---|
| 1 | German exam in Nepal article | 89 impressions, no page | **Done** |
| 2 | How to choose an institute article | 74 + Reddit queries | **Done** |
| 3 | German classes in Kathmandu article | 95 + neighbourhood tail | **Done** |
| 4 | Resolve the storefront/SAB question | "near me" = 103 combined | **Needs your answer** |
| 5 | Confirm street address (Sahabhagita Marga?) | Brand + street query | **Needs your answer** |
| 6 | Decide the B2 question | b2 queries reaching you | **Done** — course live |
| 7 | Add neighbourhood service areas in GBP | Baneshwor/Koteshwor/Bagbazar tail | Pending |
| 8 | Seed GBP Q&A with the exam question | "where i can get a1 certificate" | Pending |

## What I would watch next month

Re-export this report in 30 days and compare:

- Do impressions for *german exam nepal* convert into website clicks now that a
  page exists?
- Does the **discovery vs direct** split move? Discovery share rising is the
  real measure that this work landed.
- Do any *online* queries climb out of the sub-15 band? If they do not, that
  confirms leading with local framing rather than online framing.

One caveat on reading this data at all: GBP impression counts are approximate,
the sub-15 band is censored so you cannot distinguish 14 from 1, and this is a
single time window without seasonality. Treat the ordering as reliable and the
absolute numbers as indicative.
