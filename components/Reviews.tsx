import { GoogleLogo } from "./PlatformLogos";
import { Stars } from "./Icon";
import Reveal from "./Reveal";
import { aggregate, hasReviews, reviews } from "@/lib/reviews";
import { contact, testimonials } from "@/lib/site";

const MONTH = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" });

function when(iso: string) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : MONTH.format(d);
}

/**
 * What clients say.
 *
 * Two modes, decided by whether lib/reviews.ts has been filled in:
 *
 *   real reviews present  → renders them, credited to Google, with the profile
 *                           rating in the heading. Shown on every page.
 *   no reviews yet        → the home page falls back to the written
 *                           testimonials it already carried; landing pages
 *                           render nothing at all rather than repeating
 *                           unattributed copy across 26 URLs.
 */
export default function Reviews({ fallback = false }: { fallback?: boolean }) {
  if (!hasReviews && !fallback) return null;

  const items = hasReviews
    ? reviews.map((r) => ({
        key: r.author + r.date,
        rating: r.rating,
        text: r.text,
        name: r.author,
        meta: [r.place, when(r.date)].filter(Boolean).join(" · "),
      }))
    : testimonials.map((t) => ({
        key: t.name,
        rating: 5,
        text: t.quote,
        name: t.name,
        meta: `${t.place}, Chennai`,
      }));

  return (
    <section className="sec" id="reviews">
      <div className="wrap">
        <Reveal className="sec-head sec-head--center">
          <p className="eyebrow eyebrow--center">Reviews</p>
          <h2 className="h-sec">
            What Our <em>Brides Say</em>
          </h2>

          {hasReviews && aggregate && (
            <p className="rv-agg">
              <GoogleLogo />
              <b>{aggregate.rating.toFixed(1)}</b>
              <Stars count={Math.round(aggregate.rating)} />
              <span>
                from {aggregate.count} Google review{aggregate.count === 1 ? "" : "s"}
              </span>
            </p>
          )}
        </Reveal>

        <div className="tst-grid">
          {items.map((t, i) => (
            <Reveal as="figure" key={t.key} className="tst" delay={i * 80}>
              <Stars count={t.rating} />
              <blockquote>
                <p>{t.text}</p>
              </blockquote>
              <figcaption>
                <footer>
                  <span className="av" aria-hidden="true">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <b>{t.name}</b>
                    <small>{t.meta}</small>
                  </span>
                  {hasReviews && (
                    <span className="rv-src" title="Review from Google">
                      <GoogleLogo />
                    </span>
                  )}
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
