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
import Testimonials from "@/components/Testimonials";
import WhyChoose from "@/components/WhyChoose";
import { faqs, site } from "@/lib/site";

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
        <Portfolio />
        <Process />
        <Testimonials />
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

function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
