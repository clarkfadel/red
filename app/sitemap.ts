import type { MetadataRoute } from "next";
import { getProjectSlugs } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const pages = ["", "/services", "/projects", "/about", "/insights", "/contact", "/privacy"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const projects = (await getProjectSlugs()).map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: p.updatedAt,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...pages, ...projects];
}
