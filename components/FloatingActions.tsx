import { WaMark } from "./PlatformLogos";
import Icon from "./Icon";
import { contact, telLink, waLink } from "@/lib/site";

export default function FloatingActions() {
  return (
    <>
      <div className="fab">
        <a className="wa" href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <WaMark mono />
        </a>
        <a className="ig" href={contact.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <Icon name="instagram" />
        </a>
        <a className="ph" href={telLink} aria-label="Call the studio">
          <Icon name="phone" />
        </a>
      </div>

      <nav className="mbar" aria-label="Quick contact">
        <a href={telLink}>Call Now</a>
        <a className="book" href={waLink} target="_blank" rel="noopener noreferrer">
          <WaMark mono />
          Book My Date
        </a>
      </nav>
    </>
  );
}
