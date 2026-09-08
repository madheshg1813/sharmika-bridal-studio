import type { MetadataRoute } from "next";
import { landingPages, pathOf } from "@/lib/pages";
import { portfolio, services, site } from "@/lib/site";

/**
 * Sitemap, with image entries.
 *
 * This is a photography-led business, so Google Images is a real entry point —
 * `images` emits the <image:image> extension, which is how a photo gets
 * discovered on a page it was lazy-loaded into. Every URL here is absolute
 * because the image namespace has no notion of a base.
 */
const abs = (p: string) => `${site.url}${p}`;

/* Build time. Kept as one value so every entry reports the same deploy. */
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const galleryImages = portfolio.map((s) => abs(s.src));
  const serviceImages = services.map((s) => abs(s.image));

  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        abs("/img/hero-bridal-makeup-artist-chennai.jpg"),
        ...serviceImages,
        ...galleryImages,
      ],
    },
    {
      url: `${site.url}/about`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.8,
      images: [abs("/img/saree-draping-kanjivaram.jpg")],
    },
    {
      url: `${site.url}/chennai`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // Pillars outrank their own clusters in the internal priority signal.
    ...landingPages.map((p) => ({
      url: abs(pathOf(p.slug)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p.kind === "pillar" ? 0.9 : 0.7,
      // The page's own two photos first — they are the ones whose alt text is
      // written for this page's keyword — then the shared gallery.
      images: [abs(p.heroImage), abs(p.featureImage), ...galleryImages],
    })),
  ];
}
