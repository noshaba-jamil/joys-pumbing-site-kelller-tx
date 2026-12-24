import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/Common";
import { Reveal } from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { fullAddress, SITE } from "@/lib/site";
import { images, vanImage } from "@/lib/data/images";
import {
  services, softener, commercial, locations, locationPath, keller, resources, resourceCategories, resourcePath, servicePath, commercialPath,
} from "@/lib/pages";


// ---------- Core services: the confirmed service pages, with entity-clear descriptions ----------
export function CoreServices() {
  const cards = [
    { t: "Water Softener Installation", d: "Installing a water softener to reduce hardness minerals that cause scale on fixtures, in water heaters and in pipes.", href: "/services/water-softener-installation/" },
    { t: "Water Softener Repair", d: "Service for an existing softener when scale and spotting come back or the unit stops working as it should.", href: "/services/water-softener-repair/" },
    { t: "Water Heater Repair", d: "Repair for gas and electric water heaters: no hot water, lukewarm water, leaks and unusual noises.", href: "/services/water-heater-repair/" },
    { t: "Slab Leak Repair", d: "Leaks in pipes under a concrete slab, repaired by spot repair through the slab, rerouting, tunneling or epoxy pipe lining, depending on the pipe and the leak.", href: "/services/slab-leak-repair/" },
    { t: "Pipe Leak Repair", d: "Water-supply leaks in walls, ceilings, attics and crawl spaces, including burst and frozen pipes.", href: "/services/pipe-leak-repair/" },
    { t: "Emergency Plumbing", d: "Burst pipes, major leaks, sewage backups, no water and gas-related emergencies, available 24/7 including weekends and holidays.", href: "/services/emergency-plumber/" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading kicker="What We Do">Plumbing Services in Keller, TX</SectionHeading>
      <p className="mb-8 max-w-3xl text-ink/80">James&rsquo;s Plumbing is a residential and commercial plumbing company in Keller, Texas. Water softener installation is the lead service, alongside repair work for leaks and water heaters. Each service below has its own page with warning signs, repair options and answers to common questions.</p>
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
      <p className="mt-6 max-w-3xl text-sm text-ink/70">A leak inside a wall or ceiling, or under a sink, is a pipe leak. A leak in a line running beneath a concrete floor is a slab leak. Water heater repair covers gas and electric units.</p>
    </section>
  );
}

// ---------- Friendly "what do you need?" chooser ----------
export function ProblemChooser() {
  const tiles = [
    { icon: "droplet", title: "Hard water or scale", body: "White crust, spotty dishes, dry skin", href: "/services/water-softener-installation/" },
    { icon: "flame", title: "No hot water", body: "Cold showers or a leaking heater", href: "/services/water-heater-repair/" },
    { icon: "droplet", title: "A leak or wet spot", body: "In a wall, ceiling or attic", href: "/services/pipe-leak-repair/" },
    { icon: "home", title: "Leak under the floor", body: "Hot spots or running-water sounds", href: "/services/slab-leak-repair/" },
    { icon: "alert", title: "Burst or frozen pipe", body: "Shut the water off, then call", href: "/services/burst-pipe-repair/" },
    { icon: "alert", title: "Sewer backup", body: "Multiple drains backing up", href: "/services/main-line-clog-sewer-backup/" },
    { icon: "pipe", title: "Kitchen plumbing", body: "Sinks, faucets, disposals, supply lines", href: "/services/faucet-repair-installation/" },
    { icon: "gauge", title: "Water pressure", body: "Too low, too high or banging", href: "/services/low-water-pressure/" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading kicker="Let's find the right fix">What&rsquo;s going on at your place?</SectionHeading>
      <p className="mb-8 max-w-2xl text-ink/80">Pick the symptom that sounds closest and you will land on the page that explains it. Not sure which one fits? Call {SITE.phoneDisplay}, describe what you are seeing, and ask whether it is something we handle.</p>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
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

export function TrustStrip() {
  const stats = [
    { icon: "droplet", big: "Softeners", label: "Installation & repair" },
    { icon: "building", big: "Home + Business", label: "Residential & commercial" },
    { icon: "pin", big: "Keller, TX", label: "132 Frank Ln" },
    { icon: "alert", big: "Emergency", label: "Plumbing 24/7" },
  ];
  return (
    <section className="relative z-10 -mt-10 px-4 pb-4">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 rounded-2xl border border-black/5 bg-white px-4 py-6 shadow-xl md:grid-cols-4 md:divide-x md:divide-black/10">
        {stats.map((s, i) => (
          <Reveal key={s.big} delay={i * 80} className="flex flex-col items-center justify-center gap-2 px-2 text-center sm:flex-row sm:gap-3 sm:px-3 sm:text-left">
            <Icon name={s.icon} className="h-9 w-9 shrink-0 text-navy sm:h-10 sm:w-10" />
            <div className="leading-tight">
              <p className="font-display text-base font-bold text-navy sm:text-xl">{s.big}</p>
              <p className="text-xs text-ink/70 sm:text-sm">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function SoftenerFeature() {
  const signs = ["White crust on faucets and showerheads", "Spotty dishes and glasses", "Dry skin and stiff laundry", "Scale in the water heater", "Appliances that wear out early"];
  const resourceLinks = [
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
          <p className="mb-5 max-w-lg text-ink/80">
            Hard water carries dissolved calcium and magnesium. A conventional water softener removes those minerals by ion exchange, which reduces scale on fixtures, in the water heater and inside pipes. James&rsquo;s Plumbing installs water softeners and repairs them, and the right setup depends on your home&rsquo;s water use and plumbing layout.
          </p>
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
            {resourceLinks.map(([label, href]) => (
              <li key={href}><Link href={href} className="text-brand hover:underline">{label} →</Link></li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-3xl bg-navy p-6 text-white md:p-8">
            <h3 className="mb-4 font-display text-xl font-semibold text-accent">Softener pages and guides</h3>
            <ul className="space-y-2">
              {softener.map((s) => (
                <li key={s.slug}>
                  <Link href={servicePath(s)} className="flex items-center justify-between rounded-xl border border-white/15 px-4 py-3 font-medium hover:border-accent hover:bg-white/5">
                    {s.navLabel} <span className="text-accent">→</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/commercial-plumbing/commercial-water-softeners/" className="flex items-center justify-between rounded-xl border border-white/15 px-4 py-3 font-medium hover:border-accent hover:bg-white/5">
                  Commercial Water Softeners <span className="text-accent">→</span>
                </Link>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ---------- Full services directory: every service page linked from home ----------
const groupMeta: { group: string; title: string; icon: string; blurb: string }[] = [
  { group: "Emergency", title: "Emergency Plumbing", icon: "alert", blurb: "Burst pipes, frozen pipes and water-damage plumbing." },
  { group: "Drains & Sewer", title: "Drains & Sewer", icon: "pipe", blurb: "Drain, main line and sewer topics." },
  { group: "Water Heaters", title: "Water Heaters", icon: "flame", blurb: "Water heater repair and related topics." },
  { group: "Leaks & Pipes", title: "Leaks & Pipes", icon: "droplet", blurb: "Pipe leaks, slab leaks and pressure problems." },
  { group: "Fixtures & Appliances", title: "Fixtures & Appliances", icon: "home", blurb: "Faucets, sinks, disposals, toilets and hookups." },
  { group: "Gas", title: "Gas Lines", icon: "flame", blurb: "Gas line topics and gas safety." },
  { group: "Water Quality", title: "Well Water", icon: "droplet", blurb: "Well pumps for private wells." },
  { group: "Outdoor", title: "Outdoor & Drainage", icon: "gauge", blurb: "Backflow, pools, drainage and pumps." },
  { group: "Remodel & New Build", title: "Remodel & New Build", icon: "home", blurb: "Bathroom, kitchen and new construction plumbing." },
  { group: "Inspection", title: "Inspections", icon: "shield", blurb: "Pre-purchase and home-sale plumbing checks." },
  { group: "Customer Types", title: "Landlords, Seniors & Plans", icon: "building", blurb: "Rental, aging-in-place and maintenance plans." },
];

export function ServiceDirectory() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading kicker="Everything We Do">Plumbing Services in Keller, TX</SectionHeading>
      <p className="mb-8 max-w-2xl text-ink/80">Each service has its own page covering warning signs, what the work involves and answers to common questions. The core services we confirm directly are listed first above; call to ask about anything else on this list.</p>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groupMeta.map((g) => {
          const list = services.filter((s) => s.group === g.group);
          if (!list.length) return null;
          return (
            <div key={g.group} className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-fresh"><Icon name={g.icon} className="h-6 w-6" /></span>
                <div>
                  <h3 className="font-display text-lg font-semibold leading-tight text-navy">{g.title}</h3>
                  <p className="text-xs text-muted">{g.blurb}</p>
                </div>
              </div>
              <ul className="space-y-1.5 text-sm">
                {list.map((s) => (
                  <li key={s.slug}><Link href={servicePath(s)} className="text-ink/85 hover:text-brand hover:underline">{s.navLabel}</Link></li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <Link href="/services/" className="mt-6 inline-block font-semibold text-brand">Browse the full services page →</Link>
    </section>
  );
}

export function CommercialSection() {
  return (
    <section className="bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading kicker="For Business">Commercial Plumbing</SectionHeading>
        <p className="mb-6 max-w-2xl text-ink/80">Restaurants, property managers, apartments, clinics and offices all depend on plumbing that keeps running. James&rsquo;s Plumbing works on both homes and commercial properties; call to talk through your building. <Link href="/commercial-plumbing/" className="font-semibold text-brand underline">See all commercial plumbing</Link>.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {commercial.map((c) => (
            <Link key={c.slug} href={commercialPath(c)} className="group rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-fresh hover:shadow-md">
              <h3 className="font-display text-lg font-semibold text-navy group-hover:text-brand">{c.navLabel} <span className="text-accent">→</span></h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{c.intro}</p>
            </Link>
          ))}
          <Link href="/services/grease-trap-cleaning/" className="group rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-fresh hover:shadow-md">
            <h3 className="font-display text-lg font-semibold text-navy group-hover:text-brand">Grease Trap Cleaning <span className="text-accent">→</span></h3>
            <p className="mt-1 text-sm text-muted">Keep kitchen drains and interceptors flowing.</p>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const points = [
    { title: "Find the cause first", body: "A leak, a cold shower or a scaled-up fixture has a source. The source is assessed before a repair is proposed." },
    { title: "Based in Keller", body: "The shop is at 132 Frank Ln in Keller, Texas, so the local water, soil and housing are familiar working conditions." },
    { title: "Clear next steps", body: "You hear what the problem is and what your options are before work is decided." },
    { title: "Homes and businesses", body: "Residential and commercial properties, with emergency plumbing available 24/7 including weekends and holidays." },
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
              <li key={p.title} className="flex gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 7.5 5.5 10.5 11.5 3.5" stroke="#0C3820" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-white">{p.title}</p>
                  <p className="text-sm text-white/70">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/70">
            Learn more <Link href="/about/" className="font-semibold text-accent underline">about us</Link> and <Link href="/about/our-team/" className="font-semibold text-accent underline">our team</Link>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function PlumbingEmergencies() {
  const items = [
    { title: "Burst Pipes", body: "An actively leaking or ruptured line needs attention right away.", href: "/services/burst-pipe-repair/" },
    { title: "Sewer Backups", body: "Sewage coming up in a drain is a health and property concern.", href: "/services/main-line-clog-sewer-backup/" },
    { title: "Frozen Pipes", body: "North Texas freezes can split pipes fast. Know what to do.", href: "/services/frozen-pipe-repair/" },
    { title: "Water Heater Leaks", body: "A leaking tank, especially near electrical or gas connections.", href: "/services/water-heater-leaking/" },
    { title: "Hidden Slab Leaks", body: "Warm floor spots, running-water sounds or an unexplained rise in the water bill can point to a leak under the slab.", href: "/services/slab-leak-repair/" },
    { title: "Water Damage", body: "Stop the source, then deal with the plumbing behind the damage.", href: "/services/water-damage-plumbing/" },
  ];
  return (
    <section className="bg-dark py-16 text-white md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-accent">Urgent Plumbing Problems</p>
        <h2 className="mb-3 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">Plumbing Emergency? Start Here.</h2>
        <p className="mb-8 max-w-2xl text-white/75">
          Emergency plumbing is available 24/7, including weekends and holidays, for homes and businesses. Regular appointments are Monday to Friday, 8 a.m. to 5 p.m. Not sure what to do first? Read <Link href="/resources/what-to-do-when-a-pipe-bursts/" className="font-semibold text-accent underline">what to do when a pipe bursts</Link> or visit our <Link href="/services/emergency-plumber/" className="font-semibold text-accent underline">emergency plumber page</Link>.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <Link href={item.href} className="block rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-accent hover:bg-white/10">
                <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-white/70">{item.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <a href={`tel:${SITE.phoneTel}`} className="mt-8 inline-flex rounded-xl bg-accent px-7 py-3.5 font-semibold text-black shadow-lg transition hover:brightness-95">
          Call {SITE.phoneDisplay}
        </a>
      </div>
    </section>
  );
}

export function ProblemSolution() {
  const steps = [
    { title: "Call and describe it", body: "Say what you see, where it is, and whether water is actively running." },
    { title: "Make it safe", body: "If water is flowing, shut off the main valve. If you smell gas, leave the building first." },
    { title: "Share the details", body: "When it started, whether one fixture or several are affected, any change in pressure or hot water, and the age of the home all help narrow the cause." },
    { title: "Ask about availability", body: "Ask when a plumber can be scheduled for your situation." },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading kicker="Before You Call">What to Do When You Call</SectionHeading>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <div key={s.title} className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-fresh font-display text-lg font-bold text-white">{i + 1}</span>
            <h3 className="mt-3 font-display text-lg font-semibold text-navy">{s.title}</h3>
            <p className="mt-1 text-sm text-muted">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AreasSection() {
  return (
    <section className="bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading kicker="Where We Work">Keller, TX and Nearby Communities</SectionHeading>
        <p className="mb-6 max-w-3xl text-ink/80">James&rsquo;s Plumbing is based in Keller, Texas. The city guides below cover plumbing conditions in neighboring communities. To confirm service at your address, call {SITE.phoneDisplay}.</p>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white">Keller (home base)</span>
          {locations.map((l) => (
            <Link key={l.slug} href={locationPath(l)} className="rounded-full border border-fresh/30 bg-white px-5 py-2.5 text-sm font-medium text-navy transition hover:border-fresh hover:bg-fresh hover:text-white">
              {l.name}
            </Link>
          ))}
        </div>
        <Link href="/service-areas/" className="mt-6 inline-block font-semibold text-brand">All city guides →</Link>
      </div>
    </section>
  );
}

export function ResourcesDirectory() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-6 flex items-end justify-between">
        <SectionHeading kicker="Guides & Answers">Plumbing Resources</SectionHeading>
        <Link href="/resources/" className="hidden text-sm font-semibold text-brand sm:inline-block">All resources →</Link>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {resourceCategories.map((cat) => {
          const list = resources.filter((r) => r.category === cat);
          return (
            <div key={cat} className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
              <h3 className="mb-3 border-b-2 border-accent pb-2 font-display text-lg font-semibold text-navy">{cat}</h3>
              <ul className="space-y-2 text-sm">
                {list.map((r) => (
                  <li key={r.slug}><Link href={resourcePath(r)} className="text-ink/85 hover:text-brand hover:underline">{r.title}</Link></li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function CompanyLinks() {
  const items = [
    { t: "About James's Plumbing", d: "Who we are and how we work.", href: "/about/" },
    { t: "Our Team", d: "What to expect from your plumber.", href: "/about/our-team/" },
    { t: "Projects", d: "The kinds of jobs we take on.", href: "/projects/" },
    { t: "Pricing", d: "How plumbing estimates work.", href: "/pricing/" },
    { t: "Financing & Specials", d: "Options for larger jobs.", href: "/financing-and-specials/" },
  ];
  return (
    <section className="border-t border-black/5 bg-white py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-5 font-display text-2xl font-bold text-navy">About the Company</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="group rounded-2xl border border-black/10 p-5 transition hover:border-fresh hover:shadow-md">
              <p className="font-display text-lg font-semibold text-navy group-hover:text-brand">{i.t} <span className="text-accent">→</span></p>
              <p className="text-sm text-muted">{i.d}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuickContact() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:items-center">
        <Reveal>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-brand">Get In Touch</p>
          <h2 className="mb-4 font-display text-3xl font-bold leading-tight tracking-tight text-navy md:text-4xl">Talk to a Plumber in Keller</h2>
          <p className="mb-6 max-w-md text-ink/80">Call and tell us what is going on. On a computer you can also send a request below.</p>
          <a href={`tel:${SITE.phoneTel}`} className="inline-flex rounded-xl bg-accent px-7 py-3.5 font-semibold text-black shadow-lg transition hover:brightness-95">
            Call Now — {SITE.phoneDisplay}
          </a>
          <p className="mt-4 text-sm text-muted">{fullAddress}</p>
        </Reveal>
        <Reveal delay={120} className="hidden md:block">
          <div className="rounded-3xl border border-black/10 bg-surface p-6 shadow-sm">
            <ContactForm services={["Water Softener Installation", ...services.map((s) => s.navLabel)]} areas={["Keller", ...locations.map((l) => l.name)]} compact />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LocationMap() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading kicker="Find Us">Find James&rsquo;s Plumbing in Keller, TX</SectionHeading>
      <p className="mb-4 max-w-3xl text-ink/80">The shop is at {fullAddress}. Call {SITE.phoneDisplay} before you visit.</p>
      <div className="overflow-hidden rounded-2xl border border-black/10">
        <iframe title={`Map showing ${SITE.name} at ${fullAddress}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=13&output=embed`} width="100%" height="360" loading="lazy" className="block" />
      </div>
    </section>
  );
}