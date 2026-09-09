"use client";

import { WaMark } from "./PlatformLogos";
import { useState } from "react";
import Image from "next/image";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { services, waLink } from "@/lib/site";

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section className="sec sec--cream" id="services">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="eyebrow">What We Offer</p>
          <h2 className="h-sec">
            Services <em>We Do</em>
          </h2>
          <p className="lede">
            Makeup, hair and draping are one job, not three vendors. Here is
            everything our team handles for you.
          </p>
        </Reveal>

        <Reveal className="svc-index">
          {services.map((s, i) => (
            <article
              key={s.id}
              className={`svc-row${i === active ? " is-active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex={0}
              aria-label={s.title}
            >
              <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>

              <div className="svc-body">
                <h3>{s.title}</h3>
                <p>
                  {s.blurb}{" "}
                  <span className="svc-more">{s.blurbMore}</span>
                </p>
                <ul className="svc-tags">
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>

              <span className="svc-go" aria-hidden="true">
                <Icon name="arrow" />
              </span>

              <figure className="svc-fig">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 620px) 130px, (max-width: 940px) 170px, 460px"
                  quality={88}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </figure>
            </article>
          ))}
        </Reveal>

        <Reveal className="svc-foot">
          <p>
            Not sure which services you actually need?
            <span>
              Send us your wedding schedule — we&apos;ll tell you what is worth booking
              and what is not.
            </span>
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
