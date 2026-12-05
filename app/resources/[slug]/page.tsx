import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resources, findResource, resourcePath } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { ResourceView } from "@/components/Views";

export const dynamicParams = false;
export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = findResource(params.slug);
  return r ? pageMeta(r.title, r.metaDescription, resourcePath(r), { published: r.publishDate, modified: SITE.lastReviewed }) : {};
}

export default function ResourceRoute({ params }: { params: { slug: string } }) {
  const r = findResource(params.slug);
  if (!r) notFound();
  return <ResourceView post={r} />;
}
