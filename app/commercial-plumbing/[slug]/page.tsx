import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { commercial, findCommercial, commercialPath } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { ServiceView } from "@/components/Views";

export const dynamicParams = false;
export function generateStaticParams() {
  return commercial.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = findCommercial(slug);
  return s ? pageMeta(s.title, s.metaDescription, commercialPath(s)) : {};
}

export default async function CommercialPageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = findCommercial(slug);
  if (!s) notFound();
  return <ServiceView page={s} path={commercialPath(s)} crumbs={[{ label: "Home", href: "/" }, { label: "Commercial Plumbing", href: "/commercial-plumbing/" }]} />;
}