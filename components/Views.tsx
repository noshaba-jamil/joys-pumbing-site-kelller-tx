// Shared page templates used by the route files.
import { SITE } from "@/lib/site";
import Link from "next/link";
import { Hero, CTABand } from "@/components/Common";
import { ContentBlocks, FAQAccordion, Breadcrumbs, RelatedLinks, SoftenerPromo, AreaCard, AreaChips, MoreLinks, TableOfContents, ContactCard } from "@/components/Content";
import { breadcrumbSchema, faqPageSchema, servicePageSchema, locationWebPageSchema, articleSchema, pageFreshnessSchema } from "@/lib/schema";
import { updatedOn, dateLabel } from "@/lib/data/updated";
import { cityWater } from "@/lib/data/content/city-water";
import { groupSteps, groupFacts, factBlocks } from "@/lib/data/enrich";
import { costBlocks } from "@/lib/data/cost-answers";
import { imageForService, heroFor, images } from "@/lib/data/images";
import {
  locations, locationPath, keller, allServicePages, servicePath, commercial, commercialPath, resources, resourcePath, getInfo,
} from "@/lib/pages";
import type { ServicePage, LocationPage, ResourcePost, PlainPage } from "@/lib/types";

export function Ld({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

// Author line with the date this page's own content last changed (lib/data/updated.ts).
export function Byline({ path, className = "mb-6" }: { path: string; className?: string }) {
  const date = updatedOn[path];
  return (
    <p className={`${className} text-sm text-slate-600`}>
      By {SITE.name}, Keller, TX{date && <> · Last updated <time dateTime={date}>{dateLabel(date)}</time></>}
    </p>
  );
}

export const allAreaLinks = [{ name: "Keller", href: locationPath(keller) }, ...locations.map((l) => ({ name: l.name, href: locationPath(l) }))];

const svc = (slug: string) => allServicePages.find((s) => s.slug === slug);
const svcLink = (slug: string) => {
  const s = svc(slug);
  return s ? { label: s.navLabel, href: servicePath(s), blurb: s.intro } : null;
};

// Services in the same group (or commercial siblings), excluding the current page.
function siblingServices(page: ServicePage, path: string) {
  const isCommercial = path.startsWith("/commercial-plumbing/");
  const pool = isCommercial
    ? commercial.map((s) => ({ s, href: commercialPath(s) }))
    : allServicePages.filter((s) => s.group === page.group).map((s) => ({ s, href: servicePath(s) }));
  return pool.filter((x) => x.href !== path).slice(0, 6).map((x) => ({ label: x.s.navLabel, href: x.href, blurb: x.s.intro }));
}

export function ServiceView({ page, path, crumbs }: { page: ServicePage; path: string; crumbs: { label: string; href?: string }[] }) {
  const items = [...crumbs, { label: page.navLabel }];
  const isSoftener = page.group === "Water Softeners" || page.slug === "commercial-water-softeners";
  const siblings = siblingServices(page, path);
  const groupTitle = path.startsWith("/commercial-plumbing/") ? "More Commercial Plumbing" : `More ${page.group} Services`;
  const steps = groupSteps[page.group];
  const fact = groupFacts[page.group];
  const cost = costBlocks(page);
  // Pages with their own steps and related list skip the auto steps, statistics and extra links.
  const tidy = page.slug === "drain-cleaning" || page.slug === "sewer-line-repair";
  // The pump pages explain the job and cite sources in their own text, so they skip the shared steps and statistics.
  const pump = page.slug === "sump-pumps" || page.slug === "recirculating-pumps";
  // Page-specific closing text; pages listed here also get an FAQ link in "On this page".
  const ctaText = ({
    "water-heater-replacement": "Whether you're replacing an aging tank, installing a tankless system or considering a gas-to-electric conversion, James's Plumbing can help you discuss your replacement options.",
    "tankless-water-heaters": "Replacing a traditional tank or an older tankless unit? James's Plumbing can help you discuss equipment options, hot water demand and installation requirements.",
    "slab-leak-repair": "Suspect a leak beneath your concrete slab? James's Plumbing repairs slab leaks in hot-water, cold-water and drain lines.",
    "pipe-leak-repair": "Seeing a drip, a stain or signs of a hidden leak? Tell James's Plumbing what you have noticed.",
    "water-softener-installation": "If hard water scale is building up on your faucets or showerheads, call (817) 751-7374 about installation. Regular appointments: Monday to Friday, 8 a.m. to 5 p.m.",
    "water-softener-repair": "Hard water back, salt not dropping or water around the unit? Tell James's Plumbing what you're seeing.",
    "water-softener-replacement": "Tell James's Plumbing about your current softener, its age and the problems you've noticed.",
    "salt-free-water-conditioners": "Tell James's Plumbing about your water concerns and your current plumbing setup.",
    "whole-house-water-filtration": "Tell James's Plumbing what you've noticed about your water's taste, smell or sediment.",
    "reverse-osmosis": "Tell James's Plumbing about your drinking water concerns and the space under your sink.",
    "commercial-water-softeners": "Tell James's Plumbing about your business, your water use and any problems with your current system.",
    "apartments-multifamily": "Managing an apartment property with a plumbing problem? Call James's Plumbing about the affected units or shared systems.",
  } as Record<string, string>)[page.slug];
  return (
    <>
      <Ld data={servicePageSchema(page, path)} />
      <Ld data={pageFreshnessSchema(page.h1, path)} />
      <Ld data={faqPageSchema(page.faqs)} />
      <Ld data={breadcrumbSchema([...items.slice(0, -1), { label: page.navLabel, href: path }])} />
      <Breadcrumbs items={items} />
      <Hero
        h1={page.h1}
        subhead={page.intro}
        urgent={page.slug === "emergency-plumber"}
        image={imageForService(page.slug, page.group)}
        softener={page.slug === "water-softener-installation"}
        eyebrow={page.slug === "reverse-osmosis" || page.slug === "whole-house-water-filtration" || page.slug === "commercial-water-softeners" ? "Water Treatment" : isSoftener ? "Water Softeners" : page.group}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 md:grid md:grid-cols-3 md:gap-12">
        <div className="md:col-span-2">
          <Byline path={path} />
          <TableOfContents blocks={page.body} extra={ctaText ? [{ id: "faqs", text: "Frequently Asked Questions" }] : undefined} />
          <ContentBlocks blocks={page.body} />
          {cost.length > 0 && <ContentBlocks blocks={cost} />}
          {!page.locked && !tidy && !pump && steps && (
            <ContentBlocks
              blocks={[
                { type: "h2", text: `What are the first steps to take for ${page.navLabel.toLowerCase()}?`, id: "first-steps" },
                { type: "p", text: steps.lead },
                { type: "list", ordered: true, items: steps.steps },
              ]}
            />
          )}
          {!page.locked && !tidy && !pump && fact && (
            <ContentBlocks blocks={[{ type: "h2", text: "What do the numbers say?", id: "data-and-sources" }, ...factBlocks(fact)]} />
          )}
          <h2 id="faqs" className="mb-3 mt-12 font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">Frequently Asked Questions</h2>
          <FAQAccordion items={page.faqs} />
        </div>
        <aside className="mt-10 space-y-6 md:sticky md:top-28 md:mt-0 md:self-start">
          <ContactCard />
          <RelatedLinks paths={page.related} overrides={tidy ? { "/services/garbage-disposal/": { label: "Garbage Disposal Repair", blurb: "A disposal that hums, leaks or stops draining may need repair. James's Plumbing provides garbage disposal repair." } } : undefined} title={page.slug === "commercial-water-softeners" ? "Related Plumbing & Water Treatment Services" : tidy ? "Related Drain & Sewer Services" : "Related Services & Guides"} />
          {!isSoftener && !page.locked && <SoftenerPromo />}
          <div className="rounded-2xl border border-black/10 bg-white p-5 text-sm">
            <p className="font-display text-lg font-semibold text-navy">Explore the site</p>
            <ul className="mt-2 space-y-1.5">
              <li><Link href="/services/" className="text-brand hover:underline">All plumbing services</Link></li>
              <li><Link href="/pricing/" className="text-brand hover:underline">How pricing works</Link></li>
              <li><Link href="/resources/" className="text-brand hover:underline">Guides &amp; resources</Link></li>
              <li><Link href="/service-areas/" className="text-brand hover:underline">Cities we serve</Link></li>
            </ul>
          </div>
        </aside>
      </div>
      {!page.locked && !tidy && <MoreLinks title={groupTitle} items={siblings} />}
      {!page.locked && <AreaChips items={allAreaLinks} />}
      <CTABand
        label={page.ctaLabel}
        text={ctaText}
      />
    </>
  );
}

export function LocationView({ page, path, crumbs }: { page: LocationPage; path: string; crumbs: { label: string; href?: string }[] }) {
  const neighbors = locations.filter((l) => page.neighborSlugs.includes(l.slug));
  // Services this city's own text talks about come first, so each city page lists different work.
  const mentioned = page.body.flatMap((b) => ("text" in b ? [...b.text.matchAll(/\]\(\/services\/([a-z-]+)\/\)/g)].map((m) => m[1]) : []));
  const featured = [...new Set([...mentioned, "emergency-plumber", "drain-cleaning", "water-heater-repair", "water-heater-replacement", "leak-detection", "slab-leak-repair", "repiping", "sewer-line-repair", "gas-line-installation-repair"])]
    .map(svcLink)
    .filter(Boolean) as { label: string; href: string; blurb: string }[];
  const items = [...crumbs, { label: page.name }];
  const guides = ["hard-water-in-keller", "water-softener-cost-keller", "plumber-cost-per-hour-texas", "how-to-find-a-good-plumber"]
    .map((s) => resources.find((r) => r.slug === s))
    .filter(Boolean)
    .map((r) => ({ label: r!.title, href: resourcePath(r!), blurb: r!.excerpt }));
  return (
    <>
      <Ld data={locationWebPageSchema(page, path)} />
      <Ld data={pageFreshnessSchema(page.h1, path)} />
      <Ld data={faqPageSchema(page.faqs)} />
      <Ld data={breadcrumbSchema(items.map((c, i) => (i === items.length - 1 ? { ...c, href: path } : c)))} />
      <Breadcrumbs items={items} />
      <Hero h1={page.h1} subhead={page.intro} image={heroFor(page.slug)} eyebrow={page.name === "Keller" ? "Home Base" : "Near Keller, TX"} />
      <div className="mx-auto max-w-6xl px-4 py-12 md:grid md:grid-cols-3 md:gap-12">
        <div className="md:col-span-2">
          <Byline path={path} className="mb-4" />
          <h2 className="mb-3 font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">Plumbing Service in {page.name}, TX</h2>
          <ContentBlocks blocks={page.body} />
          {cityWater[page.slug] && <ContentBlocks blocks={cityWater[page.slug]} />}
          <div className="mt-10 rounded-2xl border-l-4 border-accent bg-surface p-6">
            <h2 className="mb-3 font-display text-2xl font-bold tracking-tight text-navy">{page.softener.heading}</h2>
            <ContentBlocks blocks={page.softener.body} />
            <Link href="/services/water-softener-installation/" className="mt-2 inline-block rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-black">
              Water Softener Installation →
            </Link>
          </div>
          <h2 className="mb-3 mt-12 font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">Frequently Asked Questions</h2>
          <FAQAccordion items={page.faqs} />
        </div>
        <aside className="mt-10 space-y-6 md:sticky md:top-28 md:mt-0 md:self-start">
          <ContactCard />
          <div className="rounded-2xl border border-black/10 bg-white p-5">
            <h2 className="mb-3 font-display text-xl font-semibold text-navy">Plumbing Help in {page.name}</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services/water-softener-installation/" className="font-semibold text-brand hover:underline">Water Softener Installation</Link></li>
              {featured.slice(0, 6).map((f) => (
                <li key={f.href}><Link href={f.href} className="font-medium text-brand hover:underline">{f.label}</Link></li>
              ))}
              <li><Link href="/services/" className="font-semibold text-navy hover:underline">All services →</Link></li>
            </ul>
          </div>
          {neighbors.length > 0 && (
            <div className="rounded-2xl border border-black/10 bg-white p-5">
              <h2 className="mb-3 font-display text-xl font-semibold text-navy">Nearby Areas</h2>
              <div className="grid grid-cols-1 gap-2">
                {[...neighbors, ...(page.slug === keller.slug ? [] : [keller])].map((n) => (
                  <AreaCard key={n.slug} name={n.name} href={locationPath(n)} />
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
      <MoreLinks title={`More Plumbing Services for ${page.name}`} items={featured.slice(6, 12)} />
      <MoreLinks title="Helpful Guides" items={guides} />
      <AreaChips items={allAreaLinks.filter((a) => a.href !== path)} title="Other cities we serve" />
      <CTABand label={`Need a Plumber in ${page.name}?`} />
    </>
  );
}

const categoryServices: Record<string, string[]> = {
  "Water Softeners": ["water-softener-installation", "water-softener-repair", "salt-free-water-conditioners", "whole-house-water-filtration", "reverse-osmosis", "water-softener-replacement"],
  Costs: ["water-heater-replacement", "slab-leak-repair", "sewer-line-repair", "repiping", "leak-detection", "drain-cleaning"],
  "Keller & North Texas": ["leak-detection", "repiping", "frozen-pipe-repair", "high-water-pressure-prv", "slab-leak-repair", "water-softener-installation"],
  "Decision Guides": ["water-heater-replacement", "tankless-water-heaters", "repiping", "emergency-plumber", "maintenance-plans", "slab-leak-repair"],
  "Small Niches": ["toilet-repair", "water-heater-repair", "backflow-testing", "maintenance-plans", "faucet-repair-installation", "water-softener-installation"],
};

export function ResourceView({ post }: { post: ResourcePost }) {
  const path = `/resources/${post.slug}/`;
  const items = [{ label: "Home", href: "/" }, { label: "Resources", href: "/resources/" }, { label: post.title }];
  const sameCat = resources.filter((r) => r.category === post.category);
  const at = sameCat.findIndex((r) => r.slug === post.slug);
  // Next guides in the category, wrapping around, so every guide receives links and none is orphaned.
  const more = [...sameCat.slice(at + 1), ...sameCat.slice(0, at)]
    .slice(0, 6)
    .map((r) => ({ label: r.title, href: resourcePath(r), blurb: r.excerpt }));
  const relatedSvc = (categoryServices[post.category] ?? []).map(svcLink).filter(Boolean) as { label: string; href: string; blurb: string }[];
  const linked = new Set(post.related);
  return (
    <>
      <Ld data={articleSchema(post)} />
      {post.faqs && post.faqs.length > 0 && <Ld data={faqPageSchema(post.faqs)} />}
      <Ld data={breadcrumbSchema([...items.slice(0, -1), { label: post.title, href: path }])} />
      <Breadcrumbs items={items} />
      <Hero h1={post.title} subhead={post.excerpt} eyebrow={post.category} image={post.category === "Water Softeners" ? images.filter : heroFor(post.slug)} />
      <div className="mx-auto max-w-6xl px-4 py-12 md:grid md:grid-cols-3 md:gap-12">
        <article className="md:col-span-2">
          <Byline path={path} />
          <TableOfContents blocks={post.body} />
          <ContentBlocks blocks={post.body} />
          {post.faqs && post.faqs.length > 0 && (
            <>
              <h2 className="mb-3 mt-12 font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">Frequently Asked Questions</h2>
              <FAQAccordion items={post.faqs} />
            </>
          )}
        </article>
        <aside className="mt-10 space-y-6 md:sticky md:top-28 md:mt-0 md:self-start">
          <ContactCard />
          <RelatedLinks paths={post.related} title="Related Services & Guides" />
          <SoftenerPromo />
        </aside>
      </div>
      <MoreLinks title={`More in ${post.category}`} items={more} />
      {post.slug !== "water-heater-pilot-light-and-not-heating" && (
        <MoreLinks title="Services Related to This Guide" items={relatedSvc.filter((s) => !linked.has(s.href)).slice(0, 6)} />
      )}
      <AreaChips items={allAreaLinks} />
      <CTABand label="Have a Plumbing Question?" />
    </>
  );
}

export function PlainView({ page, path, crumbs, hero = true }: { page: PlainPage; path: string; crumbs: { label: string; href?: string }[]; hero?: boolean }) {
  const quick = ["/services/", "/services/water-softener-installation/", "/commercial-plumbing/", "/service-areas/", "/resources/", "/pricing/", "/projects/", "/contact/"]
    .filter((p) => p !== path)
    .map((p) => ({ p, info: getInfo(p) }))
    .map(({ p, info }) => ({ href: p, label: info?.label ?? { "/services/": "All Services", "/service-areas/": "Service Areas", "/resources/": "Resources", "/pricing/": "Pricing", "/projects/": "Projects", "/contact/": "Contact" }[p] ?? p }));
  return (
    <>
      <Ld data={breadcrumbSchema(crumbs.map((c, i) => (i === crumbs.length - 1 ? { ...c, href: path } : c)))} />
      {page.faqs && page.faqs.length > 0 && <Ld data={faqPageSchema(page.faqs)} />}
      <Breadcrumbs items={crumbs} />
      <Ld data={pageFreshnessSchema(page.h1, path)} />
      <Hero h1={page.h1} subhead={page.intro} image={heroFor(path)} />
      <div className="mx-auto max-w-6xl px-4 py-12 md:grid md:grid-cols-3 md:gap-12">
        <div className="md:col-span-2">
          <Byline path={path} />
          <ContentBlocks blocks={page.body} />
          {page.faqs && page.faqs.length > 0 && (
            <>
              <h2 className="mb-3 mt-12 font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">Frequently Asked Questions</h2>
              <FAQAccordion items={page.faqs} />
            </>
          )}
        </div>
        <aside className="mt-10 space-y-6 md:sticky md:top-28 md:mt-0 md:self-start">
          <ContactCard />
          {page.related && <RelatedLinks paths={page.related} title="Related" />}
          <div className="rounded-2xl border border-black/10 bg-white p-5 text-sm">
            <p className="font-display text-lg font-semibold text-navy">Explore the site</p>
            <ul className="mt-2 space-y-1.5">
              {quick.map((q) => (
                <li key={q.href}><Link href={q.href} className="text-brand hover:underline">{q.label}</Link></li>
              ))}
            </ul>
          </div>
          <SoftenerPromo />
        </aside>
      </div>
      <AreaChips items={allAreaLinks} />
      {hero && <CTABand label="Questions? Talk to a Plumber." />}
    </>
  );
}