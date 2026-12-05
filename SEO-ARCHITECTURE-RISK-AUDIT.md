# SEO Architecture and Risk Audit (pre-launch, audit only)

Scope: all 138 URLs in the project. Mode: audit only. **Nothing on the site was changed for this audit.** I'm waiting for your approval on every item below.
Evidence sources: project source and data files, `scripts/audit.mts` (138/138 pass), `scripts/links.mts`, `scripts/risk.mts` (new, run for this audit; output in `seo-reports/risk.md`).
Limits: the site has not been built, crawled or tested in a browser (no network). There is no Search Console, analytics, ranking or Core Web Vitals data, and the site is not live, so none is expected. Only the "plumber in keller tx" SERP exports you gave me were used for competitor facts. I did not re-check live SERPs.

## 1. Executive health report
Overall: **PASS WITH WARNINGS.** No critical technical defects found in the source. Main risks are business-claim verification (service areas) and thin supporting pages, not duplication.
- No duplicate titles, H1s or meta descriptions across 138 URLs.
- No broken internal links, no generic anchors.
- Duplicate text: 3 exact paragraphs repeated across URLs, all short call-to-action or insurance FAQ lines.
- No unsupported licensing, insurance, rating, award or testimonial claims remain in page text.

## 2. URL inventory (counts)
| Type | URLs | Intent |
|---|---|---|
| Home | 1 | Brand + Keller plumber + softener (approved copy) |
| Water softener cluster (services) | 8+ | Commercial/transactional |
| Services | about 70 | Commercial, each one a distinct problem or fixture |
| Commercial hub + pages | 6 | B2B commercial |
| Keller hub + 15 city pages | 16 | Local |
| Resource guides | 33 | Informational and cost |
| Core pages | pricing, financing, about, team, contact, projects, privacy, terms, sitemap | Business/trust |
Full per-URL table (title, H1, description, word count, links, pass/fail): `seo-reports/after.csv`.

## 3. Doorway-page report (16 location pages)
Evidence (`seo-reports/risk.md`): across 120 city pairs, the highest shared text is 1.3% (6-word phrase overlap); 0 to 2% of each city's text appears on any other city page. Pages run 372 to 857 words with city-specific housing, soil, water and neighbor content, a unique softener section, 2 or more unique FAQs, and a nearby-areas block.
| Test | Result |
|---|---|
| Distinct purpose and unique value | Pass on text. Not a city-name swap. |
| Genuine evidence of service in that city | **Not verified.** Your brief lists Keller as the service area; the 15 other cities have no owner confirmation. |
| Funnel without value | No. Pages contain their own content. |
Classification: Keller hub: no concern. 15 city pages: **low risk on content, moderate risk on unverified coverage.** Not strong doorway evidence. The risk is a service-area claim you may not stand behind ("one of the cities we serve regularly", etc.).
Recommendation (needs approval): you confirm which cities you really serve. Keep confirmed ones. For unconfirmed ones choose: remove, or hold unpublished until confirmed. Do not noindex or delete before you answer.

## 4. Cannibalization report
No confirmed cannibalization. Four candidate pairs (title overlap 80% or more), all judged legitimate:
| Pair | Intent overlap | Verdict | Action |
|---|---|---|---|
| /services/water-heater-replacement/ and /resources/water-heater-replacement-cost-keller/ | Commercial vs cost research | Potential overlap | Keep both. Guide should link to the service once with a descriptive anchor. |
| /services/slab-leak-repair/ (approved) and /resources/slab-leak-repair-cost-keller/ | Same | Potential overlap | Keep both. Service page is locked, so only the guide links to it. |
| /services/tankless-water-heaters/ and /resources/water-softener-and-tankless-water-heater-scale/ | Service vs scale prevention | No meaningful overlap | Keep. |
| /services/leak-detection/ and /services/gas-leak-detection/ | Water vs gas | No meaningful overlap | Keep. |
Keyword ownership: each service keyword is owned by its /services/ page, cost and how-to questions by /resources/ guides. The home page owns brand plus "plumber Keller TX" together with /keller-tx-plumber/ (see item I-07).

## 5. Search intent map (summary)
- Home: brand + water softener installation + plumber Keller (mixed; approved).
- /keller-tx-plumber/: local "plumber in Keller TX" (overlaps home intent; differentiated by H1 and content).
- /services/*: one problem or service per page, transactional.
- /resources/*: informational and cost, link to the owning service page.
- /pricing/: cost ranges; guides own the specific cost questions (potential overlap, acceptable).
- City pages: "[service] in [city]" local intent, one per city.

## 6. Duplicate and thin content
Duplicate: negligible (3 exact paragraphs, listed in `risk.md`). Repeated 24/7 phone sentence on 3 approved pages is locked copy.
Thin: 47 of 108 service/commercial/resource pages are under 350 words of body text (range 271 to 349). Word count alone is not the test. Judged by intent, these need more depth because competitor pages in your SERP run 1,700 to 2,900 words: drain cleaning, sewer line repair, water heater replacement, tankless, leak-related pages. Others (toilet or bidet installation) are fine short. List: `seo-reports/risk.md`.
Recommendation (needs approval, because it rewrites content): expand roughly 10 high-intent pages with real, accurate detail you confirm (process, what affects cost, when to call).

## 7. Local SEO
- NAP is consistent from one source file (`lib/site.ts`).
- Schema `areaServed` is Keller only, while 15 city pages exist. Inconsistent entity signal. Fix once you confirm areas.
- No Google Business Profile or review data yet (owner action).
- City pages avoid invented statistics or landmarks. I did not verify local facts independently; spot-check them.

## 8. Topical authority
Clusters: water softener (strongest, about 55 inbound links to the install page), water heaters, leaks and slab, drains and sewer, gas, fixtures, remodel, commercial. Guides support services. No missing clusters that justify new pages now. Do not add pages until a distinct need appears.

## 9. Internal linking
See `seo-reports/links-after.md`: 0 broken, 0 generic anchors. Two points: (a) approved service pages carry only 2 in-text links each (locked), (b) about 20 other service pages rely on template link blocks. Repeated anchors to one destination are descriptive and spread across many pages. Optional: add 1 to 2 contextual links on the unlocked low-link pages.

## 10. Technical
- robots.txt allows everything and the sitemap lists 138 canonical URLs. **Pre-launch note:** nothing currently blocks indexing. If the staging site is publicly reachable, add noindex (or password protection) until launch, then remove it. Launch step list in section 13.
- Sitemap `lastModified` is set to the build time for every URL. It signals false freshness. Low risk, easy fix.
- Canonicals, trailing slashes, titles, schema and Open Graph are generated centrally and pass the audit script. Not validated in a live validator.
- Core Web Vitals: not tested.

## 11. AEO / GEO / LLMO / SXO
Direct-answer openings on three PAA guides, "last reviewed" lines, Organization attribution, llms.txt and FAQ schema are in place. Informational pages end with a service next step, no aggressive CTAs. Contact form is untested; until it works, rely on call buttons (open owner question).

## 12. Business claims and trust
| Claim | Status | Note |
|---|---|---|
| Phone, address, email | Verified (owner supplied) | Email spelling to confirm |
| Emergency plumbing 24/7 | Supported, owner confirmed | Site says "available 24/7"; never "open 24/7" |
| "Our phone line is answered 24 hours a day, 7 days a week" (6 sentences on 5 approved pages) | Supported by your approved copy. **Needs your confirmation** that someone truly answers every call; it is stronger than "emergency plumbing available". |
| Free estimates (Home, 2 service pages) | Per approved copy. Confirm it applies to all job types. |
| Service area: 15 cities | **Contradictory** with a Keller-only brief. Needs confirmation. |
| Licensed / insured / bonded | Removed everywhere including the van art. Not claimed. |
| Reviews, ratings, testimonials, awards, years in business, guarantees, warranties | None claimed. |
| Price ranges | Labeled general market ranges, not quotes. Reasonable; review date shown. |
| Financing | Page says terms are given by phone. No claim. |
| Team, projects | No bios or project claims. |

## 13. Prioritized issue register
| ID | Issue | Affected URLs | Evidence | Severity | Impact / Confidence / Effort | Action | Approval? |
|---|---|---|---|---|---|---|---|
| I-01 | 15 city pages with unverified service coverage; schema areaServed disagrees | 15 city pages, schema | Brief vs content | High | High / High / Low | Owner confirms cities; keep, or hold unpublished | Yes |
| I-02 | Staging indexability not controlled | whole site | robots allows all | High | High / Medium / Low | noindex or password until launch | Yes |
| I-03 | 24/7 phone-answered sentence | 5 approved pages | approved.ts | Medium | Medium / High / Low | Confirm it is true | Yes |
| I-04 | Free estimates scope | Home, 2 services | approved copy | Medium | Medium / High / Low | Confirm scope | Yes |
| I-05 | 47 pages under 350 words | list in risk.md | word counts | Medium | Medium / Medium / High | Expand about 10 priority pages with confirmed facts | Yes |
| I-06 | Sitemap lastModified = build time | /sitemap.xml | app/sitemap.ts | Low | Low / High / Low | Use real content date | No (safe) |
| I-07 | Home vs Keller hub intent overlap | / and /keller-tx-plumber/ | both target "plumber Keller" | Low | Medium / Medium / Low | Keep; differentiate by internal links | No |
| I-08 | Service vs cost-guide pairs | 2 pairs | title overlap | Low | Low / Medium / Low | Link guide to service, keep both | No |
| I-09 | Few in-text links on 20 service pages | links-after.md | audit | Low | Low / Medium / Medium | Add 1 or 2 links; approved pages stay | Partly |
| I-10 | Contact form untested | /contact/ | not run | Medium | High / Medium / Low | Test before launch or use call-only | Yes |
| I-11 | Real photos missing; stock hero images | whole site | images.ts | Low | Medium / High / Medium | Add real photos | Owner |
| I-12 | No GBP, reviews, sameAs URLs | whole site | site.ts empty | Medium | High / High / Low | Owner supplies | Owner |

## 14. Page-by-page decisions (grouped)
- KEEP AS IS: home, all 6 approved service pages, pricing, 4 PAA guides, softener cluster guides, privacy, terms.
- KEEP AND IMPROVE: 15 city pages (after you confirm areas); sitemap.xml date (I-06).
- EXPAND CONTENT (needs approval): drain-cleaning, sewer-line-repair, sewer-camera-inspection, water-heater-replacement, tankless-water-heaters, water-damage-plumbing, main-line-clog-sewer-backup, hydro-jetting, high-water-pressure-prv, garbage-disposal.
- ADJUST INTERNAL LINKING: guides paired with services (I-08), low-link service pages (I-09).
- No page is recommended for consolidation, redirect, noindex or removal at this point. Existing rankings: none (pre-launch).

## 15. Pre-launch checklist
1. Confirm service cities, 24/7 phone sentence, free-estimate scope, email spelling.
2. Test the contact form end to end, or switch to call-only.
3. Keep staging noindex until launch. At launch remove noindex, submit `/sitemap.xml` in Search Console, check URL Inspection on home, one service and one guide.
4. Add GBP, review link and profile URLs in `lib/site.ts` once real.
5. Run `npm install && npm run build`; run Lighthouse on home, one service and one city page; check schema in the Rich Results Test.

## Waiting for you
Reply with which items to implement (for example: "do I-06, I-08, I-09 and the staging noindex; hold the city pages until I confirm the list"). I'll change nothing until then.
