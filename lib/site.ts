// Single source of truth for business info (NAP).
// Every component/page must import from here — never hardcode NAP elsewhere.

export const SITE = {
  legalName: "Joeys Plumbing Service, LLC",
  name: "James's Plumbing",
  // Confirmed production domain.
  domain: "plumberkellerjp.com",
  url: "https://plumberkellerjp.com",
  phoneDisplay: "(817) 751-7374",
  phoneTel: "+18177517374",
  email: "plumberkellerjp@gmail.com",
  addressLine1: "132 Frank Ln",
  addressCity: "Keller",
  addressState: "TX",
  addressZip: "76248",
  // Emergency plumbing is available 24/7 (owner confirmed). Regular hours are Mon-Fri 8-5. Never describe the business or all services as "open 24/7"; no opening hours in schema.
  is24_7: true,
  hoursLabel: "Regular appointments Monday to Friday, 8 a.m. to 5 p.m. Emergency plumbing is available 24/7, including weekends and holidays.",
  // Content freshness date shown on guides and used as schema dateModified.
  lastReviewed: "2026-12-02",
  lastReviewedLabel: "December 2, 2026",
  // Real profile URLs only (Facebook, Instagram, etc.). Leave empty until the owner supplies them.
  // Add real profile URLs below (leave "" until you have them). Anything non-empty is shown in the footer
  // and added to the business schema sameAs automatically.
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
    x: "",
    linkedin: "",
    nextdoor: "",
    yelp: "",
    angi: "",
    bbb: "",
    tiktok: "",
  },
  tagline: "Fixing Problems. Delivering Peace of Mind.",
  quotePath: "/contact/",
} as const;

export const fullAddress = `${SITE.addressLine1}, ${SITE.addressCity}, ${SITE.addressState} ${SITE.addressZip}`;

// Non-empty social/profile URLs, in a stable order. Used for footer links and schema sameAs.
export const socialLinks: { key: string; label: string; url: string }[] = (
  [
    ["facebook", "Facebook"],
    ["instagram", "Instagram"],
    ["youtube", "YouTube"],
    ["x", "X"],
    ["linkedin", "LinkedIn"],
    ["nextdoor", "Nextdoor"],
    ["yelp", "Yelp"],
    ["angi", "Angi"],
    ["bbb", "BBB"],
    ["tiktok", "TikTok"],
  ] as const
)
  .map(([key, label]) => ({ key, label, url: SITE.social[key].trim() }))
  .filter((x) => /^https:\/\//.test(x.url));
