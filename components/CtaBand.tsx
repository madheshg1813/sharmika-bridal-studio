import Icon from "./Icon";
import Reveal from "./Reveal";
import { bookHref, contact } from "@/lib/site";

/**
 * The booking band near the foot of every page, at #book. Its button — like
 * every other booking CTA on the site — opens the enquiry pop-up
 * (components/EnquiryModal.tsx).
 */
export default function CtaBand() {
  return (
    <section className="sec" id="book">
      <div className="wrap">
        <Reveal className="cta">
          <p className="eyebrow eyebrow--light eyebrow--center">Get In Touch</p>
          <h2>
            Book Your <em>Wedding Date</em>
          </h2>
          <p>
            Tell us your date and venue. We reply the same day with availability
            and a clear price — no obligation.
          </p>

          <div className="btn-row">
            <a className="btn" href={bookHref}>
              Check My Date
            </a>
          </div>

          <ul className="cta-points">
            <li>
              <Icon name="check" />
              Same-day reply to every enquiry
            </li>
            <li>
              <Icon name="check" />
              One clear price, agreed before you book
            </li>
            <li>
              <Icon name="clock" />
              {contact.hours}
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
