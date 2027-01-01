# Business Verification Required

Rule applied: no fabricated reviews, ratings, licenses, credentials or business claims anywhere. This list is claims that appear on the site but are **not confirmed by evidence in the project**. Nothing here is a fake claim I invented; these need your yes or no before launch.
Last code scan: Dec 3, 2026 (whole project: pages, components, footer, header, schema, metadata, images, llms.txt).

> **Owner update (Dec 5, 2026):** the owner confirmed James's Plumbing offers ALL services listed on the site, so every service page is kept and the "unconfirmed service" items below are resolved. Google Business Profile and review-link fields were removed from `lib/site.ts`. Items about reviews, ratings, credentials, years, guarantees and prices remain off the site.

## Scan result
| Area | Result |
|---|---|
| Reviews, testimonials, ratings, stars, review widgets | None on the site |
| AggregateRating / Review / Person / Award / credential schema | None. Business schema has name, address, phone, email, URL, logo, image, areaServed Keller only. No opening hours. |
| License, insurance, bonded, certified, registered claims | None in text, footer, metadata, schema or images. "Licensed & Insured" removed from the van image. |
| Years in business, awards, satisfaction %, projects completed, background checks | None |
| Same-day, response-time or arrival-time promises | None |
| Discounts, specials, prices | None. Pricing page uses labeled general market ranges. |
| Fake badges or trust seals | None |
The validator (`scripts/validate.mts`) now fails if any of these patterns return.

## Fixed in this pass
- Removed first-person written-estimate promises (about 15 places in softener, commercial, sewer, repipe and guide pages), "we test the water" claims, and "we inspect and replace" process claims.
- Removed "send a request" wording (no form on mobile) and the "throughout our service areas, including Southlake…" claim on the commercial softener page.

## Still needs your confirmation
| # | Item | Where | Why it is flagged |
|---|---|---|---|
| 1 | Owner decision (Dec 4): no credential details are shown anywhere on the site | Whole site | Kept off the site as instructed |
| 2 | Free estimates | Pipe leak repair and water-treatment pages (softener installation and replacement, salt-free, filtration, reverse osmosis) | Confirmed by you for pipe leaks and water treatment (Jan 1, 2027). Written repair options are confirmed only for pipe leak. |
| 3 | Permit handling and City of Keller registration | Pipe leak repair page | Marked "subject to verification" in your brief |
| 4 | Warranty | None published | Waiting for the warranty document |
| 5 | Emergency scope and 24/7 | Emergency page, home, footer bar | Confirmed by you. Never worded as "open 24/7". |
| 6 | Water-heater permit facts (City of Keller, 817-743-4110) | Water heater repair page | Public city info; verify the phone number and current rule. |
| 7 | Email spelling plumberkellerjp@gmail.com | Site, schema, llms.txt | Verify before launch |
| 8 | Legal name "James's Plumbing" and ZIP+4 (site shows ZIP 76248 only) | Footer, terms, privacy | Verify registered spelling |
| 9 | Phone (817) 751-7374 | Whole site | Your latest instruction. Confirm it matches the Google Business Profile. |
| 10 | Surrounding-city coverage (15 city pages) | /service-areas/ and city pages | Brief confirms Keller only. Pages stay, but service availability is not claimed. |
| 11 | Contact form works end to end | Contact page (desktop only) | Untested |

## Services with pages that go beyond your confirmed list
You asked to keep every page that has a different search intent. They stay. Your master brief lists these as not confirmed, so please tell me yes or no for each group. If no, I'll reword the page as general information or remove the page.
| Group | Pages |
|---|---|
| Water heater installation and replacement, tankless, heat pump | water-heater-replacement, tankless-water-heaters, tankless-descaling, heat-pump-water-heaters, water-heater-leaking |
| General drains and sewer | drain-cleaning, hydro-jetting, sewer-camera-inspection, sewer-line-repair, trenchless-sewer-repair, root-intrusion-removal, floor-drain-service, septic-to-city-sewer, grease-trap-cleaning |
| Whole-house repiping and pipe replacement | repiping, polybutylene and galvanized replacement, water-line-repair |
| Gas lines | gas-leak-detection, natural-gas-propane-conversion, generator-gas-hookup, outdoor gas pages |
| Water treatment other than softeners | salt-free-water-conditioners, whole-house-water-filtration, reverse-osmosis, water-softener-replacement |
| Separate leak detection | leak-detection, gas-leak-detection |
| Bathroom plumbing | toilet, bidet, shower, tub pages (scope awaiting your confirmation) |
| Other | backflow-testing, pool-spa-plumbing, ejector pumps, maintenance plans, inspections, commercial pages |
Many of these pages describe how "we" do the work (for example, checking burners or pressure). Those process descriptions are general technical content, not verified James's Plumbing procedures.

## Not done on purpose
No review section, no rating, no license line, no team bios, no project photos of real work. Add them only when real material is supplied.
