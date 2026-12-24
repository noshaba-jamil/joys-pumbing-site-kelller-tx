import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/Common";
import { Reveal } from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { fullAddress, SITE } from "@/lib/site";
import { vanImage } from "@/lib/data/images";
import { locations } from "@/lib/pages";

// Homepage sections limited to confirmed services.

export function CoreServices() {
  const cards = [
    { t: "Water Softener Installation", d: "A new softener to reduce the calcium and magnesium that leave scale on fixtures, in water heaters and in pipes.", href: "/services/water-softener-installation/" },
    { t: "Water Softener Repair", d: "For an existing softener when spotting and scale return, salt stops dropping or the unit will not regenerate.", href: "/services/water-softener-repair/" },
    { t: "Water Heater Repair", d: "Gas and electric units with no hot water, lukewarm water, leaks or popping and rumbling noises.", href: "/services/water-heater-repair/" },
    { t: "Slab Leak Repair", d: "Leaks in pipes under a concrete slab. Options include spot repair, rerouting, tunneling or epoxy lining, depending on the pipe and the leak.", href: "/services/slab-leak-repair/" },
    { t: "Pipe Leak Repair", d: "Water-supply leaks in walls, ceilings, attics and crawl spaces, including burst and frozen pipes.", href: "/services/pipe-leak-repair/" },
    { t: "Kitchen Plumbing", d: "Faucets, sinks, disposals and supply lines that leak, drip or need to be installed.", href: "/services/faucet-repair-installation/" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading kicker="What We Do">Plumbing Services in Keller, TX</SectionHeading>
      <p className="mb-8 max-w-3xl text-ink/80">James&rsquo;s Plumbing works on homes and commercial properties in Keller, Texas. Water softener installation is the lead service, alongside plumbing repair for water heaters, slab and pipe leaks and kitchen fixtures.</p>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.href} delay={i * 50}>
            <Link href={c.href} className="group block h-full rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-fresh hover:shadow-md">
              <h3 className="font-display text-xl font-semibold text-navy group-hover:text-brand">{c.t} <span className="text-accent">→</span></h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{c.d}</p>
            </Link>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink/80">Disposal humming or leaking? See <Link href="/services/garbage-disposal/" className="font-semibold text-brand underline">garbage disposal repair and installation</Link>.</p>
      <Link href="/services/" className="mt-3 inline-block font-semibold text-brand">All service pages →</Link>
    </section>
  );
}

export function SoftenerFeature() {
  const signs = ["White crust on faucets and showerheads", "Spotty dishes and glasses", "Dry skin and stiff laundry", "Scale in the water heater"];
  const factors = [
    ["Water hardness", "Test the water at your own tap. A city report describes the supply, not your home."],
    ["Daily water use", "Household size and habits set how much capacity you need."],
    ["Space and connections", "The unit needs room, a drain and, for most controls, power."],
    ["Upkeep", "Salt-based systems need salt refills and regenerate on a cycle."],
  ];
  const guides = [
    ["What does a softener cost in Keller?", "/resources/water-softener-cost-keller/"],
    ["Hard water in Keller", "/resources/hard-water-in-keller/"],
    ["How to size a softener", "/resources/how-to-size-a-water-softener/"],
    ["Salt-based vs. salt-free", "/resources/salt-based-vs-salt-free-softener/"],
  ];
  return (
    <section className="bg-surface py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:items-start">
        <Reveal>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-brand">Our Lead Service</p>
          <h2 className="mb-4 font-display text-3xl font-bold leading-tight tracking-tight text-navy md:text-4xl">Water Softener Installation in Keller</h2>
          <p className="mb-5 max-w-lg text-ink/80">Hard water carries dissolved calcium and magnesium. A conventional water softener removes them by ion exchange, which reduces scale on fixtures, in the water heater and inside pipes.</p>
          <ul className="mb-6 grid gap-2 text-sm text-ink/90 sm:grid-cols-2">
            {signs.map((s) => (
              <li key={s} className="flex items-start gap-2"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />{s}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Link href="/services/water-softener-installation/" className="rounded-xl bg-accent px-6 py-3 font-semibold text-black shadow hover:brightness-95">Water softener installation</Link>
            <Link href="/services/water-softener-repair/" className="rounded-xl border-2 border-navy px-6 py-3 font-semibold text-navy hover:bg-navy hover:text-white">Water softener repair</Link>
          </div>
          <p className="mt-6 text-sm font-semibold text-navy">Softener guides</p>
          <ul className="mt-2 space-y-1 text-sm">
            {guides.map(([label, href]) => (
              <li key={href}><Link href={href} className="text-brand hover:underline">{label} →</Link></li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-3xl bg-navy p-6 text-white md:p-8">
            <h3 className="mb-4 font-display text-xl font-semibold text-accent">Before you choose a softener</h3>
            <dl className="space-y-4">
              {factors.map(([term, text]) => (
                <div key={term}>
                  <dt className="font-semibold">{term}</dt>
                  <dd className="text-sm text-white/70">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProblemChooser() {
  const tiles = [
    { icon: "droplet", title: "Hard water or scale", body: "White crust, spotty dishes, dry skin", href: "/services/water-softener-installation/" },
    { icon: "flame", title: "No hot water", body: "Cold showers or a leaking heater", href: "/services/water-heater-repair/" },
    { icon: "droplet", title: "A leak or wet spot", body: "In a wall, ceiling or attic", href: "/services/pipe-leak-repair/" },
    { icon: "home", title: "Leak under the floor", body: "Hot spots or running-water sounds", href: "/services/slab-leak-repair/" },
    { icon: "alert", title: "Burst or frozen pipe", body: "Shut the water off, then call", href: "/services/burst-pipe-repair/" },
    { icon: "pipe", title: "Sink, faucet or disposal", body: "Drips, leaks and disposals that will not run", href: "/services/faucet-repair-installation/" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading kicker="Start with the symptom">What&rsquo;s going on at your place?</SectionHeading>
      <p className="mb-8 max-w-2xl text-ink/80">Pick the closest symptom. Not sure? Call {SITE.phoneDisplay} and describe what you are seeing.</p>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {tiles.map((t, i) => (
          <Reveal key={t.title} delay={i * 40}>
            <Link href={t.href} className="group flex h-full flex-col rounded-2xl border border-black/10 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-fresh hover:shadow-md sm:p-5">
              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-fresh transition group-hover:bg-fresh group-hover:text-white">
                <Icon name={t.icon} className="h-6 w-6" />
              </span>
              <span className="font-display text-base font-semibold leading-snug text-navy sm:text-lg">{t.title}</span>
              <span className="mt-1 text-sm text-muted">{t.body}</span>
            </Link>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">
        Own or manage a business? Read about <Link href="/commercial-plumbing/" className="font-semibold text-brand underline">commercial plumbing</Link>. For cost ranges, see <Link href="/pricing/" className="font-semibold text-brand underline">plumbing prices in Keller</Link>.
      </p>
    </section>
  );
}

export function PlumbingEmergencies() {
  return (
    <section className="bg-dark py-10 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-3 font-display text-2xl font-bold tracking-tight md:text-3xl">Need Urgent Plumbing Help?</h2>
        <p className="mb-5 max-w-2xl text-white/75">Have an urgent plumbing problem? Call {SITE.name} any time. Emergency plumbing is available 24/7 in Keller and our nearby service areas.</p>
        <div className="flex flex-wrap gap-3">
          <a href={`tel:${SITE.phoneTel}`} className="rounded-xl bg-accent px-6 py-3 font-semibold text-black shadow transition hover:brightness-95">Call {SITE.phoneDisplay}</a>
          <Link href="/services/emergency-plumber/" className="rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:border-accent">Emergency plumbing services</Link>
        </div>
      </div>
    </section>
  );
}

export function QuickContact() {
  const formServices = ["Water Softener Installation", "Water Softener Repair", "Water Heater Repair", "Slab Leak Repair", "Pipe Leak Repair", "Kitchen Plumbing", "Emergency Plumbing", "Other Plumbing Problem"];
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:items-center">
        <Reveal>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-brand">Get In Touch</p>
          <h2 className="mb-4 font-display text-3xl font-bold leading-tight tracking-tight text-navy md:text-4xl">Talk to a Plumber in Keller</h2>
          <p className="mb-6 max-w-md text-ink/80">When you call, say what you see, where it is and whether water is still running. You can also send a request with the form. For anything urgent, call.</p>
          <a href={`tel:${SITE.phoneTel}`} className="inline-flex rounded-xl bg-accent px-7 py-3.5 font-semibold text-black shadow-lg transition hover:brightness-95">
            Call Now: {SITE.phoneDisplay}
          </a>
          <p className="mt-4 text-sm text-muted">{fullAddress}</p>
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-3xl border border-black/10 bg-surface p-6 shadow-sm">
            <ContactForm services={formServices} areas={["Keller", ...locations.map((l) => l.name)]} compact />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function HomeWhyChooseUs() {
  const points = [
    { title: "Find the cause first", body: "A leak, a cold shower or a scaled-up fixture has a source. The source is assessed before a repair is proposed." },
    { title: "Based in Keller", body: "Local water and soil conditions are part of everyday plumbing work here." },
    { title: "Clear next steps", body: "You hear what the problem is and what your options are before work is decided." },
  ];
  return (
    <section className="bg-navy py-16 text-white md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:items-center">
        <Reveal>
          <figure className="m-0">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-white shadow-2xl ring-4 ring-white/10">
              <Image src={vanImage.url} alt={vanImage.alt} fill sizes="(min-width: 768px) 50vw, 95vw" className="object-cover" />
            </div>
          </figure>
        </Reveal>
        <Reveal delay={120}>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-accent">Why Choose Us</p>
          <h2 className="mb-6 font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">A Plain, Cause-First Approach to Plumbing</h2>
          <ul className="space-y-5">
            {points.map((p) => (
              <li key={p.title}>
                <p className="font-display text-lg font-semibold text-white">{p.title}</p>
                <p className="text-sm text-white/70">{p.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/70">
            Learn more <Link href="/about/" className="font-semibold text-accent underline">about us</Link>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function HomeGuides() {
  const links = [
    ["Water heater pilot light and not heating", "/resources/water-heater-pilot-light-and-not-heating/"],
    ["Water heater maintenance checklist", "/resources/water-heater-maintenance-checklist/"],
    ["Signs of a slab leak", "/resources/signs-of-a-slab-leak/"],
    ["What to do when a pipe bursts", "/resources/what-to-do-when-a-pipe-bursts/"],
    ["Prevent frozen pipes in North Texas", "/resources/prevent-frozen-pipes-north-texas/"],
    ["How to find a good plumber", "/resources/how-to-find-a-good-plumber/"],
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-5 font-display text-2xl font-bold text-navy">Plumbing Guides for Keller Homeowners</h2>
      <ul className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
        {links.map(([label, href]) => (
          <li key={href}><Link href={href} className="text-brand hover:underline">{label} →</Link></li>
        ))}
      </ul>
      <Link href="/resources/" className="mt-4 inline-block font-semibold text-brand">All resources →</Link>
    </section>
  );
}

export function BusinessFacts() {
  const facts = [
    ["Business", `${SITE.name}, a local plumbing company in Keller, Texas`],
    ["Address", fullAddress],
    ["Phone", SITE.phoneDisplay],
    ["Services", "Water softener installation and repair, gas and electric water heater repair, slab leak repair, pipe leak repair and kitchen plumbing"],
    ["Customers", "Homeowners and businesses"],
    ["Service area", `Keller, ${locations.map((l) => l.name).join(", ")}`],
    ["Emergency plumbing", "Available 24/7, including weekends and holidays"],
    ["Regular appointments", "Monday to Friday, 8 a.m. to 5 p.m."],
  ];
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h2 className="mb-5 font-display text-2xl font-bold text-navy">{SITE.name} at a Glance</h2>
      <dl className="divide-y divide-black/10 rounded-2xl border border-black/10 bg-white px-5">
        {facts.map(([term, text]) => (
          <div key={term} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]">
            <dt className="font-semibold text-navy">{term}</dt>
            <dd className="text-sm text-ink/80">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}