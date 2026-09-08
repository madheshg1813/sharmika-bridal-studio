import { Fragment } from "react";
import Image from "next/image";
import Icon, { Stars } from "@/components/Icon";
import { GoogleLogo, JustdialLogo, WaMark } from "@/components/PlatformLogos";
import { contact, heroPlatforms, telLink, waLink } from "@/lib/site";
import { pathOf, type LandingPage } from "@/lib/pages";
import { contextFor, photoAlt } from "@/lib/photos";

const platformLogo: Record<string, React.ReactNode> = {
  google: <GoogleLogo />,
  justdial: <JustdialLogo />,
};
const platformHref: Record<string, string> = {
  google: contact.social.google,
  justdial: contact.social.justdial,
};

export default function LandingHero({
  page,
  crumb,
}: {
  page: LandingPage;
  crumb: { label: string; href: string }[];
}) {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              {crumb.map((c) => (
                <li key={c.href}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
              <li aria-current="page">{page.nav}</li>
            </ol>
          </nav>

          <a
            className="badge-trust"
            href={contact.social.google}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Stars />
            {page.eyebrow} · Chennai
          </a>

          <h1>
            {page.h1} <span className="grad">{page.h1Accent}</span>
          </h1>

          <p className="hero-usp">{page.intro}</p>

          <ul className="hero-points">
            {page.points.map((p) => (
              <li key={p}>
                <span className="tick">
                  <Icon name="check" />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="btn-row">
            <a className="btn" href={waLink} target="_blank" rel="noopener noreferrer">
              <WaMark mono />
              Book Appointment
            </a>
            <a className="btn btn--light" href={telLink}>
              Call {contact.phones[0].display}
            </a>
          </div>

          <ul className="hero-cred">
            {heroPlatforms.map((p) => (
              <li key={p.key}>
                <a href={platformHref[p.key]} target="_blank" rel="noopener noreferrer">
                  <span className="hero-cred-logo">{platformLogo[p.key]}</span>
                  <span className="hero-cred-txt">
                    <b>{p.label}</b>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="hero-proof">
            {page.facts.slice(0, 3).map((f, i) => (
              <Fragment key={f.k}>
                {i > 0 && <span className="sep" aria-hidden="true" />}
                <div>
                  <div className="num">
                    <span>{f.v}</span>
                  </div>
                  <div className="lbl">{f.k}</div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="hero-vis">
          <figure className="hero-shot">
            <Image
              src={page.heroImage}
              alt={page.heroAlt}
              width={912}
              height={1368}
              priority
              fetchPriority="high"
              sizes="(max-width: 620px) 42vw, (max-width: 1000px) 200px, 230px"
              quality={92}
            />
          </figure>
          {/* Second frame reuses the page's own feature photo, so every landing
              page shows two images relevant to that specific service. It gets a
              description built from the photo registry rather than page.featureAlt,
              which FeatureSplit uses further down the same page. */}
          <figure className="hero-shot hero-shot--b">
            <Image
              src={page.featureImage}
              alt={photoAlt(page.featureImage, contextFor(page.slug))}
              width={912}
              height={1368}
              priority
              sizes="(max-width: 620px) 42vw, (max-width: 1000px) 200px, 230px"
              quality={92}
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

export { pathOf };
