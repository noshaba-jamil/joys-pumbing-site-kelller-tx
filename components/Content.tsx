// Server components. Keep "use client" out of this file: it imports lib/pages, which holds the text of every page.
import Link from "next/link";
import Image from "next/image";
import { Fragment, ReactNode } from "react";
import { ContentBlock, FAQItem, ServicePage } from "@/lib/types";
import { imageForService } from "@/lib/data/images";
import { getInfo } from "@/lib/pages";
import { Icon } from "@/components/Icon";
import { SITE } from "@/lib/site";

// ---- inline text: [label](/path/) internal links + **bold** ----
export function Inline({ text }: { text: string }): JSX.Element {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      const external = /^https?:/.test(href);
      parts.push(
        external ? (
          <a key={i++} href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-brand underline">
            {m[1]}
          </a>
        ) : (
          <Link key={i++} href={href} className="font-medium text-brand underline decoration-brand/30 underline-offset-2 hover:decoration-brand">
            {m[1]}
          </Link>
        )
      );
    } else {
      parts.push(<strong key={i++}>{m[3]}</strong>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((p, k) => <Fragment key={k}>{p}</Fragment>)}</>;
}

export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// "On this page" jump links — shown only for longer pages (4+ sections).
export function TableOfContents({ blocks, extra = [] }: { blocks: ContentBlock[]; extra?: { id: string; text: string }[] }) {
  const heads: { id?: string; text: string }[] = [...blocks.filter((b): b is Extract<ContentBlock, { type: "h2" }> => b.type === "h2"), ...extra];
  if (heads.length < 4) return null;
  return (
    <nav aria-label="On this page" className="mb-8 rounded-2xl border border-fresh/20 bg-surface p-5">
      <p className="mb-2 font-display text-sm font-semibold uppercase tracking-wider text-brand">On this page</p>
      <ol className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
        {heads.map((h, i) => (
          <li key={i} className="flex gap-2">
            <span className="font-semibold text-accent">{i + 1}.</span>
            <a href={`#${h.id ?? slugify(h.text)}`} className="text-ink/90 hover:text-brand hover:underline">{h.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  const firstP = blocks.findIndex((b) => b.type === "p");
  return (
    <div className="max-w-prose">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} id={block.id ?? slugify(block.text)} className="mb-4 mt-12 border-l-4 border-accent pl-4 font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mb-2 mt-6 font-display text-xl font-bold text-navy">
                {block.text}
              </h3>
            );
          case "p":
            return (
              <p key={i} className={i === firstP ? "mb-5 text-lg leading-relaxed text-ink" : "mb-4 leading-[1.75] text-ink/90"}>
                <Inline text={block.text} />
              </p>
            );
          case "list":
            return block.ordered ? (
              <ol key={i} className="mb-5 list-decimal space-y-2 pl-6 text-ink/90 marker:font-semibold marker:text-accent">
                {block.items.map((item, j) => (
                  <li key={j} className="leading-relaxed">
                    <Inline text={item} />
                  </li>
                ))}
              </ol>
            ) : (
              <ul key={i} className="mb-5 list-disc space-y-2 pl-5 text-ink/90 marker:text-accent">
                {block.items.map((item, j) => (
                  <li key={j} className="leading-relaxed">
                    <Inline text={item} />
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} className="mb-6 overflow-x-auto rounded-lg border border-black/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-navy text-white">
                    <tr>
                      {block.head.map((h, j) => (
                        <th key={j} className="px-4 py-2.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className="border-t border-black/5 odd:bg-surface/60">
                        {row.map((c, j) => (
                          <td key={j} className="px-4 py-2.5 align-top">
                            <Inline text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "note":
            return (
              <p key={i} className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                <Inline text={block.text} />
              </p>
            );
          case "citation":
            return (
              <p key={i} className="mb-4 text-sm text-muted">
                <Inline text={block.text} />{" "}
                <a href={block.url} target="_blank" rel="noopener noreferrer" className="font-medium text-brand underline">
                  {block.source}
                </a>
                .
              </p>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details key={i} open={i === 0} className="group rounded-2xl border border-black/10 bg-white shadow-sm open:border-fresh/40 open:shadow-md">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-navy marker:hidden [&::-webkit-details-marker]:hidden">
            <h3 className="text-base font-semibold">{item.q}</h3>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-lg leading-none text-brand transition group-open:rotate-45 group-open:bg-accent group-open:text-black" aria-hidden="true">+</span>
          </summary>
          <p className="px-5 pb-5 leading-relaxed text-ink/80">
            <Inline text={item.a} />
          </p>
        </details>
      ))}
    </div>
  );
}

// Card for any service-type page. `href` is passed in so commercial pages work too.
export function ServiceCard({ service, href }: { service: ServicePage; href: string }) {
  const img = imageForService(service.slug, service.group);
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md"
    >
      <div className="relative h-36 w-full overflow-hidden bg-surface">
        <Image src={img.url} alt={img.alt} fill sizes="(min-width: 1024px) 360px, 90vw" className="object-cover transition duration-300 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <h3 className="flex items-center justify-between font-display text-xl font-bold text-navy group-hover:text-brand">
          {service.navLabel}
          <span className="text-accent transition group-hover:translate-x-1">→</span>
        </h3>
        <p className="mt-1 text-sm text-muted">{service.intro}</p>
      </div>
    </Link>
  );
}

// Compact link list for any `related` paths.
export function RelatedLinks({ paths, title = "Related", overrides = {} }: { paths: string[]; title?: string; overrides?: Record<string, { label?: string; blurb?: string }> }) {
  const items = paths.map(getInfo).filter(Boolean).map((it) => ({ ...it!, ...overrides[it!.path] }));
  if (items.length === 0) return null;
  return (
    <div className="rounded-xl border border-black/10 bg-white p-5">
      <h2 className="mb-3 font-display text-xl font-bold text-navy">{title}</h2>
      <ul className="space-y-3">
        {items.map((it) => (
          <li key={it!.path}>
            <Link href={it!.path} className="group block">
              <span className="font-semibold text-navy group-hover:text-brand">{it!.label}</span>
              <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{it!.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Sticky "talk to a plumber" card for sidebars.
export function ContactCard({ heading = "Talk to a plumber" }: { heading?: string }) {
  return (
    <div className="rounded-2xl border-2 border-accent bg-white p-5 shadow-md">
      <p className="font-display text-lg font-semibold text-navy">{heading}</p>
      <p className="mt-1 text-sm text-muted">Describe the problem and get a clear next step.</p>
      <a href={`tel:${SITE.phoneTel}`} className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-base font-semibold text-black transition hover:brightness-95">
        Call {SITE.phoneDisplay}
      </a>
      <Link href="/contact/" className="mt-2 hidden rounded-xl border-2 border-navy/20 px-4 py-2.5 text-center text-sm font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white md:block">
        Request Service Online
      </Link>
    </div>
  );
}

export function SoftenerPromo() {
  return (
    <div className="rounded-2xl bg-navy p-6 text-white">
      <Icon name="droplet" className="h-8 w-8 text-accent" />
      <p className="mt-2 font-display text-xl font-bold">Hard water in Keller?</p>
      <p className="mt-1 text-sm text-white/80">Scale, spots and short appliance life are common signs. See how a softener fits your home.</p>
      <Link href="/services/water-softener-installation/" className="mt-4 inline-block rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-black">
        Water Softener Installation →
      </Link>
    </div>
  );
}

// Links to every city page — used on service/resource pages for internal linking.
export function AreaChips({ items, title = "Serving Keller and nearby cities" }: { items: { name: string; href: string }[]; title?: string }) {
  return (
    <section className="border-t border-black/5 bg-surface py-10">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-4 font-display text-2xl font-bold text-navy">{title}</h2>
        <div className="flex flex-wrap gap-2">
          {items.map((a) => (
            <Link key={a.href} href={a.href} className="rounded-full border border-fresh/30 bg-white px-4 py-2 text-sm font-medium text-navy transition hover:border-fresh hover:bg-fresh hover:text-white">
              {a.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// Grid of sibling pages ("More in …").
export function MoreLinks({ title, items }: { title: string; items: { label: string; href: string; blurb?: string }[] }) {
  if (!items.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-5 font-display text-2xl font-bold text-navy md:text-3xl">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className="group rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-fresh hover:shadow-md">
            <span className="font-display text-lg font-semibold text-navy group-hover:text-brand">{it.label} <span className="text-accent">→</span></span>
            {it.blurb && <span className="mt-1 line-clamp-2 block text-sm text-muted">{it.blurb}</span>}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function AreaCard({ name, href }: { name: string; href: string }) {
  return (
    <Link href={href} className="block rounded-lg border border-black/10 bg-white px-4 py-3 text-center font-semibold text-navy transition hover:border-accent hover:text-brand">
      {name}
    </Link>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <div className="border-b border-fresh/15 bg-surface">
      <nav aria-label="Breadcrumb" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 px-4 py-2.5 text-sm text-muted">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-2">
            {item.href ? (
              <Link href={item.href} className="font-medium text-brand hover:underline">{item.label}</Link>
            ) : (
              <span aria-current="page" className="font-medium text-ink">{item.label}</span>
            )}
            {i < items.length - 1 && <span aria-hidden="true" className="text-fresh/60">›</span>}
          </span>
        ))}
      </nav>
    </div>
  );
}