import Image from "next/image";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { contact, portfolio } from "@/lib/site";

export default function Portfolio() {
  return (
    <section className="sec" id="portfolio">
      <div className="wrap">
        <Reveal className="sec-head sec-head--center">
          <p className="eyebrow eyebrow--center">Our Work</p>
          <h2 className="h-sec">
            Our Recent <em>Bridal Work</em>
          </h2>
          <p className="lede">
            Real brides, styled on location across Chennai — no retouching.
          </p>
        </Reveal>

        <Reveal className="pf-wall">
          {portfolio.map((shot) => (
            <figure key={shot.src}>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.w}
                height={shot.h}
                sizes="(max-width: 760px) 46vw, (max-width: 1080px) 31vw, 285px"
                quality={78}
              />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </Reveal>

        <div className="pf-cta">
          <a
            className="btn btn--light"
            href={contact.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            See more on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
