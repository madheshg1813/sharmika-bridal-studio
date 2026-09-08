import { notFound } from "next/navigation";
import { allSlugs, getPage } from "@/lib/pages";
import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_TYPE;

/** Mirrors the page route so all 26 cards are rendered at build, not on demand. */
export function generateStaticParams() {
  return allSlugs.map((slug) => ({ slug }));
}

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPage(slug);
  return [{ id: "og", size: OG_SIZE, contentType: OG_TYPE, alt: page?.heroAlt ?? "" }];
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();

  return ogCard({
    eyebrow: page.eyebrow,
    // h1 + h1Accent is the page's own headline, already written to fit.
    title: `${page.h1} ${page.h1Accent}`.replace(/\s+/g, " ").trim(),
    subtitle: page.intro,
    image: page.heroImage,
  });
}
