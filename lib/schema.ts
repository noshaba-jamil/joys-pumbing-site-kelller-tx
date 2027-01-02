import { SITE, socialLinks } from "@/lib/site";
import { updatedOn } from "@/lib/data/updated";
import type { ServicePage, LocationPage, FAQItem, ResourcePost } from "@/lib/types";

export const IDS = { business: `${SITE.url}/#business`, website: `${SITE.url}/#website` };
export const OG_IMAGE = "/brand/og-joeys-plumbing.jpg";
export const abs = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;

// Owner-confirmed service area: Keller plus 15 nearby cities.
const SERVICE_CITIES = ["Keller", "Southlake", "Colleyville", "Roanoke", "Westlake", "Watauga", "Haslet", "Saginaw", "Trophy Club", "North Richland Hills", "Haltom City", "Fort Worth Alliance", "Grapevine", "Flower Mound", "Hurst", "Bedford"];

export function businessSchema() {
  return {
    "@type": "Plumber",
    "@id": IDS.business,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    description: "Water softener installation and full-service residential and commercial plumbing in Keller, TX and nearby cities.",
    image: abs(OG_IMAGE),
    logo: { "@type": "ImageObject", url: abs("/brand/joeys-logo.png"), width: 900, height: 338 },
    telephone: SITE.phoneTel,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.addressLine1,
      addressLocality: SITE.addressCity,
      addressRegion: SITE.addressState,
      postalCode: SITE.addressZip,
      addressCountry: "US",
    },
    ...(socialLinks.length > 0 ? { sameAs: socialLinks.map((x) => x.url) } : {}),
    areaServed: SERVICE_CITIES.map((city) => ({ "@type": "Place", name: `${city}, TX` })),
    contactPoint: { "@type": "ContactPoint", telephone: SITE.phoneTel, email: SITE.email, contactType: "customer service" },
  };
}

export function websiteSchema() {
  return { "@type": "WebSite", "@id": IDS.website, url: SITE.url, name: SITE.name, publisher: { "@id": IDS.business } };
}

export function rootSchemaGraph() {
  return { "@context": "https://schema.org", "@graph": [businessSchema(), websiteSchema()] };
}

export function breadcrumbSchema(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: abs(item.href) } : {}),
    })),
  };
}

export function faqPageSchema(items: FAQItem[]) {
  const strip = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: strip(f.a) } })),
  };
}

// Visible author and freshness signals for service and location pages (mirrors the byline shown on the page).
export function pageFreshnessSchema(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url: abs(path),
    ...(updatedOn[path] ? { dateModified: updatedOn[path] } : {}),
    author: { "@id": IDS.business },
    publisher: { "@id": IDS.business },
    isPartOf: { "@id": IDS.website },
  };
}

export function servicePageSchema(service: ServicePage, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.navLabel,
    name: service.h1,
    description: service.intro,
    url: abs(path),
    provider: { "@id": IDS.business },
    areaServed: { "@type": "City", name: "Keller, TX" },
  };
}

export function locationWebPageSchema(location: LocationPage, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: location.h1,
    description: location.metaDescription,
    url: abs(path),
    about: { "@id": IDS.business },
    isPartOf: { "@id": IDS.website },
  };
}

export function simplePageSchema(type: "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage", path: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url: abs(path),
    ...(updatedOn[path] ? { dateModified: updatedOn[path] } : {}),
    about: { "@id": IDS.business },
    isPartOf: { "@id": IDS.website },
  };
}

export function articleSchema(post: ResourcePost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    url: abs(`/resources/${post.slug}/`),
    datePublished: post.publishDate,
    dateModified: updatedOn[`/resources/${post.slug}/`] ?? post.publishDate,
    author: { "@id": IDS.business },
    publisher: { "@id": IDS.business },
    isPartOf: { "@id": IDS.website },
    mainEntityOfPage: abs(`/resources/${post.slug}/`),
  };
}

export function socialMeta(title: string, description: string, path: string, article?: { published: string; modified: string }) {
  const url = abs(path);
  return {
    openGraph: { title, description, url, siteName: SITE.name, locale: "en_US", type: (article ? "article" : "website") as "article" | "website", ...(article ? { publishedTime: article.published, modifiedTime: article.modified } : {}), images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "James's Plumbing van design with mascot, phone number and service icons" }] },
    twitter: { card: "summary_large_image" as const, title, description, images: [OG_IMAGE] },
  };
}

// Metadata helper used by every route: canonical + OG + twitter.
export function pageMeta(title: string, description: string, path: string, article?: { published: string; modified: string }) {
  // Keep rendered <title> within ~60 chars: drop the brand suffix when it would overflow or is already present.
  const brand = ` | ${SITE.name}`;
  const full = title.includes(SITE.name) ? title : title + brand;
  return {
    title: full.length > 60 || title.includes(SITE.name) ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...socialMeta(full.length > 60 ? title : full, description, path, article),
  };
}