# Off-site SEO pack

Working documents for everything that happens off the website. This folder is
not part of the build and is never deployed.

| File | Use it for |
|---|---|
| [`NAP.md`](NAP.md) | The one canonical name, address, phone, hours, categories and descriptions. **Start here**; every other file copies from it. |
| [`google-business-profile.md`](google-business-profile.md) | Optimising the Google Business Profile: categories, services, Q&A, a 12-week post plan, photos, review requests (English and Nepali), tracking. |
| [`citations.md`](citations.md) | Which map platforms and Nepali directories to list on, with the fields to fill and a tracking table. |
| [`backlink-plan.md`](backlink-plan.md) | Realistic link opportunities, two resources worth building, and outreach email templates. |
| [`social-profiles.md`](social-profiles.md) | Making Facebook, Instagram, LinkedIn, YouTube and TikTok consistent with the site. |
| [`ai-visibility.md`](ai-visibility.md) | How the brand should be described so AI assistants repeat accurate facts, plus a factual FAQ. |

`docs/seo/` holds the earlier audit, keyword and content-planning notes. Where
they disagree with this folder or the site, this folder and the site are
current.

**Single source of truth:** business facts live in `lib/constants/site.ts`
(name, address, phone, social links), `lib/data/courses.ts` (prices,
durations) and `lib/data/stats.ts` (student count). Change them there first,
then update these files and the external profiles.
