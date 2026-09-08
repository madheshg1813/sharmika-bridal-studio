import type { LandingPage, PageInput } from "./types";
import { bridalMakeupPages } from "./bridal-makeup";
import { weddingMakeupPages } from "./wedding-makeup";
import { bridalHairPages } from "./bridal-hair";
import { bridalStylingPages } from "./bridal-styling";
import { pricingPages } from "./pricing";

export type { LandingPage } from "./types";

/**
 * Each group is authored as [pillar, ...clusters]. The pillar is whichever page
 * declares kind: "pillar"; every page after it in the same array belongs to it.
 * That keeps the silo structure implicit in the data instead of repeated on
 * every single page.
 */
function build(group: PageInput[]): LandingPage[] {
  const pillar = group.find((p) => p.kind === "pillar");
  if (!pillar) throw new Error("Every page group needs exactly one pillar");
  return group.map((p) => ({
    ...p,
    kind: p.kind ?? "cluster",
    pillar: p.pillar ?? pillar.slug,
  }));
}

export const landingPages: LandingPage[] = [
  ...build(bridalMakeupPages),
  ...build(weddingMakeupPages),
  ...build(bridalHairPages),
  ...build(bridalStylingPages),
  ...build(pricingPages),
];

const bySlug = new Map(landingPages.map((p) => [p.slug, p]));

export function getPage(slug: string): LandingPage | undefined {
  return bySlug.get(slug);
}

export const allSlugs = landingPages.map((p) => p.slug);

export const pillars = landingPages.filter((p) => p.kind === "pillar");

export function clustersOf(pillarSlug: string): LandingPage[] {
  return landingPages.filter((p) => p.pillar === pillarSlug && p.kind !== "pillar");
}

export function pillarOf(page: LandingPage): LandingPage {
  return bySlug.get(page.pillar) ?? page;
}

/**
 * The interlinking rule.
 *
 * Pillar pages link down to every cluster they own. Cluster pages link up to
 * their pillar and sideways to their siblings. Anything listed in `related`
 * is added on top, which is how the silos cross-link without every page
 * linking to every other page.
 */
export function linksFor(page: LandingPage): {
  up: LandingPage | null;
  siblings: LandingPage[];
  extra: LandingPage[];
} {
  const parent = pillarOf(page);
  const up = page.kind === "pillar" ? null : parent;

  const siblings =
    page.kind === "pillar"
      ? clustersOf(page.slug)
      : clustersOf(page.pillar).filter((p) => p.slug !== page.slug);

  const seen = new Set([page.slug, up?.slug, ...siblings.map((s) => s.slug)]);
  const extra = (page.related ?? [])
    .map((slug) => bySlug.get(slug))
    .filter((p): p is LandingPage => Boolean(p) && !seen.has(p!.slug));

  return { up, siblings, extra };
}

/** Path helper so the /chennai/ prefix lives in exactly one place. */
export const pathOf = (slug: string) => `/chennai/${slug}`;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

/** Short labels — the full page names are too long for a menu bar. */
const MENU_LABEL: Record<string, string> = {
  "bridal-makeup-artist": "Bridal Makeup",
  "wedding-makeup-artist": "Wedding Makeup",
  "bridal-hair-stylist": "Bridal Hair",
  "bridal-styling": "Styling",
  "bridal-makeup-price": "Pricing",
};

export type NavNode = {
  label: string;
  href: string;
  /** Shown under the label inside a dropdown. */
  desc?: string;
  children?: NavNode[];
};

/**
 * The header and footer menus are derived from the page registry, so adding a
 * cluster to `lib/pages/*` puts it in the navigation automatically.
 */
export function navTree(): NavNode[] {
  return pillars.map((p) => ({
    label: MENU_LABEL[p.slug] ?? p.nav,
    href: pathOf(p.slug),
    desc: p.eyebrow,
    children: clustersOf(p.slug).map((c) => ({
      label: c.nav,
      href: pathOf(c.slug),
      desc: c.eyebrow,
    })),
  }));
}
