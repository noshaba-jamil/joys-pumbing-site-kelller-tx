import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resources, findResource, resourcePath } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { updatedOn } from "@/lib/data/updated";
import { ResourceView } from "@/components/Views";

export const dynamicParams = false;
export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = findResource(slug);
  return r ? pageMeta(r.title, r.metaDescription, resourcePath(r), { published: r.publishDate, modified: updatedOn[resourcePath(r)] ?? r.publishDate }) : {};
}

export default async function ResourceRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = findResource(slug);
  if (!r) notFound();
  return <ResourceView post={r} />;
}