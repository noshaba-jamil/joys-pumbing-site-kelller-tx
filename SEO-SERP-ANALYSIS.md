# SERP Analysis and Optimization: "plumber in keller tx"

Source: KWS Everywhere and KeyScope exports (difficulty 62/100 "Hard", 7 competitors, informational intent, high AI-answer likelihood).

## What the SERP rewards
1. Direct answers to People-Also-Ask questions (cost per hour, cost for 3 hours, how to find a good plumber).
2. Freshness signals: dates, "last reviewed", clear author or publisher.
3. Local entity trust: consistent name, address and phone, linked profiles, real reviews.
4. Long, complete pages (competitors run roughly 1,700 to 2,900 words on the main page).
5. Fast, secure pages with clean structure.

## Done in this update
| Gap | Change |
|---|---|
| PAA answers buried | The three PAA guides now open with a 40 to 60 word direct answer, and their H2s are phrased as the questions people ask. |
| No freshness signal | Guides show "By James's Plumbing · Last reviewed December 2, 2026". Article schema now has dateModified and an Organization author (the business, not an invented person). Pricing page notes December 2026 review. |
| AI/LLM discovery | Added public/llms.txt with verified business facts and key pages. |
| Security headers | next.config.mjs sends nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, HSTS. |
| Entity linking | SITE.sameAs added; schema emits sameAs only when URLs are filled in. It is empty now. |

## Not done, by design
- No reviews, ratings or testimonials, and no Google rating, because none were supplied and fabricating them is not acceptable.
- No license, insurance, warranty or years-in-business claims.
- The approved homepage and approved service pages were not lengthened (homepage is about 900 words versus 1,700 to 2,900 for competitors). Expanding them means changing approved copy.

## Owner action items
1. Provide real Google Business Profile and social URLs, which go into SITE.sameAs in lib/site.ts.
2. Collect real Google reviews, then provide them so they can be shown with proper markup.
3. Approve longer homepage and service copy if you want to match competitor length.
4. Open questions from before: keep or remove the 15 city pages (brief says Keller only), confirm the email spelling, use call-only CTAs until the contact form works, replace the van photo that prints "Licensed & Insured".

## Verification
validate.mts: 0 errors, 138 paths. audit.mts: 138/138 pass. Syntax check: 0 errors. The site has NOT been built or run (no network), so run `npm install && npm run build` before deploying.

## Social profile slots
`lib/site.ts` has `SITE.social` with empty slots (Google Business Profile, Google review link, Facebook, Instagram, YouTube, X, LinkedIn, Nextdoor, Yelp, Angi, BBB, TikTok). Paste real `https://` URLs there later. Non-empty ones automatically appear in the footer and in the business schema `sameAs`. Nothing is shown while they are empty.

## Internal linking (per the supplied strategy)
Audit script: `scripts/links.mts` (output in `seo-reports/links-before.md` and `links-after.md`). Findings: 0 broken contextual links, 0 generic anchors ("click here"), anchors are descriptive and varied across pages.
Changes: every guide now links to the next six guides in its category (wrapping around), so no guide is left without inbound links. City pages already link their neighbors and the other cities. The approved service pages keep their approved link maps and were not changed.
Known limits: the audit counts only links written inside page text. Template links (menus, related and "more" blocks, area chips) are extra. About 20 service pages have only two links written inside the text; they rely on template related links. Adding contextual sentences to the six approved pages would change approved copy, so I did not.

## On-page and off-page coverage
On-page is done in the site: titles, descriptions, H1/H2 structure, canonical URLs, schema, FAQs, internal links, social cards, sitemap and robots (see SEO-AUDIT-REPORT.md). Off-page cannot be done in code. It needs: a claimed and complete Google Business Profile, real reviews, consistent name/address/phone listings (Yelp, Angi, BBB, Nextdoor, Facebook), and local backlinks (chamber of commerce, local sponsorships). Add those URLs to `SITE.social` when you have them.
