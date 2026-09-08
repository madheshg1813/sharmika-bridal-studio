import { WaMark } from "./PlatformLogos";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { contact, waLink } from "@/lib/site";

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
            Send us your date and venue on WhatsApp. We reply the same day with
            availability and a clear price.
          </p>

          <div className="btn-row">
            <a className="btn" href={waLink} target="_blank" rel="noopener noreferrer">
              <WaMark mono />
              WhatsApp Us Now
            </a>
            <a className="btn btn--light" href={`tel:${contact.phones[0].tel}`}>
              Call the Studio
            </a>
          </div>

          <div className="cta-phones">
            {contact.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`}>
                <Icon name="phone" />
                {p.display}
              </a>
            ))}
            <span className="cta-hours">{contact.hours}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
