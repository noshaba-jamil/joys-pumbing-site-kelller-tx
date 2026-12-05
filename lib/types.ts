export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id?: string } // id optional: becomes the anchor id
  | { type: "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string } // visible amber "before publishing" callout — use very sparingly
  | { type: "citation"; text: string; url: string; source: string }; // outbound reference to an authoritative source

// Inline text in p / list items / table cells / faqs may contain:
//   [label](/internal-path/)   internal link (path must exist in lib/data/slugs.ts)
//   **bold**

export type FAQItem = { q: string; a: string };

// Service pages, softener cluster pages and commercial pages all use this shape.
export type ServicePage = {
  slug: string; // last URL segment only, e.g. "drain-cleaning"
  group: string; // menu group, e.g. "Drains & Sewer"
  navLabel: string;
  title: string; // SEO <title>, <= 60 chars, WITHOUT the brand suffix (template adds it)
  metaDescription: string; // 140-160 chars
  h1: string;
  intro: string; // 1-2 sentence hero subhead
  body: ContentBlock[];
  faqs: FAQItem[];
  related: string[]; // full paths with leading+trailing slash, e.g. "/services/hydro-jetting/"
  ctaLabel: string;
  locked?: boolean; // owner-approved copy page: hides auto-generated city chips / promo boxes that add unapproved claims
};

export type LocationPage = {
  slug: string; // e.g. "southlake-tx" (Keller uses "keller-tx-plumber")
  name: string; // "Southlake"
  h1: string; // "Plumber in Southlake, TX"
  title: string; // SEO title without brand suffix
  metaDescription: string;
  intro: string; // hero subhead: where it is relative to Keller, why local service matters
  body: ContentBlock[]; // plumbing in this city: housing, soil, common calls — unique per city
  softener: { heading: string; body: ContentBlock[] }; // unique water-softener section with local detail
  neighborSlugs: string[]; // other city slugs (from the 15) that border/are near
  faqs: FAQItem[];
};

export type ResourcePost = {
  slug: string;
  category: string; // "Water Softeners" | "Costs" | "Keller & North Texas" | "Decision Guides" | "Small Niches"
  title: string;
  metaDescription: string;
  excerpt: string;
  publishDate: string; // "2026-11-27"
  body: ContentBlock[];
  faqs?: FAQItem[];
  related: string[]; // full paths
};

// Simple standalone pages (pricing, financing, privacy, terms, team, reviews, projects)
export type PlainPage = {
  title: string; // SEO title without brand suffix
  metaDescription: string;
  h1: string;
  intro: string;
  body: ContentBlock[];
  faqs?: FAQItem[];
  related?: string[];
};
