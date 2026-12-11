# James's Plumbing: SEO / AEO / GEO / LLMO audit report
Domain: https://plumberkellerjp.com · Audited from the project source (nothing was built or run in a browser; no network available).

## Headline result (scripts/audit.mts, 16 checks per URL)
| | Before (previous zip) | After |
|---|---|---|
| URLs audited | 139 | 137 (Careers and the licenses guide removed) |
| URLs passing every check | 104 | 138 |
| Failed checks | 39 | 0 |

Per-URL PASS/FAIL detail: `seo-reports/before.md|csv` and `seo-reports/after.md|csv`.
Checks per URL: title present / ≤65 rendered chars / unique, description 120–165 / unique, one H1 / unique, Keller or TX signal, no placeholder or unverified claims, internal links out, inbound links (no orphans), 250+ words incl. FAQs, 2+ H2s, FAQs, no duplicate FAQ questions, resource publish dates.

## Changed
- Careers page removed (route, slug registry, footer, home directory, validator). Page count 138.
- Placeholder text removed: "Team bios and license numbers will be added…", FAQ "License details will be listed once confirmed", Projects "write-ups will live", and template notes on Privacy/Terms.
- Pricing page rewritten: local North Texas ranges for ~60 services in 8 tables, quick-answer paragraph, "last reviewed November 2026" note, 8 AEO FAQs, TSBPE citation, hedged as general market ranges, not James's quotes. Consistent with the cost guides.
- Domain set to plumberkellerjp.com (canonicals, OG URLs, sitemap, robots).
- 24/7 service enabled per owner confirmation: announcement bar, hours on Contact, LocalBusiness opening hours (all days 00:00–23:59), home hero chip, Emergency Plumber page.
- Titles: rendered titles over 65 chars (25 pages) or already containing the brand no longer get a second " | James's Plumbing" suffix.
- Open Graph and Twitter: default 1200×630 image (logo + van), `summary_large_image`.
- Headings: footer h3 → p, sidebar and related-links headings → h2, location pages get a proper H2 for the main section.
- 6 duplicate FAQ questions made page-specific.
- Mobile/desktop hero: chips in a 2-column grid on phones without dividers, stat card stacks icon over text on phones, hero photo crop adjusted.

## Unresolved / needs external action
- **License details removed site-wide at the owner's request** (footer line, Our Team verification section, advice in guides, and the irrigation-vs-plumbing-licenses guide). Note: Texas advertising rules may expect the master plumber's license number on plumbing websites; confirm with the owner/TSBPE.
- Insurance, warranty, free-estimate and years-in-business claims are not published (not confirmed).
- Opening hours schema reflects the owner's 24/7 statement only.
- Not done: image filename renaming, BlogPosting/Organization schema expansion, ZIP-code/county copy, expanding ~12 key pages to 1,000+ words (needs owner facts, no filler added).
- External: submit sitemap in Search Console and Bing; Rich Results Test and Schema Validator; PageSpeed/Core Web Vitals on the live site; Google Business Profile consistency; set RESEND_API_KEY for the contact form.
- The before/after audit measures source content and metadata logic, not rendered HTML or performance.

## Approved-copy update (Dec 2026)
Applied as written: Homepage, Page 2 (softener installation), Page 3 (softener repair), Page 4 (water heater repair), Page 5 (slab leak repair), Page 6 (pipe leak repair, new URL /services/pipe-leak-repair/), Page 9 (emergency plumber). Source file: `lib/data/content/approved.ts` (homepage copy lives in `app/page.tsx`).
Left out on purpose: all license / Responsible Master Plumber lines, the Google rating and review links, the "What Customers Say" section, every [VERIFY]/[FILL IN] note and all working notes. No testimonials exist anywhere on the site.
Small edits to the supplied copy: Page 5 got one sentence linking "pipe leak repair" (the link map required it); duplicate FAQ questions on Pages 3 to 6 were made page-specific ("Can I call about … after normal business hours?"); the TDLR source name in Page 5 became "a Texas state technical bulletin".
Site-wide consistency: regular hours Mon-Fri 8-5 with emergency plumbing 24/7 (no "open 24/7", no opening hours in schema); hero chips and stat card show only confirmed facts; approved pages hide the auto-generated city chips and promo boxes.

## Conflicts with the developer brief that need an owner decision
- Brief says service area is Keller only. The site still has 15 nearby-city pages, city menus and city chips from the earlier approved structure.
- Brief says do not publish plumberkellerjp@gmail.com until the spelling is confirmed. It is still shown (supplied earlier by the owner).
- Brief says no Contact link until the form is tested. The request form exists but needs RESEND_API_KEY and a live test.
- Free estimates: stated on Home, Page 2 and Page 6 only, as written in the approved copy.
- The van photo has "Licensed & Insured" printed on it; replace it with a clean photo.
