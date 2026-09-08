import type { MetadataRoute } from "next";
import { landingPages, pathOf } from "@/lib/pages";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/about`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${site.url}/chennai`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // Pillars outrank their own clusters in the internal priority signal.
    ...landingPages.map((p) => ({
      url: `${site.url}${pathOf(p.slug)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: p.kind === "pillar" ? 0.9 : 0.7,
    })),
  ];
}
