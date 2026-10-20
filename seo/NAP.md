# NAP — the one canonical business record

Use these values **exactly**, character for character, everywhere off the
site: Google Business Profile, Bing, Apple Maps, Facebook, directories,
partner websites, press mentions. Search engines judge whether listings are
the same business by comparing these fields. Small differences ("New
Baneshwar", "Pass the Excellence Pvt.", a different phone format) split your
signals across what look like several businesses.

Every value below is copied from `lib/constants/site.ts`, which also feeds the
site's JSON-LD. **If anything changes, change it there first, then here, then
everywhere off-site.**

---

## Core fields

| Field | Exact value |
|---|---|
| Business name | `PASS The Excellence` |
| Also known as | `Pass The Excellence` (same business; use the exact name above on listings) |
| Street | `New Baneshwor` |
| City | `Kathmandu` |
| Province | `Bagmati Province` |
| Postal code | `44600` |
| Country | `Nepal` |
| One-line address | `New Baneshwor, Kathmandu 44600, Bagmati Province, Nepal` |
| Phone | `+977-9808699330` |
| WhatsApp | `+977-9808699330` (`https://wa.me/+9779808699330`) |
| Email | `passtheexcellence75@gmail.com` |
| Website | `https://www.passtheexcellence.com` |
| Coordinates | `27.69657169586609, 85.33243979931595` |
| Map link | `https://maps.app.goo.gl/jxvvygGg1LHnOTEaY` |
| Google Business Profile | `https://share.google/EqL72f5GHQxQpeWKK` |

Always write the website with `https://www.`; the bare domain redirects to it.

## Opening hours

| Day | Hours |
|---|---|
| Monday – Friday | 09:00 – 18:00 (office) |
| Saturday | Closed — **confirm** (see "Needs owner input") |
| Sunday | Closed |

Classes themselves run six days a week online. The hours above are office hours
for enquiries, which is what listings ask for.

## Categories

| Use | Category |
|---|---|
| Primary | Language school |
| Secondary | Educational institution, Tutoring service, Distance learning center, Education center |

Where a directory offers only one category, use **Language school**. Where it
uses its own wording, pick the closest to "language school / language
institute / German classes".

## What we offer (short form, for directories with a "services" field)

| Course | Fee | Length | Schedule |
|---|---|---|---|
| A1 German Course | NPR 4,000 | 1.5 months | 1 hour/day, 6 days/week |
| A2 German Course | NPR 6,000 | 2 months | 1.5 hours/day, 6 days/week |
| B1 German Course | NPR 8,000 | 2 months | 1.5 hours/day, 6 days/week |
| B2 German Course | NPR 12,000 | 2 months | 1.5 hours/day, Sunday to Friday |
| Personalised tutoring | On request | Flexible | Flexible |

All classes are live online with recordings. Prices come from
`lib/data/courses.ts`; update them there first.

## Business description

### Long (738 characters, fits Google's 750 limit)

This is word for word `SITE.longDescription`, the description in the site's
Organization JSON-LD. Paste it unchanged.

```
PASS The Excellence is an online German language institute based in New Baneshwor, Kathmandu. We teach German from A1 to B2 under the CEFR framework, with lessons explained in Nepali so that grammar is understood, not memorised. Classes run live online six days a week, and every session is recorded so you can catch up if you miss one. Students join from across Nepal and abroad, usually preparing for Ausbildung, university study or work in Germany, and we prepare them for Goethe, ÖSD and telc exams. A1 costs NPR 4,000 for 1.5 months; A2 (NPR 6,000), B1 (NPR 8,000) and B2 (NPR 12,000) run for two months each, with study materials and a certificate of completion. Private tutoring is available. Join a free demo class before you pay.
```

### Short (≤ 160 characters, for bios and small fields)

This is `SITE.description`, the site's default meta description.

```
Online German classes from A1 to B2, taught in Nepali. Live classes with recordings and Goethe exam preparation; A1 starts from रु 4,000.
```

### One line (for social bios with tight limits)

```
Live online German classes A1–B2, taught in Nepali · New Baneshwor, Kathmandu
```

## Rules

- No keywords in the business name. "PASS The Excellence — German Classes
  Kathmandu" as a name gets Google listings suspended.
- No superlatives ("best", "leading", "most affordable") in descriptions. They
  were removed from the site because they cannot be backed up.
- Never claim to be an exam centre. The institute prepares students for Goethe,
  ÖSD and telc exams; it does not administer them.
- If a field isn't listed here, leave it blank rather than improvise.

## Needs owner input

- **Saturday hours.** The office is listed as closed on Saturday while classes
  run six days a week. Confirm, or give the real hours, and update
  `LOCATION.openingHours` and `CONTACT.officeHours` in `lib/constants/site.ts`.
- **Is the New Baneshwor office staffed for visitors during those hours?**
  Google only allows a public address on a profile if customers can visit it.
  See section 1 of `google-business-profile.md`.
- **Public email.** The site uses `passtheexcellence75@gmail.com` and also lists
  `info@passtheexcellence.com` as a secondary address. Pick one for all
  listings; the domain address looks more established.
