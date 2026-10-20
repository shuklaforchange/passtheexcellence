# Social profiles — consistency checklist

Search engines and AI assistants connect the website, the Google Business
Profile and the social accounts into one "entity" when they point at each
other and agree on name, location and description. This checklist makes sure
they do.

The site's Organization JSON-LD lists these profiles in `sameAs`
(`lib/seo/json-ld.ts`, values from `SOCIALS` in `lib/constants/site.ts`):

| Platform | URL | In `sameAs` |
|---|---|---|
| Facebook | https://www.facebook.com/passtheexcellencenepal | ✅ |
| Instagram | https://www.instagram.com/passtheexcellence/ | ✅ |
| LinkedIn | https://www.linkedin.com/company/pass-the-excellence/ | ✅ |
| YouTube | https://www.youtube.com/@LearnGermanInNepali-2024 | ✅ |
| TikTok | https://www.tiktok.com/@learngermaninnepal | ✅ |
| Google Business Profile | https://share.google/EqL72f5GHQxQpeWKK | ✅ |

The Facebook group and WhatsApp group are communities, not profiles of the
business, so they are deliberately not in `sameAs`.

I can't log in to these platforms, so each item below is for you to check and
tick.

---

## For every profile

- [ ] **Name** is exactly `PASS The Excellence` (the handle can differ; the
      display name should not).
- [ ] **Website** field is `https://www.passtheexcellence.com` (with `https://www.`).
- [ ] **Bio/description** uses the short or one-line description from
      [`NAP.md`](NAP.md), with no superlatives.
- [ ] **Location** (where the platform has one) is `New Baneshwor, Kathmandu, Nepal`.
- [ ] **Phone/WhatsApp** (where shown) is `+977-9808699330`.
- [ ] **Logo** is the same image everywhere (`public/Ptelogo.png`).
- [ ] The profile is still active: posted within the last few months.

## Platform specifics

### Facebook (`passtheexcellencenepal`)
- [ ] Category: **Language School**.
- [ ] About → Contact info: address, phone, email, website and hours, all as in NAP.md.
- [ ] Pinned post links to the free level tests (`/quiz`) or the current batch.

### Instagram (`passtheexcellence`)
- [ ] Professional account, category **Education** or **School**.
- [ ] Bio: the one-line description from NAP.md.
- [ ] Link in bio: the website. If you use a link-in-bio tool, the website is
      the first link.

### LinkedIn (`pass-the-excellence`)
- [ ] Industry: **Education**; company type and size filled in.
- [ ] Website, Kathmandu location and the long description from NAP.md.
- [ ] Ask each instructor to list PASS The Excellence as their employer, so
      their profiles link to the company page.

### YouTube (`@LearnGermanInNepali-2024`)
- [ ] Channel name: consider `PASS The Excellence – Learn German in Nepali`, so
      the brand name appears. (The handle can stay.)
- [ ] About → Links: the website first, then Facebook and Instagram.
- [ ] Description: the long description from NAP.md.
- [ ] First line of every video description: the most relevant page on the
      site (see `backlink-plan.md` §2e).

### TikTok (`learngermaninnepal`)
- [ ] Display name includes `PASS The Excellence`.
- [ ] Website link in the profile (TikTok requires a Business account for links).
- [ ] Bio: the one-line description from NAP.md.

---

## If you add or change a profile

1. Update `SOCIALS` in `lib/constants/site.ts`. The footer, the nav drawer and
   the JSON-LD `sameAs` all read from it.
2. Add it to the table at the top of this file.
3. Fill it from NAP.md before you post anything.

## Needs owner input

- Confirm each profile above is still owned and active. A dead profile in
  `sameAs` is worse than none, so tell me and I'll remove it from the site.
