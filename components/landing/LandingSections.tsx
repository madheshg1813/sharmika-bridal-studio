import Image from "next/image";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { WaMark } from "@/components/PlatformLogos";
import { waLink } from "@/lib/site";
import { linksFor, pathOf, type LandingPage } from "@/lib/pages";

/* ------------------------------------------------------------------ */
/* Section 2 — what you actually get                                   */
/* ------------------------------------------------------------------ */
export function ValueGrid({ page }: { page: LandingPage }) {
  return (
    <section className="sec sec--cream">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="eyebrow">{page.valueEyebrow}</p>
          <h2 className="h-sec">
            {page.valueTitle} <em>{page.valueAccent}</em>
          </h2>
          <p className="lede">{page.valueLead}</p>
        </Reveal>

        <div className="why-grid">
          {page.values.map((v, i) => (
            <Reveal key={v.title} className="why-card" delay={i * 60}>
              <span className="why-ico">
                <Icon name={v.icon} />
              </span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 3 — editorial split: image + numbered detail                */
/* ------------------------------------------------------------------ */
export function FeatureSplit({ page }: { page: LandingPage }) {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="lp-split">
          <Reveal className="lp-split-copy">
            <p className="eyebrow">{page.featureEyebrow}</p>
            <h2 className="h-sec">
              {page.featureTitle} <em>{page.featureAccent}</em>
            </h2>
            <p className="lede">{page.featureLead}</p>

            <ol className="lp-steps">
              {page.featureList.map((f, i) => (
                <li key={f.label}>
                  <span className="lp-step-n">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{f.label}</h3>
                    <p>{f.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal as="figure" className="lp-split-fig" delay={100}>
            <Image
              src={page.featureImage}
              alt={page.featureAlt}
              fill
              sizes="(max-width: 1000px) 92vw, 400px"
              quality={88}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 4 — at-a-glance facts                                       */
/* ------------------------------------------------------------------ */
export function FactStrip({ page }: { page: LandingPage }) {
  return (
    <section className="sec sec--tight">
      <div className="wrap">
        <Reveal as="ul" className="lp-facts">
          {page.facts.map((f) => (
            <li key={f.k}>
              <span className="lp-fact-v">{f.v}</span>
              <span className="lp-fact-k">{f.k}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 5 — eight FAQs in two columns                               */
/* ------------------------------------------------------------------ */
export function FaqTwoCol({ page }: { page: LandingPage }) {
  const half = Math.ceil(page.faqs.length / 2);
  const cols = [page.faqs.slice(0, half), page.faqs.slice(half)];

  return (
    <section className="sec sec--cream" id="faq">
      <div className="wrap">
        <Reveal className="sec-head sec-head--center">
          <p className="eyebrow eyebrow--center">FAQ</p>
          <h2 className="h-sec">
            {page.nav} — <em>Questions</em>
          </h2>
        </Reveal>

        <Reveal className="faq faq--two">
          {cols.map((col, ci) => (
            <div className="faq-col" key={ci}>
              {col.map((f, i) => (
                <details key={f.q} open={ci === 0 && i === 0}>
                  <summary>
                    <span>{f.q}</span>
                    <Icon name="chevron" className="faq-chev" />
                  </summary>
                  <div className="a">{f.a}</div>
                </details>
              ))}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 6 — the interlinking block                                  */
/* ------------------------------------------------------------------ */
export function RelatedLinks({ page }: { page: LandingPage }) {
  const { up, siblings, extra } = linksFor(page);
  const cards = [...siblings, ...extra];

  return (
    <section className="sec">
      <div className="wrap">
        <Reveal className="sec-head sec-head--center">
          <p className="eyebrow eyebrow--center">Explore More</p>
          <h2 className="h-sec">
            {page.kind === "pillar" ? "Everything under " : "Related "}
            <em>{page.kind === "pillar" ? page.nav : "services"}</em>
          </h2>
        </Reveal>

        {up && (
          <Reveal className="lp-up">
            <a href={pathOf(up.slug)}>
              <span className="lp-up-k">Back to the main guide</span>
              <span className="lp-up-v">
                {up.nav} in Chennai
                <Icon name="arrow" />
              </span>
            </a>
          </Reveal>
        )}

        <div className="lp-links">
          {cards.map((c, i) => (
            <Reveal key={c.slug} delay={i * 40}>
              <a className="lp-link" href={pathOf(c.slug)}>
                <span className="lp-link-t">{c.nav}</span>
                <span className="lp-link-d">{c.eyebrow}</span>
                <Icon name="arrow" />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="svc-foot">
          <p>
            Not sure which service you need?
            <span>Send your wedding date and we will tell you what is worth booking.</span>
          </p>
          <a className="btn" href={waLink} target="_blank" rel="noopener noreferrer">
            <WaMark mono />
            Ask on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
