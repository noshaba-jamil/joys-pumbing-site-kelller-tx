import { MetadataRoute } from "next";
import { allPaths } from "@/lib/data/slugs";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // /sitemap/ is the human-readable page; this generates /sitemap.xml
  return allPaths().map((path) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    priority: path === "/" ? 1 : path.includes("water-softener") ? 0.9 : 0.7,
  }));
}
