# Image optimization report

## Inventory
| Image | Where | Type | Action |
|---|---|---|---|
| /brand/joeys-van.jpg (1400x788) | Home, About | Client brand artwork (design render, not verified as a real photo of the van) | "Licensed & Insured" badge removed from the artwork (original not shipped). Alt now says "van design". Served through next/image (AVIF/WebP, srcset, sizes). |
| /brand/og-joeys-plumbing.jpg (1200x630) | Social share image, all pages | Rebuilt from the cleaned van art | Old version had the license badge and an old tagline "Fast. Reliable. Done Right." Both gone. 207 KB, progressive JPEG. |
| /brand/joeys-logo.png (900x338) | Header, footer | Logo | Kept (transparent PNG needed). width/height set, no layout shift. Added to business schema as logo. |
| /brand/hero-plumber.jpg (1392x654) | Home hero | Client mockup crop | Kept, priority loaded (LCP). |
| 15 Pexels stock photos (lib/data/images.ts) | Page heroes, service cards | Generic stock, never presented as James's work | Hero images stay alt="" (decorative, next to the H1) with priority loading. Service card thumbnails changed to alt="" because the card heading already names the service (removes repeated identical alt text). |

## Open Graph and social
- Every page: og:title, og:description, og:url, og:site_name, og:locale, og:image (1200x630 with alt), twitter summary_large_image.
- Guides now use og:type article with published and modified time.
- Business schema now has image and logo (ImageObject).

## Claims removed
No licensed, insured, bonded, rated or years-of-experience claims remain in page text. The validator now fails the build check if any come back. The one remaining one was baked into the van image and is now removed.

## Not done, and why
- Filenames: brand files already have descriptive names. Stock photos load from Pexels by ID, so there is nothing to rename. Recommend downloading the 15 stock photos and hosting them locally (no dependency on Pexels).
- No image sitemap: the site has few unique images, and stock photos are not worth indexing. Not needed.
- Real photos of James's work, team and van are needed. Stock photos cannot be described as the company's work.
- Please confirm the van artwork is a real wrap or an approved design, and whether the "24/7 Emergency Service" text on it is correct.

## Verification
Checked: all /brand files referenced in code exist; validate.mts 0 errors; audit.mts 138/138; syntax check 0 errors; rebuilt OG image viewed. Not tested (no network, not built): Lighthouse, PageSpeed, real LCP/CLS, Search Console, Schema validator.
