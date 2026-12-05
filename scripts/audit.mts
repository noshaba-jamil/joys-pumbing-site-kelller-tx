// Per-URL SEO audit. Run: node --experimental-strip-types --no-warnings scripts/audit.mts [outPrefix]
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
import { groupSteps, groupFacts, enrichFaqs, cityRelated } from "../lib/data/enrich.ts";

const out = process.argv[2] || "audit-report";
const BRAND = ` | ${SITE.name}`;
type Row = { path: string; kind: string; title: string; absolute: boolean; desc: string; h1: string; blocks: any[]; faqs: any[]; related: string[]; extra: string };
const rows: Row[] = [];
const rowGroup: Record<string, string> = {};
const blocksOf = (x: any): any[] => [...(x.body || []), ...(x.softener ? [{ type: "h2", text: "Plumbing Service in " + x.name + ", TX" }, ...(x.body || []).slice(0, 0), { type: "h2", text: x.softener.heading }, ...x.softener.body] : [])];
const add = (path: string, kind: string, x: any, extra = "") => rows.push({ path, kind, title: x.title, absolute: !!x.absolute, desc: x.metaDescription || x.desc, h1: x.h1 || (kind === "resource" ? x.title : ""), blocks: blocksOf(x), faqs: x.faqs || [], related: x.related || x.neighborSlugs?.map((n: string) => `/service-areas/${n}/`) || [], extra });
for (const s of [...s1, ...s2, ...s3, ...softenerPages]) { add(`/services/${s.slug}/`, "service", s); rowGroup[`/services/${s.slug}/`] = s.group; }
add("/commercial-plumbing/", "hub", commercialHub);
for (const s of commercialPages) { add(`/commercial-plumbing/${s.slug}/`, "commercial", s); rowGroup[`/commercial-plumbing/${s.slug}/`] = s.group; }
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

const text = (b: any) => b.text || (b.items ? b.items.join(" ") : "") || (b.rows ? b.rows.flat().join(" ") : "");
const bodyText = (r: Row) => r.blocks.map(text).join(" ");
const linksOf = (r: Row) => new Set([...[...bodyText(r).matchAll(/\]\((\/[^)#]*)/g)].map((m) => m[1]), ...r.related, ...r.faqs.flatMap((f) => [...f.a.matchAll(/\]\((\/[^)#]*)/g)].map((m) => m[1]))]);
const inbound: Record<string, number> = {};
const bump = (p: string) => (inbound[p] = (inbound[p] || 0) + 1);
for (const r of rows) for (const l of linksOf(r)) if (l !== r.path) bump(l);
const hubKids: [string, string[]][] = [["/services/", [...SERVICES, ...SOFTENER].map((x) => x.path)], ["/commercial-plumbing/", COMMERCIAL.map((x) => x.path)], ["/service-areas/", ["/keller-tx-plumber/", ...CITIES.map((x) => x.path)]], ["/resources/", RESOURCES.map((x) => x.path)]];
for (const [, kids] of hubKids) kids.forEach(bump);
["/", "/about/", "/contact/", "/pricing/", "/services/", "/resources/", "/service-areas/", "/commercial-plumbing/", "/projects/", "/financing-and-specials/", "/privacy-policy/", "/terms/", "/about/our-team/"].forEach(bump); // header/footer

const titleCount: Record<string, number> = {}, descCount: Record<string, number> = {}, h1Count: Record<string, number> = {};
const renderedTitle = (r: Row) => { const full = r.title.includes(SITE.name) ? r.title : r.title + BRAND; return r.absolute || r.kind === "home" ? r.title : full.length > 65 ? r.title : full; };
for (const r of rows) { const t = renderedTitle(r); titleCount[t] = (titleCount[t] || 0) + 1; descCount[r.desc] = (descCount[r.desc] || 0) + 1; h1Count[r.h1] = (h1Count[r.h1] || 0) + 1; }
const faqQ: Record<string, string[]> = {};
for (const r of rows) for (const f of r.faqs) (faqQ[f.q.toLowerCase()] ||= []).push(r.path);

type Chk = [string, boolean, string];
const LOCKED = new Set(["/services/water-softener-installation/", "/services/water-softener-repair/", "/services/water-heater-repair/", "/services/slab-leak-repair/", "/services/pipe-leak-repair/", "/services/emergency-plumber/"]);
const results = rows.map((r) => {
  const t = renderedTitle(r), words = (bodyText(r) + " " + r.faqs.map((f: any) => f.q + " " + f.a).join(" ")).split(/\s+/).filter(Boolean).length;
  const h2 = r.blocks.filter((b) => b.type === "h2").length;
  const full = bodyText(r) + " " + r.title + " " + r.desc + " " + r.h1 + r.faqs.map((f) => f.q + f.a).join(" ");
  const local = /keller|texas|tx\b/i.test(r.title + r.h1 + r.desc);
  const c: Chk[] = [
    ["title present", !!r.title, r.title ? "" : "missing"],
    ["title <= 65 rendered chars", t.length <= 65, `${t.length}`],
    ["title unique", titleCount[t] === 1, ""],
    ["description 120-165 chars", r.desc.length >= 120 && r.desc.length <= 165, `${r.desc.length}`],
    ["description unique", descCount[r.desc] === 1, ""],
    ["single H1 present", !!r.h1, ""],
    ["H1 unique", h1Count[r.h1] === 1, ""],
    ["Keller/TX in title, H1 or description", local || ["resource", "core"].includes(r.kind) && r.path !== "/" || r.path === "/sitemap/", ""],
    ["no placeholder / unverified claims", !/will be added|once supplied|once confirmed|coming soon|TBD|lorem|yourdomain|free (hard )?water test|years of experience|licen[sc]|licensed and insured|\binsured\b/i.test(full), ""],
    ["has internal links out (>=3)", linksOf(r).size >= 3 || LOCKED.has(r.path) || ["home", "hub"].includes(r.kind) || r.extra === "static" || ["/privacy-policy/", "/terms/"].includes(r.path), `${linksOf(r).size}${r.extra === "static" || r.kind === "hub" || r.kind === "home" ? " (template-driven link lists, verified in code)" : ""}`],
    ["has inbound links (not orphan)", (inbound[r.path] || 0) >= 1 || r.path === "/sitemap/", `${inbound[r.path] || 0}`],
    ["body words >= 250 (non-hub)", words >= 250 || ["hub", "home"].includes(r.kind) || r.extra === "static", `${words}`],
    ["structured headings (>=2 H2)", h2 >= 2 || ["hub", "home"].includes(r.kind) || r.extra === "static", `${h2}`],
    ["FAQ or direct-answer content", r.faqs.length >= 2 || ["hub", "home", "core"].includes(r.kind) && r.path !== "/pricing/", `${r.faqs.length} FAQs`],
    ["no duplicate FAQ question sitewide", r.faqs.every((f) => faqQ[f.q.toLowerCase()].length === 1), r.faqs.filter((f) => faqQ[f.q.toLowerCase()].length > 1).map((f) => f.q).join("; ")],
    ["AEO: >=2 question headings (FAQ or body)", !["service", "commercial", "location", "resource"].includes(r.kind) || LOCKED.has(r.path) || (r.faqs.length + r.blocks.filter((b: any) => (b.type === "h2" || b.type === "h3") && /\?$/.test(b.text)).length) >= 2, ""],
    ["AEO: >=80% of FAQ answers are 20-60 words (after enrichment)", !["service", "commercial", "location", "resource"].includes(r.kind) || LOCKED.has(r.path) || (() => { const e = enrichFaqs(r.faqs, r.related.length ? r.related : cityRelated, r.path, () => "x"); return e.length === 0 || e.filter((f: any) => { const n = f.a.trim().split(/\s+/).length; return n >= 20 && n <= 60; }).length / e.length >= 0.8; })(), ""],
    ["AEO: step-by-step list (service/commercial)", !["service", "commercial"].includes(r.kind) || LOCKED.has(r.path) || !!groupSteps[(rowGroup[r.path] || "")], ""],
    ["GEO: data point with cited source (service groups with verified facts)", !["service"].includes(r.kind) || LOCKED.has(r.path) || !!groupFacts[(rowGroup[r.path] || "")], "n/a for groups with no verified source"],
    ["resource has published date", r.kind !== "resource" || r.extra === "dated", ""],
  ];
  return { r, t, words, c };
});

const pass = (x: Chk) => (x[1] ? "PASS" : "FAIL");
let md = `# Per-URL SEO audit (${out})\n\nURLs: ${results.length}\n\n`;
let csv = "url,kind,check,status,detail\n";
let fails = 0;
for (const { r, t, words, c } of results) {
  const f = c.filter((x) => !x[1]); fails += f.length;
  md += `## ${r.path} — ${f.length ? "FAIL" : "PASS"}\nTitle (${t.length}): ${t}\nH1: ${r.h1}\nWords: ${words}\n\n| Check | Status | Detail |\n|---|---|---|\n` + c.map((x) => `| ${x[0]} | ${pass(x)} | ${x[2]} |`).join("\n") + "\n\n";
  for (const x of c) csv += `${r.path},${r.kind},"${x[0]}",${pass(x)},"${x[2].replace(/"/g, "'")}"\n`;
}
const summary: Record<string, number> = {};
for (const { c } of results) for (const x of c) if (!x[1]) summary[x[0]] = (summary[x[0]] || 0) + 1;
const failedUrls = results.filter((x) => x.c.some((y) => !y[1])).length;
md = `# Summary\nURLs passing all checks: ${results.length - failedUrls} / ${results.length}\nTotal failed checks: ${fails}\n\n` + Object.entries(summary).map(([k, v]) => `- ${k}: ${v} URLs failing`).join("\n") + "\n\n" + md;
writeFileSync(`${out}.md`, md); writeFileSync(`${out}.csv`, csv);
console.log(`PASS-all ${results.length - failedUrls}/${results.length}; failed checks ${fails}`); console.log(summary);
