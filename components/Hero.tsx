import { GoogleLogo, JustdialLogo, WaMark } from "./PlatformLogos";
import { Fragment } from "react";
import Image from "next/image";
import Icon, { Stars } from "./Icon";
import {
  contact,
  heroPlatforms,
  heroPoints,
  heroProof,
  telLink,
  waLink,
} from "@/lib/site";

const platformLogo: Record<string, React.ReactNode> = {
  google: <GoogleLogo />,
  justdial: <JustdialLogo />,
};

const platformHref: Record<string, string> = {
  google: contact.social.google,
  justdial: contact.social.justdial,
};

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-copy">
          <a
            className="badge-trust"
            href={contact.social.google}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Stars />
            Trusted by brides across Chennai
          </a>

          <h1>
            Your Complete <span className="grad">Bridal Studio</span> in Chennai
          </h1>

          <p className="hero-usp">
            Makeup, hairstyling, saree draping and pre-bridal care under one roof —
            brought to your home or venue anywhere in Chennai.
          </p>

          <ul className="hero-points">
            {heroPoints.map((p) => (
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
                  {p.rating ? (
                    <span className="hero-cred-txt">
                      <b>{p.rating}</b>
                      <Stars />
                      <small>
                        {p.name}
                        {p.count ? ` · ${p.count} reviews` : ""}
                      </small>
                    </span>
                  ) : (
                    <span className="hero-cred-txt">
                      <b>{p.label}</b>
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="hero-proof">
            {heroProof.map((p, i) => (
              <Fragment key={p.label}>
                {i > 0 && <span className="sep" aria-hidden="true" />}
                <div>
                  <div className="num">
                    <span>{p.num}</span>
                  </div>
                  <div className="lbl">{p.label}</div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="hero-vis">
          <figure className="hero-shot">
            <Image
              src="/img/hero-bridal-makeup-artist-chennai.jpg"
              alt="Bride in a blue Kanjivaram saree with HD bridal makeup and kundan jewellery by Shaarmika's Bridal Studio, Chennai"
              width={912}
              height={1368}
              priority
              fetchPriority="high"
              sizes="(max-width: 620px) 42vw, (max-width: 1000px) 200px, 230px"
              quality={92}
            />
          </figure>
          <figure className="hero-shot hero-shot--b">
            <Image
              src="/img/hero-traditional-bridal-look.jpg"
              alt="Bride in a magenta silk saree with a navy peacock border and layered Lakshmi temple jewellery, styled in Kundrathur, Chennai"
              width={853}
              height={1280}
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
