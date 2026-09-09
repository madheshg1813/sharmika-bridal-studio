import Areas from "@/components/Areas";
import Credibility from "@/components/Credibility";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Packages from "@/components/Packages";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Reviews from "@/components/Reviews";
import WhyChoose from "@/components/WhyChoose";
import { HOME_CONTEXT } from "@/lib/photos";
import { faqs, services, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
      />

      <Header />

      <main>
        <Hero />
        <Marquee />
        <Services />
        <WhyChoose />
        <Packages />
        <Portfolio context={HOME_CONTEXT} />
        <Process />
        <Reviews />
        <Credibility />
        <Areas />
        <Faq />
        <CtaBand />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}

/**
 * FAQPage plus an ItemList of the services. The business, WebSite, WebPage and
 * Person nodes live in app/layout.tsx and are emitted on every page, so this
 * graph only adds what is specific to the home page and refers to the rest
 * by @id.
 */
function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${site.url}/#services`,
        name: "Bridal services offered in Chennai",
        itemListElement: services.map((svc, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Service",
            name: svc.title,
            description: `${svc.blurb} ${svc.blurbMore}`,
            serviceType: svc.title,
            image: `${site.url}${svc.image}`,
            provider: { "@id": `${site.url}/#business` },
            areaServed: { "@type": "City", name: "Chennai" },
          },
        })),
      },
    ],
  };
}
