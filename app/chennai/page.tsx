import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reviews from "@/components/Reviews";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { clustersOf, pathOf, pillars } from "@/lib/pages";
import { site } from "@/lib/site";

const description =
  "Every service from Shaarmika's Bridal Studio in Chennai — bridal makeup, wedding makeup, hairstyling, saree draping and openly listed pricing.";

export const metadata: Metadata = {
  title: { absolute: "All Bridal Services in Chennai — Makeup, Hair & Draping" },
  description,
  alternates: { canonical: "/chennai" },
  openGraph: {
    type: "website",
    url: `${site.url}/chennai`,
    title: "All Bridal Services in Chennai — Makeup, Hair & Draping",
    description,
  },
};

export default function ChennaiHub() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }}
      />

      <Header />

      <main>
        <section className="sec hub-hero">
          <div className="wrap">
            <Reveal>
              <nav className="crumbs" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">Chennai</li>
                </ol>
              </nav>
              <p className="eyebrow">All Services</p>
              <h1 className="h-sec">
                Bridal Services <em>in Chennai</em>
              </h1>
              <p className="lede">
                Five areas of work, each with its own detailed guide. Start with the one
                closest to what you are planning — every page links to the rest.
              </p>
            </Reveal>
          </div>
        </section>

        {pillars.map((p, i) => {
          const clusters = clustersOf(p.slug);
          return (
            <section className={`sec ${i % 2 === 0 ? "sec--cream" : ""}`} key={p.slug}>
              <div className="wrap">
                <Reveal className="hub-head">
                  <div>
                    <p className="eyebrow">{p.eyebrow}</p>
                    <h2 className="h-sec">
                      {p.h1} <em>{p.h1Accent}</em>
                    </h2>
                    <p className="lede">{p.intro}</p>
                  </div>
                  <a className="btn" href={pathOf(p.slug)}>
                    Read the guide
                  </a>
                </Reveal>

                {clusters.length > 0 && (
                  <div className="lp-links">
                    {clusters.map((c, ci) => (
                      <Reveal key={c.slug} delay={ci * 40}>
                        <a className="lp-link" href={pathOf(c.slug)}>
                          <span className="lp-link-t">{c.nav}</span>
                          <span className="lp-link-d">{c.eyebrow}</span>
                          <Icon name="arrow" />
                        </a>
                      </Reveal>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}

        <Reviews />
        <CtaBand />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}

function schema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${site.url}/chennai/#page`,
        url: `${site.url}/chennai`,
        name: "Bridal Services in Chennai",
        description,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${site.url}/chennai/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Chennai", item: `${site.url}/chennai` },
        ],
      },
    ],
  };
}
