import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { commercial, findCommercial, commercialPath } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { ServiceView } from "@/components/Views";

export const dynamicParams = false;
export function generateStaticParams() {
  return commercial.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = findCommercial(params.slug);
  return s ? pageMeta(s.title, s.metaDescription, commercialPath(s)) : {};
}

export default function CommercialPageRoute({ params }: { params: { slug: string } }) {
  const s = findCommercial(params.slug);
  if (!s) notFound();
  return <ServiceView page={s} path={commercialPath(s)} crumbs={[{ label: "Home", href: "/" }, { label: "Commercial Plumbing", href: "/commercial-plumbing/" }]} />;
}
