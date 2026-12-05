// Internal link graph audit. Run: node --experimental-strip-types --no-warnings scripts/links.mts
import { readFileSync, writeFileSync } from "node:fs";
import { allPaths, SERVICES, SOFTENER, COMMERCIAL, CITIES, RESOURCES, AREAS_HUB } from "../lib/data/slugs.ts";
import { servicesEmergencyDrainsHeaters as s1 } from "../lib/data/content/services-1.ts";
import { servicesLeaksFixtures as s2 } from "../lib/data/content/services-2.ts";
import { servicesRest as s3 } from "../lib/data/content/services-3.ts";
import { softenerPages, commercialHub, commercialPages } from "../lib/data/content/softener-commercial.ts";
import { keller, cities } from "../lib/data/content/cities.ts";
import { postsSoftenersCosts as p1 } from "../lib/data/content/posts-1.ts";
import { postsConditionsDecisions as p2 } from "../lib/data/content/posts-2.ts";
import { postsNiches as p3 } from "../lib/data/content/posts-3.ts";
import { corePages } from "../lib/data/content/core.ts";
import { SITE } from "../lib/site.ts";

const out = process.argv[2] || "audit-report";
const BRAND = ` | ${SITE.name}`;
type Row = { path: string; kind: string; title: string; absolute: boolean; desc: string; h1: string; blocks: any[]; faqs: any[]; related: string[]; extra: string };
const rows: Row[] = [];
const blocksOf = (x: any): any[] => [...(x.body || []), ...(x.softener ? [{ type: "h2", text: "Plumbing Service in " + x.name + ", TX" }, ...(x.body || []).slice(0, 0), { type: "h2", text: x.softener.heading }, ...x.softener.body] : [])];
const add = (path: string, kind: string, x: any, extra = "") => rows.push({ path, kind, title: x.title, absolute: !!x.absolute, desc: x.metaDescription || x.desc, h1: x.h1 || (kind === "resource" ? x.title : ""), blocks: blocksOf(x), faqs: x.faqs || [], related: x.related || x.neighborSlugs?.map((n: string) => `/service-areas/${n}/`) || [], extra });
for (const s of [...s1, ...s2, ...s3, ...softenerPages]) add(`/services/${s.slug}/`, "service", s);
add("/commercial-plumbing/", "hub", commercialHub);
for (const s of commercialPages) add(`/commercial-plumbing/${s.slug}/`, "commercial", s);
add("/keller-tx-plumber/", "location", keller);
for (const c of cities) add(`/service-areas/${c.slug}/`, "location", c);
for (const r of [...p1, ...p2, ...p3]) add(`/resources/${r.slug}/`, "resource", r, r.publishDate ? "dated" : "");
const coreMap: Record<string, string> = { pricing: "/pricing/", "financing-and-specials": "/financing-and-specials/", "privacy-policy": "/privacy-policy/", terms: "/terms/", "our-team": "/about/our-team/", projects: "/projects/" };
for (const [k, p] of Object.entries(coreMap)) add(p, "core", corePages[k]);
// static pages: parse the page file
const fromFile = (path: string, file: string, kind: string) => {
  const t = readFileSync(file, "utf8");
  const g = (re: RegExp) => (t.match(re) || [])[1] || "";
  const title = g(/const title\s*=\s*[`"]([^`"]+)[`"]/).replace("${SITE.name}", SITE.name);
  const desc = g(/const description\s*=\s*"([^"]+)"/);
  const h1 = g(/h1="([^"]+)"/) || g(/<h1[^>]*>([^<{]+)/) || (g(/h1=\{`([^`]+)`\}/).replace("${SITE.name}", SITE.name));
  const abs = /absolute/.test(t.slice(0, t.indexOf("export default")));
  const links = [...t.matchAll(/(?:href|Link href)=["{`]+(\/[a-z0-9\-\/]*)/g)].map((m) => ({ type: "p", text: `[x](${m[1]})` }));
  rows.push({ path, kind, title: title.replace(BRAND, ""), absolute: abs, desc, h1, blocks: links, faqs: [], related: [], extra: "static" });
};
fromFile("/", "../app/page.tsx".replace("../", ""), "home");
fromFile("/about/", "app/about/page.tsx", "core");
fromFile("/contact/", "app/contact/page.tsx", "core");
const known = new Set(rows.map((r) => r.path));
const missing: string[] = allPaths().filter((p) => !known.has(p));
for (const p of missing) rows.push({ path: p, kind: "hub", title: "", absolute: false, desc: "", h1: "", blocks: [], faqs: [], related: [], extra: "hub" });

// hub pages: parse titles from file when blank
const hubFile: Record<string, string> = { "/services/": "app/services/page.tsx", "/service-areas/": "app/service-areas/page.tsx", "/resources/": "app/resources/page.tsx", "/sitemap/": "app/sitemap/page.tsx", "/projects/": "" };
for (const r of rows) if (r.extra === "hub" && hubFile[r.path]) {
  const t = readFileSync(hubFile[r.path], "utf8");
  const m = t.match(/pageMeta\(\s*"([^"]+)",\s*"([^"]+)"/);
  const h = t.match(/<h1[^>]*>([^<{]+)/) || t.match(/h1="([^"]+)"/);
  if (m) { r.title = m[1]; r.desc = m[2]; }
  if (h) r.h1 = h[1];
}

const all = new Set(allPaths());
const body = (r: Row) => [...r.blocks.map((b: any) => b.text || (b.items ? b.items.join(" ") : "") || (b.rows ? b.rows.flat().join(" ") : "")), ...r.faqs.map((f: any) => f.a)].join(" ");
const ctx: Record<string, { to: string; anchor: string }[]> = {};
for (const r of rows) ctx[r.path] = [...body(r).matchAll(/\[([^\]]+)\]\((\/[^)#]*)\)/g)].map((m) => ({ anchor: m[1], to: m[2] }));
const inb: Record<string, string[]> = {}; const broken: string[] = []; const anchors: Record<string, Record<string, number>> = {};
for (const [from, ls] of Object.entries(ctx)) for (const l of ls) {
  if (!all.has(l.to)) broken.push(`${from} -> ${l.to}`);
  (inb[l.to] ||= []).push(from);
  (anchors[l.to] ||= {})[l.anchor.toLowerCase()] = ((anchors[l.to] ||= {})[l.anchor.toLowerCase()] || 0) + 1;
}
const lines: string[] = [];
lines.push(`# Internal link audit (contextual body and FAQ links)\n`);
lines.push(`Broken contextual links: ${broken.length}${broken.length ? "\n" + broken.join("\n") : ""}\n`);
const lowOut = rows.filter((r) => !["hub"].includes(r.kind) && new Set(ctx[r.path].map((l) => l.to)).size < 3).map((r) => `${r.path} (${new Set(ctx[r.path].map((l) => l.to)).size})`);
const lowIn = [...all].filter((p) => (inb[p] || []).filter((x) => x !== p).length < 2).map((p) => `${p} (${(inb[p] || []).length})`);
lines.push(`Pages with fewer than 3 distinct contextual outbound links: ${lowOut.length}\n${lowOut.join("\n")}\n`);
lines.push(`Pages with fewer than 2 contextual inbound links: ${lowIn.length}\n${lowIn.join("\n")}\n`);
const over = Object.entries(anchors).flatMap(([to, a]) => Object.entries(a).filter(([, n]) => n >= 6).map(([a2, n]) => `${to} "${a2}" x${n}`));
lines.push(`Anchors repeated 6+ times to one destination: ${over.length}\n${over.join("\n")}\n`);
const generic = Object.values(ctx).flat().filter((l) => /^(click here|here|learn more|read more)$/i.test(l.anchor)).length;
lines.push(`Generic anchors: ${generic}`);
const top = Object.entries(inb).sort((a, b) => b[1].length - a[1].length).slice(0, 12).map(([p, f]) => `${p} ${f.length}`);
lines.push(`\nTop inbound: ${top.join(" | ")}`);
writeFileSync(out + ".md", lines.join("\n"));
console.log(lines.join("\n").slice(0, 6000));
