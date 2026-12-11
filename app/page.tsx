import type { Metadata } from "next";
import type { ContentBlock } from "@/lib/types";
import { Hero, CTABand } from "@/components/Common";
import { FAQAccordion, ContentBlocks } from "@/components/Content";
import {
  TrustStrip, CoreServices, ProblemChooser, SoftenerFeature, ServiceDirectory, CommercialSection, PlumbingEmergencies,
  WhyChooseUs, ProblemSolution, AreasSection, ResourcesDirectory, CompanyLinks, QuickContact, LocationMap,
} from "@/components/HomeSections";
import { Ld } from "@/components/Views";
import { SITE } from "@/lib/site";
import { faqPageSchema, socialMeta } from "@/lib/schema";
import { heroPlumber } from "@/lib/data/images";
import { groupFacts, factBlocks } from "@/lib/data/enrich";

const title = "Plumber in Keller, TX | James's Plumbing";
const description = "James's Plumbing in Keller, TX: water softener installation and repair, water heater repair, slab and pipe leak repair, kitchen plumbing and 24/7 emergency plumbing.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  ...socialMeta(title, description, "/"),
};

const homeFaqs = [
  { q: "Do you provide plumbing services in Keller, TX?", a: `Yes. James's Plumbing is based at 132 Frank Ln in Keller, Texas, and provides residential and commercial plumbing. Call ${SITE.phoneDisplay} and describe the problem.` },
  { q: "What plumbing services does James's Plumbing provide?", a: "Water softener installation and repair, water heater repair, slab leak repair, pipe leak repair, kitchen plumbing and emergency plumbing. See the [services page](/services/) for every topic we cover." },
  { q: "Do you install and repair water softeners?", a: "Yes, both. [Water softener installation](/services/water-softener-installation/) covers a new system, and [water softener repair](/services/water-softener-repair/) covers a softener you already own that has stopped working as it should." },
  { q: "What is the difference between a slab leak and a pipe leak?", a: "A slab leak is a leak in a pipe running beneath a concrete slab floor. A pipe leak is a leak in a water-supply pipe in a wall, ceiling, attic or crawl space. They are repaired differently, so each has its own page: [slab leak repair](/services/slab-leak-repair/) and [pipe leak repair](/services/pipe-leak-repair/)." },
  { q: "Do you repair gas and electric water heaters?", a: "Yes. See [water heater repair](/services/water-heater-repair/) for common symptoms such as no hot water, lukewarm water, leaks and noises." },
  { q: "Is emergency plumbing available 24/7?", a: `Yes. Emergency plumbing is available 24/7, including weekends and holidays, for homes and businesses. Regular appointments are Monday to Friday, 8 a.m. to 5 p.m. Call ${SITE.phoneDisplay}. See the [emergency plumber page](/services/emergency-plumber/).` },
  { q: "Do you work on commercial properties?", a: `Yes. We work on residential and commercial properties. See [commercial plumbing](/commercial-plumbing/) or call ${SITE.phoneDisplay} to discuss your building.` },
  { q: "Which areas do you serve?", a: `We are based in Keller, Texas. Call ${SITE.phoneDisplay} to confirm service at your address. Neighboring communities are covered in our [city guides](/service-areas/).` },
  { q: "Is there a plumber near me in Keller, TX?", a: `James's Plumbing is located at 132 Frank Ln, Keller, TX 76248. Call ${SITE.phoneDisplay} and describe the problem. For homes outside Keller, call to confirm service at your address.` },
  { q: "Is there a 24 hour plumber in Keller, TX?", a: `Emergency plumbing is available 24/7, including weekends and holidays. Regular appointments are Monday to Friday, 8 a.m. to 5 p.m. Call ${SITE.phoneDisplay}. See the [emergency plumber](/services/emergency-plumber/) page for what to do first.` },
  { q: "How do I choose a good plumber in Keller?", a: "Compare what each estimate includes, ask who will do the work and whether a permit is needed, and be cautious of pressure to decide immediately. Our [checklist for finding a good plumber](/resources/how-to-find-a-good-plumber/) lists the questions to ask." },
  { q: "How do I get a plumbing estimate?", a: `Call ${SITE.phoneDisplay}, describe the problem and ask what to expect for your job. For general cost ranges, see [plumbing prices in Keller](/pricing/).` },
];

const intro: ContentBlock[] = [
  { type: "h2", text: "A Keller Plumber Focused on Water" },
  { type: "p", text: "James's Plumbing is a plumber in Keller, Texas, working on homes and commercial properties from 132 Frank Ln. Most of the work involves water: installing and repairing water softeners, repairing slab leaks and pipe leaks, repairing gas and electric water heaters, handling kitchen plumbing, and responding to plumbing emergencies." },
  { type: "p", text: "Two local conditions explain many plumbing calls in North Texas. Water here is commonly hard, so scale builds up on fixtures, inside water heaters and in pipes. The soil is expansive clay that swells and shrinks with moisture, which can stress the lines under and around a home. [Hard water in Keller](/resources/hard-water-in-keller/) explains the first, and [slab leak repair](/services/slab-leak-repair/) explains the second." },
  { type: "h3", text: "Find Your Topic" },
  { type: "list", items: [
    "**Water quality:** [water softener installation](/services/water-softener-installation/), [water softener repair](/services/water-softener-repair/) and the [water softener cost guide](/resources/water-softener-cost-keller/).",
    "**Leaks:** [pipe leak repair](/services/pipe-leak-repair/), [slab leak repair](/services/slab-leak-repair/) and [what to do when a pipe bursts](/resources/what-to-do-when-a-pipe-bursts/).",
    "**Hot water:** [water heater repair](/services/water-heater-repair/) for gas and electric units.",
    "**Urgent problems:** the [emergency plumber](/services/emergency-plumber/) page, with emergency plumbing available 24/7.",
    "**Local:** the [plumber in Keller, TX](/keller-tx-plumber/) page and [plumbing guides for nearby communities](/service-areas/).",
    "**Costs:** [plumbing prices in Keller](/pricing/) for general local ranges.",
  ] },
  { type: "note", text: "Regular appointments are Monday to Friday, 8 a.m. to 5 p.m. Emergency plumbing is available 24/7, including weekends and holidays." },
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
        subhead="James's Plumbing handles residential and commercial plumbing from our shop at 132 Frank Ln: water softener installation and repair, water heater repair, slab and pipe leak repair, kitchen plumbing and emergency service."
        image={heroPlumber}
        chips={["Water Softener|Install & Repair", "Homes &|Businesses", "Emergency|Plumbing 24/7", "Keller, TX|132 Frank Ln"]}
      />
      <TrustStrip />
      <div className="mx-auto max-w-3xl px-4 pt-14">
        <p className="mb-4 text-sm text-slate-600">By {SITE.name}, Keller, TX · Last reviewed <time dateTime={SITE.lastReviewed}>{SITE.lastReviewedLabel}</time></p>
        <ContentBlocks blocks={intro} />
        <ContentBlocks blocks={[{ type: "h2", text: "What do the numbers say about hard water and household leaks?", id: "data-and-sources" }, ...factBlocks(groupFacts["Water Softeners"]), ...factBlocks(groupFacts["Leaks & Pipes"])]} />
      </div>
      <CoreServices />
      <ProblemChooser />
      <SoftenerFeature />
      <ServiceDirectory />
      <CommercialSection />
      <PlumbingEmergencies />
      <WhyChooseUs />
      <ProblemSolution />
      <AreasSection />
      <ResourcesDirectory />
      <CompanyLinks />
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
