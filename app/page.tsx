import type { Metadata } from "next";
import type { ContentBlock } from "@/lib/types";
import { Hero, CTABand } from "@/components/Common";
import { FAQAccordion, ContentBlocks } from "@/components/Content";
import { TrustStrip, ProblemSolution, AreasSection, LocationMap } from "@/components/HomeSections";
import { CoreServices, SoftenerFeature, ProblemChooser, PlumbingEmergencies, QuickContact, HomeWhyChooseUs, HomeGuides, BusinessFacts } from "@/components/HomeFocused";
import { Ld } from "@/components/Views";
import { SITE } from "@/lib/site";
import { faqPageSchema, socialMeta } from "@/lib/schema";
import { heroPlumber } from "@/lib/data/images";
import { groupFacts, factBlocks } from "@/lib/data/enrich";

const title = "Plumber in Keller, TX | James's Plumbing";
const description = "Plumbing repair in Keller, TX: water softener installation and repair, water heaters, slab and pipe leaks, kitchen plumbing. Emergency service 24/7.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  ...socialMeta(title, description, "/"),
};

const homeFaqs = [
  { q: "How do I know if I need a water softener?", a: "White deposits on faucets and showerheads and spots on dishes are common signs of hard water. A hardness test confirms how hard your water is. See [hard water in Keller](/resources/hard-water-in-keller/)." },
  { q: "Can a water softener be repaired instead of replaced?", a: "Yes. Some water softener problems can be repaired without replacing the entire unit. Issues may involve salt buildup, regeneration settings, valves or other components. The cause should be checked before deciding whether repair or replacement is appropriate. See [water softener repair](/services/water-softener-repair/)." },
  { q: "What is the difference between a slab leak and a pipe leak?", a: "A slab leak is in a pipe beneath a concrete slab floor. A pipe leak is in a water-supply pipe in a wall, ceiling, attic or crawl space. They are repaired differently: see [slab leak repair](/services/slab-leak-repair/) and [pipe leak repair](/services/pipe-leak-repair/)." },
  { q: "Do you repair gas and electric water heaters?", a: "Yes. James's Plumbing repairs both gas and electric water heaters. Common problems include no hot water, lukewarm water, leaks and popping or rumbling noises. See [water heater repair](/services/water-heater-repair/)." },
  { q: "What should I do if a pipe freezes or bursts?", a: "If a pipe bursts, shut off the main water valve if it is safe to do so. If a pipe is frozen, do not use an open flame to thaw it. Call a plumber for guidance and repair. See [frozen pipe repair](/services/frozen-pipe-repair/) and [burst pipe repair](/services/burst-pipe-repair/)." },
  { q: "Do you repair garbage disposals in Keller?", a: "Yes, as part of kitchen plumbing. Problems include humming, leaking or a disposal that will not run. See [garbage disposal repair and installation](/services/garbage-disposal/)." },
  { q: "Do you work on commercial properties?", a: "Yes, we serve residential and commercial customers. Call to discuss the plumbing problem at your property. See [commercial plumbing](/commercial-plumbing/)." },
  { q: "Which areas do you serve?", a: `We are based at 132 Frank Ln in Keller, Texas. We serve Keller and 15 nearby North Texas cities, including Southlake, Colleyville, Roanoke, Westlake and North Richland Hills. See our [city guides](/service-areas/).` },
  { q: "How do I get a plumbing estimate?", a: `Call ${SITE.phoneDisplay} and describe the problem, where it is and any symptoms you have noticed. You can also send a request through the contact form. For general cost ranges, see [plumbing prices in Keller](/pricing/).` },
];

const intro: ContentBlock[] = [
  { type: "h2", text: "A Keller Plumber Focused on Water" },
  { type: "h3", text: "Understanding Water Hardness in Keller" },
  { type: "p", text: "Water hardness is caused mainly by dissolved calcium and magnesium. These minerals can contribute to scale buildup in fixtures, water heaters and plumbing. Water conditions can vary, so test the water at your own tap before choosing a treatment system. See [hard water in Keller](/resources/hard-water-in-keller/)." },
  { type: "h3", text: "Clay Soil and Underground Plumbing" },
  { type: "p", text: "North Texas has areas of expansive clay soil that swell when wet and shrink as they dry. These changes can affect foundations and underground plumbing. Soil conditions alone do not establish the cause of a leak, so an inspection is needed to identify the problem and the right repair. See [slab leak repair](/services/slab-leak-repair/)." },
  { type: "p", text: "Winter freezes can also split exposed pipes, so see how to [prevent frozen pipes](/resources/prevent-frozen-pipes-north-texas/)." },
];

export default function HomePage() {
  return (
    <>
      <Ld data={faqPageSchema(homeFaqs)} />
      <Hero
        eyebrow="Keller, Texas"
        h1="Plumber in Keller, TX"
        primaryLabel="Contact Us"
        secondaryHref="/contact/"
        subhead="James's Plumbing installs and repairs water softeners and handles water heater repair, slab leaks, pipe leaks and kitchen plumbing for homes and businesses in Keller, TX."
        image={heroPlumber}
        chips={[]}
      />
      <TrustStrip />
      <CoreServices />
      <SoftenerFeature />
      <ProblemChooser />
      <div className="mx-auto max-w-3xl px-4 py-8">
        <ContentBlocks blocks={intro} />
        <ContentBlocks blocks={[{ type: "h2", text: "What do the numbers say about hard water and household leaks?", id: "data-and-sources" }, ...factBlocks(groupFacts["Water Softeners"]), ...factBlocks(groupFacts["Leaks & Pipes"])]} />
        <p className="mt-4 text-sm text-slate-600">By {SITE.name}, Keller, TX · Last reviewed <time dateTime={SITE.lastReviewed}>{SITE.lastReviewedLabel}</time></p>
      </div>
      <PlumbingEmergencies />
      <HomeWhyChooseUs />
      <BusinessFacts />
      <ProblemSolution />
      <HomeGuides />
      <AreasSection />
      <QuickContact />
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="mb-5 font-display text-3xl font-bold tracking-tight text-navy">Frequently Asked Questions</h2>
        <div className="max-w-3xl"><FAQAccordion items={homeFaqs} /></div>
      </section>
      <LocationMap />
      <CTABand label="Need a Plumber in Keller? Call Now" />
    </>
  );
}