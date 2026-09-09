import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Portfolio from "@/components/Portfolio";
import Reviews from "@/components/Reviews";
import LandingHero from "@/components/landing/LandingHero";
import {
  FactStrip,
  FaqTwoCol,
  FeatureSplit,
  RelatedLinks,
  ValueGrid,
} from "@/components/landing/LandingSections";
import { allSlugs, getPage, pathOf, pillarOf, type LandingPage } from "@/lib/pages";
import { contextFor } from "@/lib/photos";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return allSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};

  return {
    // `absolute` opts out of the `%s | Brand` template — on a landing page
    // the CTR words matter more than repeating the studio name.
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: pathOf(page.slug) },
    openGraph: {
      type: "article",
      url: `${site.url}${pathOf(page.slug)}`,
      title: page.title,
      description: page.description,
      siteName: site.name,
      locale: site.locale,
      // og:image is the generated 1200x630 card in this folder's
      // opengraph-image.tsx, not the portrait hero photo.
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}

export default async function LandingRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();

  const parent = pillarOf(page);
  const crumb = [
    { label: "Home", href: "/" },
    { label: "Chennai", href: "/chennai" },
    ...(page.kind === "pillar"
      ? []
      : [{ label: parent.nav, href: pathOf(parent.slug) }]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(page, crumb)) }}
      />

      <Header />

      <main>
        <LandingHero page={page} crumb={crumb} />
        <ValueGrid page={page} />
        <FeatureSplit page={page} />
        <FactStrip page={page} />
        <Portfolio
          context={contextFor(page.slug)}
          exclude={[page.heroImage, page.featureImage]}
        />
        <Reviews />
        <FaqTwoCol page={page} />
        <RelatedLinks page={page} />
        <CtaBand />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* JSON-LD — Service + FAQPage + BreadcrumbList                        */
/* ------------------------------------------------------------------ */
function schema(page: LandingPage, crumb: { label: string; href: string }[]) {
  const url = `${site.url}${pathOf(page.slug)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${page.h1} ${page.h1Accent}`,
        serviceType: page.nav,
        description: page.description,
        url,
        image: `${site.url}${page.heroImage}`,
        provider: { "@id": `${site.url}/#business` },
        areaServed: { "@type": "City", name: "Chennai" },
        audience: { "@type": "Audience", audienceType: "Brides in Chennai" },
        // No aggregateRating or review here on purpose. The reviews are about
        // the studio, not about this one service, and the business node in
        // app/layout.tsx already carries them on every page. Repeating them
        // here would emit each review twice per page and would claim a rating
        // for a service that was never rated on its own.
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#business` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${site.url}${page.heroImage}`,
          caption: page.heroAlt,
        },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          ...crumb.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${site.url}${c.href}`,
          })),
          {
            "@type": "ListItem",
            position: crumb.length + 1,
            name: page.nav,
            item: url,
          },
        ],
      },
    ],
  };
}
