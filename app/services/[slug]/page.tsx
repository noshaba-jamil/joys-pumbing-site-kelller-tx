import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allServicePages, findService, servicePath } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { ServiceView } from "@/components/Views";

export const dynamicParams = false;
export function generateStaticParams() {
  return allServicePages.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = findService(params.slug);
  return s ? pageMeta(s.title, s.metaDescription, servicePath(s)) : {};
}

export default function ServicePageRoute({ params }: { params: { slug: string } }) {
  const s = findService(params.slug);
  if (!s) notFound();
  return <ServiceView page={s} path={servicePath(s)} crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }]} />;
}
