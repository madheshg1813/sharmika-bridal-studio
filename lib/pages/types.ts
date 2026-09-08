import type { IconName } from "@/lib/site";

/**
 * Content model for every /chennai/* landing page.
 *
 * One shape drives the whole pillar/cluster network, so the design stays
 * consistent while the copy stays specific to each search intent. Nothing is
 * written inside components — everything a page says lives here.
 */
export type LandingPage = {
  /** URL segment under /chennai/ */
  slug: string;
  /** "pillar" pages are the money pages; "cluster" pages support one pillar. */
  kind: "pillar" | "cluster";
  /** Slug of the pillar this belongs to (a pillar points at itself). */
  pillar: string;
  /** Short label used in nav, breadcrumbs and interlink cards. */
  nav: string;

  /* -------- head -------- */
  title: string;
  description: string;

  /* -------- hero -------- */
  eyebrow: string;
  /** Split so the accent half can be coloured without markup in the data. */
  h1: string;
  h1Accent: string;
  intro: string;
  points: [string, string, string, string];
  heroImage: string;
  heroAlt: string;

  /* -------- section 2: what you actually get -------- */
  valueEyebrow: string;
  valueTitle: string;
  valueAccent: string;
  valueLead: string;
  values: { icon: IconName; title: string; text: string }[];

  /* -------- section 3: editorial split, image + numbered detail -------- */
  featureEyebrow: string;
  featureTitle: string;
  featureAccent: string;
  featureLead: string;
  featureList: { label: string; text: string }[];
  featureImage: string;
  featureAlt: string;

  /* -------- section 4: at-a-glance facts strip -------- */
  facts: { k: string; v: string }[];

  /* -------- section 5: eight FAQs, rendered in two columns -------- */
  faqs: { q: string; a: string }[];

  /* -------- interlinking -------- */
  /** Extra slugs to surface beyond the automatic pillar/sibling links. */
  related?: string[];
};

/** Convenience for authoring: everything but the slug bookkeeping. */
export type PageInput = Omit<LandingPage, "kind" | "pillar"> & {
  kind?: LandingPage["kind"];
  pillar?: string;
};
