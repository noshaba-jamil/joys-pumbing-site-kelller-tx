// Run: node --experimental-strip-types --no-warnings scripts/validate.mts
import { allPaths, SERVICES, SOFTENER, COMMERCIAL, CITIES, RESOURCES } from "../lib/data/slugs.ts";
import { servicesEmergencyDrainsHeaters as s1 } from "../lib/data/content/services-1.ts";
import { servicesLeaksFixtures as s2 } from "../lib/data/content/services-2.ts";
import { servicesRest as s3 } from "../lib/data/content/services-3.ts";
import { softenerPages, commercialHub, commercialPages } from "../lib/data/content/softener-commercial.ts";
import { keller, cities } from "../lib/data/content/cities.ts";
import { cityWater } from "../lib/data/content/city-water.ts";
import { postsSoftenersCosts as p1 } from "../lib/data/content/posts-1.ts";
import { postsConditionsDecisions as p2 } from "../lib/data/content/posts-2.ts";
import { postsNiches as p3 } from "../lib/data/content/posts-3.ts";
import { corePages } from "../lib/data/content/core.ts";

const valid = new Set(allPaths());
const errs: string[] = [];
const warn: string[] = [];
const slugOf = (p: string) => p.split("/").filter(Boolean).pop()!;
const check = (cond: boolean, msg: string) => { if (!cond) errs.push(msg); };

// 1. slug coverage
const cover = (name: string, have: string[], want: string[]) => {
  for (const w of want) check(have.includes(w), `${name}: missing ${w}`);
  for (const h of have) check(want.includes(h), `${name}: unexpected ${h}`);
  check(new Set(have).size === have.length, `${name}: duplicate slugs`);
};
cover("services", [...s1, ...s2, ...s3].map((x) => x.slug), SERVICES.map((x) => slugOf(x.path)));
cover("softener", softenerPages.map((x) => x.slug), SOFTENER.map((x) => slugOf(x.path)));
cover("commercial", commercialPages.map((x) => x.slug), COMMERCIAL.map((x) => slugOf(x.path)));
cover("cities", cities.map((x) => x.slug), CITIES.map((x) => slugOf(x.path)));
cover("resources", [...p1, ...p2, ...p3].map((x) => x.slug), RESOURCES.map((x) => slugOf(x.path)));
cover("core", Object.keys(corePages), ["pricing","financing-and-specials","privacy-policy","terms","our-team","projects"]);

// 2. text walk: links, forbidden words, lengths
const forbidden = [/free (hard )?water test/i, /free one/i, /hard-water-test/, /tupelo/i, /mississippi/i, /years of experience/i, /licen[sc]/i, /\binsured\b/i, /\bbonded\b/i, /fully (licensed|insured)/i, /best[- ]rated|top[- ]rated|five[- ]star|5[- ]star/i, /\b(we|our|James's|you'll get|you will get)\b[^.]{0,70}written (estimate|quote)/i, /(contact|use (a|the)) request form/i, /send (us )?a request/i, /throughout our service areas/i, /\baggregateRating\b|\bratingValue\b|\breviewCount\b/, /\b(our|James's|we have)\b[^.]{0,40}\byears\b/i, /same[- ]day (service|repair|appointment|availability)/i, /yourdomain/i];
const walkText = (label: string, t: string) => {
  for (const m of t.matchAll(/\]\(([^)]+)\)/g)) {
    const href = m[1];
    if (/^https?:/.test(href)) continue;
    const p = href.split("#")[0] || "/services/water-softener-installation/";
    check(valid.has(p), `${label}: broken link ${href}`);
  }
  for (const f of forbidden) if (f.test(t)) errs.push(`${label}: forbidden ${f}`);
};
const words = (blocks: any[]) => blocks.reduce((n, b) => n + (b.text ? b.text.split(/\s+/).length : b.items ? b.items.join(" ").split(/\s+/).length : b.rows ? b.rows.flat().join(" ").split(/\s+/).length : 0), 0);
const walkBlocks = (label: string, blocks: any[]) => {
  for (const b of blocks) {
    if (b.text) walkText(label, b.text);
    if (b.items) b.items.forEach((i: string) => walkText(label, i));
    if (b.rows) b.rows.flat().forEach((i: string) => walkText(label, i));
  }
};
const meta = (label: string, title: string, desc: string) => {
  if (title.length > 62) warn.push(`${label}: title ${title.length} chars`);
  if (desc.length > 165 || desc.length < 100) warn.push(`${label}: meta ${desc.length} chars`);
};
const relCheck = (label: string, rel: string[] = []) => rel.forEach((r) => check(valid.has(r), `${label}: bad related ${r}`));

const stats: Record<string, number[]> = {};
const add = (k: string, n: number) => (stats[k] ||= []).push(n);

for (const s of [...s1, ...s2, ...s3, ...softenerPages, commercialHub, ...commercialPages]) {
  const l = `service:${s.slug || "commercial-hub"}`;
  walkBlocks(l, s.body); walkText(l, s.intro); s.faqs.forEach((f) => { walkText(l, f.a); walkText(l, f.q); });
  relCheck(l, s.related); meta(l, s.title, s.metaDescription);
  check(s.faqs.length >= 3, `${l}: <3 faqs`);
  add(s.slug === "water-softener-installation" ? "money" : "service", words(s.body));
  forbidden.forEach((f) => { if (f.test(s.metaDescription + s.title + s.h1)) errs.push(`${l}: forbidden in head`); });
}
for (const c of [keller, ...cities]) {
  const l = `city:${c.slug}`;
  walkBlocks(l, c.body); walkBlocks(l, c.softener.body); walkText(l, c.intro); c.faqs.forEach((f) => walkText(l, f.a));
  walkBlocks(l, cityWater[c.slug] ?? []); check(c === keller || !!cityWater[c.slug], `${l}: no local water section`);
  meta(l, c.title, c.metaDescription);
  c.neighborSlugs.forEach((n) => check(cities.some((x) => x.slug === n), `${l}: bad neighbor ${n}`));
  add("city", words(c.body) + words(c.softener.body));
}
for (const r of [...p1, ...p2, ...p3]) {
  const l = `post:${r.slug}`;
  walkBlocks(l, r.body); (r.faqs || []).forEach((f) => walkText(l, f.a)); relCheck(l, r.related); meta(l, r.title, r.metaDescription);
  add("post", words(r.body));
}
for (const [k, p] of Object.entries(corePages)) {
  const l = `core:${k}`;
  walkBlocks(l, p.body); relCheck(l, p.related); meta(l, p.title, p.metaDescription); add("core", words(p.body));
}

// duplicate-paragraph check across pages
const seen = new Map<string, string>();
for (const s of [...s1, ...s2, ...s3, ...softenerPages, ...commercialPages]) for (const b of s.body) if (b.type === "p" && b.text.length > 120) {
  const prev = seen.get(b.text); if (prev) warn.push(`duplicate paragraph on ${s.slug} and ${prev}`); else seen.set(b.text, s.slug);
}

console.log("paths", valid.size);
for (const [k, v] of Object.entries(stats)) console.log(k, "n=" + v.length, "min", Math.min(...v), "avg", Math.round(v.reduce((a, b) => a + b, 0) / v.length), "max", Math.max(...v));
console.log("WARNINGS", warn.length); warn.slice(0, 40).forEach((w) => console.log(" ", w));
console.log("ERRORS", errs.length); errs.slice(0, 60).forEach((e) => console.log(" ", e));
