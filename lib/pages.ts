// Central registry: assembles every content file and exposes lookups used by routes, nav, sitemap and schema.
import type { ServicePage, LocationPage, ResourcePost, PlainPage } from "@/lib/types";
import { SERVICES, SOFTENER, COMMERCIAL, CITIES, RESOURCES } from "@/lib/data/slugs";
import { servicesEmergencyDrainsHeaters } from "@/lib/data/content/services-1";
import { servicesLeaksFixtures } from "@/lib/data/content/services-2";
import { servicesRest } from "@/lib/data/content/services-3";
import { softenerPages, commercialHub, commercialPages } from "@/lib/data/content/softener-commercial";
import { keller, cities } from "@/lib/data/content/cities";
import { postsSoftenersCosts } from "@/lib/data/content/posts-1";
import { postsConditionsDecisions } from "@/lib/data/content/posts-2";
import { postsNiches } from "@/lib/data/content/posts-3";
import { corePages } from "@/lib/data/content/core";
import { enrichFaqs, cityRelated } from "@/lib/data/enrich";

export { keller, cities, commercialHub, corePages };

const otherServices: ServicePage[] = [...servicesEmergencyDrainsHeaters, ...servicesLeaksFixtures, ...servicesRest];

// Order follows lib/data/slugs.ts so menus are stable.
const byOrder = <T extends { slug: string }>(list: T[], order: string[]) =>
  order.map((slug) => list.find((x) => x.slug === slug)).filter(Boolean) as T[];
const slugOf = (p: string) => p.split("/").filter(Boolean).pop() as string;

export const softener: ServicePage[] = byOrder(softenerPages, SOFTENER.map((p) => slugOf(p.path)));
export const services: ServicePage[] = byOrder(otherServices, SERVICES.map((p) => slugOf(p.path)));
export const commercial: ServicePage[] = byOrder(commercialPages, COMMERCIAL.map((p) => slugOf(p.path)));
export const locations: LocationPage[] = byOrder(cities, CITIES.map((p) => slugOf(p.path)));
export const resources: ResourcePost[] = byOrder(
  [...postsSoftenersCosts, ...postsConditionsDecisions, ...postsNiches],
  RESOURCES.map((p) => slugOf(p.path))
);

export const servicePath = (s: ServicePage) => `/services/${s.slug}/`;
export const commercialPath = (s: ServicePage) => `/commercial-plumbing/${s.slug}/`;
// The old Keller page redirects to the homepage (next.config.mjs), so Keller links go straight to "/".
export const locationPath = (l: LocationPage) => (l.slug === keller.slug ? "/" : `/service-areas/${l.slug}/`);
export const resourcePath = (r: ResourcePost) => `/resources/${r.slug}/`;

export const allServicePages = [...softener, ...services];
export const findService = (slug: string) => allServicePages.find((s) => s.slug === slug);
export const findCommercial = (slug: string) => commercial.find((s) => s.slug === slug);
export const findLocation = (slug: string) => locations.find((l) => l.slug === slug);
export const findResource = (slug: string) => resources.find((r) => r.slug === slug);

export const resourceCategories = ["Water Softeners", "Costs", "Keller & North Texas", "Decision Guides", "Small Niches"];

// path -> display info, used to render "related" links for any page type
export type PageInfo = { path: string; label: string; blurb: string; kind: "service" | "commercial" | "location" | "resource" };
export const pageIndex: Record<string, PageInfo> = {};
for (const s of allServicePages) pageIndex[servicePath(s)] = { path: servicePath(s), label: s.navLabel, blurb: s.intro, kind: "service" };
for (const s of commercial) pageIndex[commercialPath(s)] = { path: commercialPath(s), label: s.navLabel, blurb: s.intro, kind: "commercial" };
pageIndex["/commercial-plumbing/"] = { path: "/commercial-plumbing/", label: "Commercial Plumbing", blurb: commercialHub.intro, kind: "commercial" };
for (const l of locations) pageIndex[locationPath(l)] = { path: locationPath(l), label: l.name, blurb: l.intro, kind: "location" };
for (const r of resources) pageIndex[resourcePath(r)] = { path: resourcePath(r), label: r.title, blurb: r.excerpt, kind: "resource" };

export const getInfo = (path: string) => pageIndex[path];

// Lengthen short FAQ answers with a useful related link (skips owner-approved locked pages).
for (const s of [...allServicePages, ...commercial]) {
  if (!s.locked) s.faqs = enrichFaqs(s.faqs, s.related, s.slug, (p) => pageIndex[p]?.label);
}
for (const l of [keller, ...locations]) l.faqs = enrichFaqs(l.faqs, cityRelated, locationPath(l), (p) => pageIndex[p]?.label);
for (const r of resources) if (r.faqs) r.faqs = enrichFaqs(r.faqs, r.related, r.slug, (p) => pageIndex[p]?.label);

// ---- Menu structure: 10 groups in the Services mega menu ----
export type MenuLink = { path: string; label: string };
const g = (...groups: string[]): MenuLink[] =>
  services.filter((s) => groups.includes(s.group)).map((s) => ({ path: servicePath(s), label: s.navLabel }));

export const servicesMenu: { title: string; links: MenuLink[] }[] = [
  { title: "Emergency", links: g("Emergency") },
  { title: "Drains & Sewer", links: g("Drains & Sewer") },
  { title: "Water Heaters", links: g("Water Heaters") },
  { title: "Leaks & Pipes", links: g("Leaks & Pipes") },
  { title: "Fixtures", links: g("Fixtures & Appliances") },
  { title: "Gas", links: g("Gas") },
  {
    title: "Water Quality",
    links: [...softener.map((s) => ({ path: servicePath(s), label: s.navLabel })), ...g("Water Quality")],
  },
  { title: "Outdoor", links: g("Outdoor") },
  { title: "Remodel & New Build", links: g("Remodel & New Build", "Inspection") },
  {
    title: "Commercial",
    links: [
      { path: "/commercial-plumbing/", label: "Commercial Plumbing" },
      ...commercial.map((s) => ({ path: commercialPath(s), label: s.navLabel })),
      ...g("Customer Types"),
    ],
  },
];

export const softenerMenu: MenuLink[] = [
  ...softener.map((s) => ({ path: servicePath(s), label: s.navLabel })),
  { path: "/commercial-plumbing/commercial-water-softeners/", label: "Commercial Water Softeners" },
];

export function plain(key: string): PlainPage {
  const p = corePages[key];
  if (!p) throw new Error(`Missing core page: ${key}`);
  return p;
}
