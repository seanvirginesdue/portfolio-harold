import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    ...projects.map(({ slug }) => ({ url: `${site.url}/projects/${slug}`, priority: 0.7 })),
  ];
}
