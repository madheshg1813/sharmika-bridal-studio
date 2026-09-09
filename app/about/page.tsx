import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reviews from "@/components/Reviews";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { WaMark } from "@/components/PlatformLogos";
import { artist, contact, site, stats, waLink } from "@/lib/site";

const description = `Meet ${artist.name}, founder of ${site.name} in ${contact.address.locality}, Chennai — a certified makeup artist with ${artist.experience} styling brides on location.`;

export const metadata: Metadata = {
  title: { absolute: `About ${artist.name} — Bridal Makeup Artist, Chennai` },
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: `${site.url}/about`,
    title: `About ${artist.name} — Bridal Makeup Artist, Chennai`,
    description,
    // og:image is the generated card in ./opengraph-image.tsx.
  },
};

const milestones = [
  {
    year: "Trained",
    title: "Certified as a makeup artist",
    text: "Formal training in bridal makeup, skin preparation and colour matching — not a weekend course.",
  },
  {
    year: "5+ yrs",
    title: "On Chennai wedding floors",
    text: "Muhurthams, receptions, nikahs and functions — the great majority done on location rather than in a studio.",
  },
  {
    year: "Today",
    title: "Shaarmika’s Bridal Studio, Kundrathur",
    text: "Makeup, hair and draping under one pair of hands, travelling across Chennai and outstation for weddings.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()) }}
      />

      <Header />

      <main>
        {/* ---------- intro ---------- */}
        <section className="sec ab-hero">
          <div className="wrap">
            <Reveal className="ab-intro">
              <p className="eyebrow">About the Studio</p>
              <h1 className="h-sec">
                Meet <em>{artist.name}</em>
              </h1>
              <p className="lede">{artist.intro}</p>

              <div className="ab-badges">
                <span className="ab-badge">
                  <Icon name="sparkle" />
                  {artist.credential}
                </span>
                <span className="ab-badge">
                  <Icon name="clock" />
                  {artist.experience} experience
                </span>
                <span className="ab-badge">
                  <Icon name="pin" />
                  {contact.address.locality}, Chennai
                </span>
              </div>
            </Reveal>

            <Reveal className="ab-card" delay={80}>
              <span className="ab-av" aria-hidden="true">
                {artist.initials}
              </span>
              <h2>{artist.name}</h2>
              <p className="ab-role">{artist.role}</p>
              <p className="ab-note">
                {/* TODO(client): swap this monogram for a portrait of Thulasi. */}
                Every trial and every wedding morning is run by Thulasi herself.
              </p>
              <a className="btn" href={waLink} target="_blank" rel="noopener noreferrer">
                <WaMark mono />
                Talk to Thulasi
              </a>
            </Reveal>
          </div>
        </section>

        {/* ---------- story ---------- */}
        <section className="sec sec--cream">
          <div className="wrap">
            <div className="ab-story">
              <Reveal className="ab-story-copy">
                <p className="eyebrow">Our Story</p>
                <h2 className="h-sec">
                  Why one artist, <em>start to finish</em>
                </h2>
                {artist.bio.map((para) => (
                  <p key={para.slice(0, 30)}>{para}</p>
                ))}
              </Reveal>

              <Reveal as="figure" className="ab-figure" delay={100}>
                <Image
                  src="/img/saree-draping-kanjivaram.jpg"
                  alt={`Bridal look created by ${artist.name} of ${site.name} in Chennai`}
                  fill
                  sizes="(max-width: 940px) 92vw, 400px"
                  quality={88}
                />
                <figcaption>
                  Client work, styled on location
                  <span>Kanjivaram draping · Kundan set · HD base</span>
                </figcaption>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- journey ---------- */}
        <section className="sec">
          <div className="wrap">
            <Reveal className="sec-head sec-head--center">
              <p className="eyebrow eyebrow--center">The Journey</p>
              <h2 className="h-sec">
                Training, then <em>five years on the floor</em>
              </h2>
            </Reveal>

            <div className="ab-track">
              {milestones.map((m, i) => (
                <Reveal key={m.title} className="ab-step" delay={i * 90}>
                  <span className="ab-step-year">{m.year}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </Reveal>
              ))}
            </div>

            <Reveal as="ul" className="why-stats ab-stats">
              {stats.map((s) => (
                <li key={s.t}>
                  <div className="n">
                    {s.n}
                    <em>{s.suffix}</em>
                  </div>
                  <div className="t">{s.t}</div>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ---------- skills ---------- */}
        <section className="sec sec--cream">
          <div className="wrap">
            <Reveal className="sec-head sec-head--center">
              <p className="eyebrow eyebrow--center">What Thulasi Does</p>
              <h2 className="h-sec">
                Trained across the <em>whole bridal look</em>
              </h2>
              <p className="lede">
                Makeup is only part of it. Hair, draping and skin prep are handled by
                the same artist, which is why the pieces actually match on the day.
              </p>
            </Reveal>

            <Reveal as="ul" className="ab-skills">
              {artist.skills.map((sk) => (
                <li key={sk}>
                  <span className="tick">
                    <Icon name="check" />
                  </span>
                  {sk}
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        <Reviews />
        <CtaBand />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}

function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/about#thulasi`,
    name: artist.name,
    jobTitle: artist.role,
    description,
    knowsAbout: artist.skills,
    worksFor: { "@id": `${site.url}/#business` },
    address: {
      "@type": "PostalAddress",
      addressLocality: contact.address.locality,
      addressRegion: contact.address.region,
      addressCountry: contact.address.country,
    },
  };
}
