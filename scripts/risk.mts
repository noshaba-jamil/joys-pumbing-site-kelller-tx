// Architecture and risk audit (doorway, cannibalization, duplication). Run: node --experimental-strip-types --no-warnings scripts/risk.mts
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

const T = (b: any) => b.text || (b.items ? b.items.join(" ") : "") || (b.rows ? b.rows.flat().join(" ") : "");
const paras = (r: Row) => [...r.blocks.filter((b: any) => ["p", "list", "note"].includes(b.type)).map(T), ...r.faqs.map((f: any) => f.a)].map((s: string) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "").trim()).filter((s: string) => s.length > 40);
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
const shingles = (s: string, k = 6) => { const w = words(s); const o = new Set<string>(); for (let i = 0; i + k <= w.length; i++) o.add(w.slice(i, i + k).join(" ")); return o; };
const wc = (r: Row) => words(paras(r).join(" ")).length;
const rep: string[] = [];
// 1. Location similarity
const locs = rows.filter((r) => r.kind === "location");
const sh = new Map(locs.map((r) => [r.path, shingles(paras(r).join(" "))]));
let pairs: [string, string, number][] = [];
for (let i = 0; i < locs.length; i++) for (let j = i + 1; j < locs.length; j++) { const a = sh.get(locs[i].path)!, b = sh.get(locs[j].path)!; let inter = 0; a.forEach((x) => b.has(x) && inter++); pairs.push([locs[i].path, locs[j].path, inter / Math.min(a.size, b.size)]); }
pairs.sort((a, b) => b[2] - a[2]);
rep.push("## Location pages: shared 6-word shingles (share of the smaller page)");
rep.push(`Pairs: ${pairs.length}; max ${(pairs[0][2] * 100).toFixed(1)}%; mean ${(pairs.reduce((s, p) => s + p[2], 0) / pairs.length * 100).toFixed(1)}%`);
pairs.slice(0, 8).forEach((p) => rep.push(`${p[0]} vs ${p[1]}: ${(p[2] * 100).toFixed(1)}%`));
const uniq = locs.map((r) => { const mine = sh.get(r.path)!; let shared = 0; mine.forEach((x) => { for (const o of locs) if (o.path !== r.path && sh.get(o.path)!.has(x)) { shared++; break; } }); return `${r.path} words=${wc(r)} sharedWithOthers=${(shared / mine.size * 100).toFixed(0)}%`; });
rep.push("\nPer city: words, share of text found on another city page"); rep.push(...uniq);
// 2. Duplicate paragraphs across URLs
const seen = new Map<string, string[]>();
for (const r of rows) for (const p of new Set(paras(r))) (seen.get(p) || seen.set(p, []).get(p)!).push(r.path);
const dup = [...seen.entries()].filter(([, v]) => v.length > 1);
rep.push(`\n## Exact duplicate paragraphs/answers across URLs: ${dup.length}`);
dup.slice(0, 25).forEach(([p, v]) => rep.push(`x${v.length} "${p.slice(0, 90)}..." ${v.slice(0, 4).join(", ")}`));
// 3. Duplicate titles/H1/descriptions
for (const f of ["title", "h1", "desc"] as const) { const m = new Map<string, string[]>(); for (const r of rows) if (r[f]) (m.get(r[f].toLowerCase()) || m.set(r[f].toLowerCase(), []).get(r[f].toLowerCase())!).push(r.path); const d = [...m.entries()].filter(([, v]) => v.length > 1); rep.push(`\n## Duplicate ${f}: ${d.length}`); d.forEach(([k, v]) => rep.push(`"${k.slice(0, 80)}" ${v.join(", ")}`)); }
// 4. Title-token overlap between different pages (cannibalization candidates)
const stop = new Set("the a an and or of in to for your you how what is are do does can in keller tx texas plumbing plumber cost guide with vs when why which".split(" "));
const tok = (s: string) => new Set(words(s).filter((w) => !stop.has(w)));
const cand: [string, string, number][] = [];
const pg = rows.filter((r) => ["service", "commercial", "resource", "core"].includes(r.kind) && r.title);
for (let i = 0; i < pg.length; i++) for (let j = i + 1; j < pg.length; j++) { const a = tok(pg[i].title), b = tok(pg[j].title); let n = 0; a.forEach((x) => b.has(x) && n++); const s = n / Math.min(a.size, b.size); if (a.size >= 2 && b.size >= 2 && s >= 0.8) cand.push([pg[i].path, pg[j].path, s]); }
rep.push(`\n## Title-overlap candidates (token overlap >=80%): ${cand.length}`);
cand.sort((a, b) => b[2] - a[2]).forEach((c) => rep.push(`${c[0]} | ${c[1]} (${(c[2] * 100).toFixed(0)}%)`));
// 5. Thin
const kinds: Record<string, number[]> = {};
for (const r of rows) (kinds[r.kind] ||= []).push(wc(r));
rep.push("\n## Word counts by kind (body paragraphs + FAQ answers)");
for (const [k, v] of Object.entries(kinds)) rep.push(`${k}: n=${v.length} min=${Math.min(...v)} avg=${Math.round(v.reduce((a, b) => a + b, 0) / v.length)} max=${Math.max(...v)}`);
const thin = rows.filter((r) => ["service", "commercial", "resource"].includes(r.kind) && wc(r) < 350 && !LOCKED_OK(r.path)).map((r) => `${r.path} ${wc(r)}`);
function LOCKED_OK(_p: string) { return false; }
rep.push(`\nPages under 350 words (services/commercial/resources): ${thin.length}`); rep.push(...thin);
// 6. Duplicate FAQ questions across pages
const q = new Map<string, string[]>();
for (const r of rows) for (const f of r.faqs) { const k = f.q.toLowerCase(); (q.get(k) || q.set(k, []).get(k)!).push(r.path); }
const dq = [...q.entries()].filter(([, v]) => v.length > 1);
rep.push(`\n## FAQ questions repeated on multiple URLs: ${dq.length}`); dq.slice(0, 20).forEach(([k, v]) => rep.push(`"${k}" ${v.join(", ")}`));
// 7. Intent pairs: service vs resource with same slug stem
const svc = rows.filter((r) => r.kind === "service" || r.kind === "commercial");
rep.push("\n## Resource vs service topical pairs (resource title contains service nav words)");
for (const s of svc) { const st = tok(s.title); if (st.size < 2) continue; for (const r of rows.filter((x) => x.kind === "resource")) { const rt = tok(r.title); let n = 0; st.forEach((x) => rt.has(x) && n++); if (n >= Math.min(3, st.size) && n / st.size >= 0.75) rep.push(`${s.path} <-> ${r.path} (${r.title})`); } }
writeFileSync(process.argv[2] + ".md", rep.join("\n")); console.log(rep.join("\n").slice(0, 9000));
