import type { Metadata } from "next";
import Link from "next/link";
import { Hero, CTABand, SectionHeading } from "@/components/Common";
import { Breadcrumbs } from "@/components/Content";
import { Ld } from "@/components/Views";
import { resources, resourceCategories, resourcePath } from "@/lib/pages";
import { breadcrumbSchema, pageMeta, simplePageSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta(
  "Plumbing Resources & Guides for Keller, TX",
  "Water softener guides, plumbing cost explainers, Keller and North Texas plumbing conditions, and decision guides from James's Plumbing.",
  "/resources/"
);

export default function ResourcesHub() {
  return (
    <>
      <Ld data={simplePageSchema("CollectionPage", "/resources/", "Plumbing Resources & Guides")} />
      <Ld data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Resources", href: "/resources/" }])} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resources" }]} />
      <Hero h1="Plumbing Resources & Guides" subhead="Plain-language answers on water softeners, plumbing costs, North Texas home conditions and big decisions." />
      <div className="mx-auto max-w-6xl px-4 py-14">
        {resourceCategories.map((cat) => {
          const list = resources.filter((r) => r.category === cat);
          if (!list.length) return null;
          return (
            <section key={cat} className="mb-12 last:mb-0">
              <SectionHeading kicker={cat === "Water Softeners" ? "Feeds our lead service" : undefined}>{cat}</SectionHeading>
              <div className="grid gap-4 md:grid-cols-2">
                {list.map((r) => (
                  <Link key={r.slug} href={resourcePath(r)} className="group block rounded-xl border border-black/10 bg-white p-5 transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md">
                    <h3 className="font-display text-xl font-bold text-navy group-hover:text-brand">{r.title}</h3>
                    <p className="mt-1 text-sm text-muted">{r.excerpt}</p>
                    <span className="mt-3 inline-block text-sm font-bold text-brand">Read guide →</span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <CTABand label="Have a Plumbing Question We Didn't Cover?" />
    </>
  );
}
