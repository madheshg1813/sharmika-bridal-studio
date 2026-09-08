import Image from "next/image";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { HOME_CONTEXT, photoAlt } from "@/lib/photos";
import { contact, portfolio } from "@/lib/site";

/**
 * The same twelve photographs appear on all 29 pages. `context` is the keyword
 * phrase of the page they are on, which is appended to each photo's factual
 * description — so no alt string is repeated across the site while every one of
 * them still describes the actual picture.
 */
export default function Portfolio({
  context = HOME_CONTEXT,
  exclude = [],
}: {
  context?: string;
  /** Photos the page already shows above — dropped so nothing repeats. */
  exclude?: string[];
}) {
  const shots = portfolio.filter((s) => !exclude.includes(s.src));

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
          {shots.map((shot) => (
            <figure key={shot.src}>
              <Image
                src={shot.src}
                alt={photoAlt(shot.src, context)}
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
