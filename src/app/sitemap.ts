import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { getAllDetailSlugs } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;
  const staticPages = ["", "/about", "/services", "/our-work", "/contact"];

  const lastModified = new Date("2026-12-13");

  const staticEntries: MetadataRoute.Sitemap = staticPages.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = getAllDetailSlugs().map(
    (slug) => ({
      url: `${baseUrl}/services/${slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [...staticEntries, ...serviceEntries];
}
