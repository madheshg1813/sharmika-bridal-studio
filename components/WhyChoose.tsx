import { WaMark } from "./PlatformLogos";
import Image from "next/image";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { artist, reasons, stats, waLink } from "@/lib/site";

export default function WhyChoose() {
  return (
    <section className="sec" id="why-us">
      <div className="wrap">
        <Reveal className="why-top">
          <div className="why-panel">
            <p className="eyebrow eyebrow--light">Why Choose Us</p>
            <h2>
              Why Choose <em>Shaarmika's Bridal Studio</em>
            </h2>
            <p className="lede">
              Any studio can make you look good at 9 AM. The harder job is still
              looking like yourself at 11 PM — after the homam smoke, the garlands
              and the camera flash.
            </p>

            <blockquote className="why-quote">
              “A bride should recognise herself in her own wedding album. Our job is
              to make that version of her last eighteen hours.”
              <cite>{artist.name} · {artist.role}</cite>
            </blockquote>

            <div className="btn-row">
              <a className="btn" href={waLink} target="_blank" rel="noopener noreferrer">
                <WaMark mono />
                Free Consultation
              </a>
              <a className="btn btn--light" href="/about">
                Meet the Artist
              </a>
            </div>
          </div>

          <figure className="why-photo">
            <Image
              src="/img/saree-draping-kanjivaram.jpg"
              alt="Bride in a green Kanjivaram silk saree with kundan jewellery, styled and draped by Shaarmika's Bridal Studio in Chennai"
              fill
              sizes="(max-width: 940px) 92vw, 380px"
              quality={88}
            />
            <figcaption>
              Muhurtham look, styled on location
              <span>Kanjivaram draping · Kundan set · HD base</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal as="ul" className="why-stats">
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

        <div className="why-grid">
          {reasons.map((r, i) => (
            <Reveal key={r.title} className="why-card" delay={i * 60}>
              <span className="why-ico">
                <Icon name={r.icon} />
              </span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
