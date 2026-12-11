# Second-Stage Competitor Re-Audit (Dec 4, 2026)

## Data used
Your KeyScope exports: "plumber in keller tx" (11 competitors analyzed, 4 map-pack) and "water softener in keller tx" (7 analyzed, 3 map-pack, no websites), plus the PAA list and the "water softener in keller tx" SERP page. Live page fetching of competitor sites was NOT done: the workspace shell has no network, and the exports already contain their services, areas, strength and gap lists. No competitor text was copied.

## Gaps the data showed, and what was done
| Competitor gap (from your data) | Action taken |
|---|---|
| 10/10 lack concise direct answers | Direct answer (20-60 words) opens the new/expanded softener pages and PAA questions |
| 8/10 lack question-style headings | Question H2s added (cost in Texas, 2,000 sq ft, downsides, near me, 24 hour) |
| 7/7 softener competitors lack data points | USGS hardness classes table + gpg conversion; EPA household-use figure in sizing guide (both cited) |
| 9/10 lack freshness signals | Already in place (visible reviewed date + dateModified) |
| PAA: "downside of a water softener?" | New guide /resources/water-softener-downsides/ |
| PAA: cost in Texas / 2,000 sq ft house | New sections + FAQs on cost guide, sizing guide, install page |
| Keyword set: near me, 24 hour, best/cheap | Homepage FAQs (near me, 24 hour, how to choose); find-a-plumber guide sections. No "best/cheapest" claims made |
| Competitors cover drain cleaning, water heaters, leak detection | 12 thin service pages expanded with how-it-works tables, causes and decision guidance |
| Entity/sameAs, GBP link | Already wired in `lib/site.ts` (empty until you add real URLs) |

## Sources cited on the site
USGS Water Science School (hardness classes); City of Keller Water Quality Reports page; EPA WaterSense (household use of 300+ gallons/day).

## Pages changed
Cost, sizing and hard-water guides (edited); water-softener-downsides (new); water softener installation page (section, 3 FAQs, link); drain-cleaning, water-heater-replacement, water-heater-leaking, sewer-line-repair, tankless-water-heaters, tankless-descaling, faucet-repair-installation, toilet-repair, low-water-pressure, water-hammer-fix, repiping, garbage-disposal (expanded); homepage (3 FAQs, Local link); Keller page (links to all 15 city guides); find-a-good-plumber guide; llms.txt.
Also fixed: llms.txt key-page URLs were missing the /services/ prefix.

## Keyword ownership (unchanged structure)
Homepage: plumber in Keller TX. /keller-tx-plumber/: local entity page. Softener install: "water softener installation/in Keller". Cost guide: cost/Texas/sq ft. Sizing guide: size/capacity. Downsides guide: pros-and-cons intent. Hard-water guide: hardness/USGS/test.

## Checks run
validate 0 errors / 0 warnings (139 paths); audit 139/139; syntax 0 errors; risk script ran; no "licen" text on site. NOT run: next build, Lighthouse, schema validator, browser check.

## Not done / needs your decision
- ~63 service pages still average 300-350 words. I expanded 12; the rest need your confirmation of what James's actually does before deeper content.
- Unsourced dollar ranges remain in cost guides (pricing, 3-hour, slab leak, water heater, sewer, softener). They are labeled "not quotes" and came from approved copy. Verify or remove.
- Competitors beat us on: reviews (900-1,100 vs none), domain age, page count, and GBP presence. Content cannot close that; reviews and a complete Google Business Profile can.
- 28 pages still have fewer than 2 in-body inbound links (mostly city pages, linked from the hub and footer).
- Unconfirmed service groups (BUSINESS-VERIFICATION-REQUIRED.md) still need your yes/no.

## Update: checklist pass (Dec 5)
- FAQ questions now render as H3 headings (question-style headings on every page with FAQs).
- Every non-approved service page gets: a question H2 with a 20-60 word answer plus an ordered step-by-step list (by service group), a "What do the numbers say?" block with a verified data point and cited source, a visible "By James's Plumbing · Last reviewed" line, and WebPage dateModified/author schema. City pages and the homepage get the byline and dates; the homepage gets the data block.
- FAQ answers under 20 words are lengthened at build time with a relevant internal link (service, commercial, city, guide pages).
- Verified sources used: EPA (leaks, outdoor use, toilets, sewer overflows), U.S. DOE (water heating 18%), USGS, City of Keller, Railroad Commission of Texas.
- Owner-approved (locked) pages are untouched. NOTE: my earlier edits to the raw water-softener-installation entry in softener-commercial.ts are not live, because the approved version replaces it. The downsides guide is linked from the cost, sizing and hard-water guides instead.
- Batch 2: 15 more service pages expanded (heat pump, recirculating pump, sump, ejector, well pump, kitchen/bathroom remodel, new construction, outdoor gas, outdoor kitchen, backflow, pool/spa, frozen pipes, water damage, yard drainage).
- Not code-fixable: HTTPS (Vercel provides it), social/sameAs links (need your real URLs), reviews/rating (none exist), hreflang (single-language site, not needed).
