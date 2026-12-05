import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allServicePages, findService, servicePath } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { ServiceView } from "@/components/Views";

export const dynamicParams = false;
export function generateStaticParams() {
  return allServicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = findService(slug);
  return s ? pageMeta(s.title, s.metaDescription, servicePath(s)) : {};
}

export default async function ServicePageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = findService(slug);
  if (!s) notFound();
  return <ServiceView page={s} path={servicePath(s)} crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }]} />;
}