import { GoogleLogo } from "./PlatformLogos";
import { Stars } from "./Icon";
import Reveal from "./Reveal";
import { aggregate, hasReviews, reviews } from "@/lib/reviews";
import { contact } from "@/lib/site";

const MONTH = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" });

function when(iso: string) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : MONTH.format(d);
}

/**
 * Real Google reviews, shown on every page.
 *
 * There is no placeholder path any more: if lib/reviews.ts is ever emptied,
 * this renders nothing rather than falling back to written copy. A testimonial
 * wall that nobody actually wrote is worse than no wall.
 *
 * Long reviews are clamped to a fixed number of lines so the cards stay even —
 * the full text is still in the HTML, and the profile link goes to the source.
 */
export default function Reviews() {
  if (!hasReviews) return null;

  return (
    <section className="sec" id="reviews">
      <div className="wrap">
        <Reveal className="sec-head sec-head--center">
          <p className="eyebrow eyebrow--center">Reviews</p>
          <h2 className="h-sec">
            What Our <em>Brides Say</em>
          </h2>

          {aggregate && (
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
          {reviews.map((r, i) => (
            <Reveal as="figure" key={r.author + r.date} className="tst" delay={i * 60}>
              <Stars count={r.rating} />
              <blockquote>
                <p>{r.text}</p>
              </blockquote>
              <figcaption>
                <footer>
                  <span className="av" aria-hidden="true">
                    {r.author.charAt(0).toUpperCase()}
                  </span>
                  <span>
                    <b>{r.author}</b>
                    <small>{[r.place, when(r.date)].filter(Boolean).join(" · ")}</small>
                  </span>
                  <span className="rv-src" title="Review from Google">
                    <GoogleLogo />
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
            Read all {aggregate?.count ?? reviews.length} reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
