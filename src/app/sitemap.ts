import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

// No `lastModified` field: Cache Components treats `new Date()` as a
// dynamic, request-time value, which would make this otherwise-static
// route dynamic for no real benefit (09-seo-accessibility-performance.md
// doesn't ask for it, just that every case study is listed).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();

  return [
    { url: siteUrl },
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
    })),
  ];
}
