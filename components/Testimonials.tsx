import Icon, { Stars } from "./Icon";
import Reveal from "./Reveal";
import { contact, testimonials } from "@/lib/site";

export default function Testimonials() {
  return (
    <section className="sec" id="reviews">
      <div className="wrap">
        <Reveal className="sec-head sec-head--center">
          <p className="eyebrow eyebrow--center">Reviews</p>
          <h2 className="h-sec">
            What Our <em>Brides Say</em>
          </h2>
        </Reveal>

        <div className="tst-grid">
          {testimonials.map((t, i) => (
            <Reveal as="figure" key={t.name} className="tst" delay={i * 80}>
              <Stars />
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption>
                <footer>
                  <span className="av" aria-hidden="true">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <b>{t.name}</b>
                    <small>{t.place}, Chennai</small>
                  </span>
                </footer>
              </figcaption>
            </Reveal>
          ))}
        </div>

        <div className="pf-cta">
          <a
            className="btn btn--light"
            href={contact.social.google}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our Google reviews
          </a>
        </div>
      </div>
    </section>
  );
}
