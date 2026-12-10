import Icon from "./Icon";
import { bookHref, contact } from "@/lib/site";

/**
 * Always-visible booking shortcuts. Both jump to the enquiry form (#book) —
 * the site offers no call or WhatsApp route.
 */
export default function FloatingActions() {
  return (
    <>
      <div className="fab">
        <a className="enq-fab" href={bookHref} aria-label="Send an enquiry">
          <Icon name="calendar" />
        </a>
        <a className="ig" href={contact.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <Icon name="instagram" />
        </a>
      </div>

      <nav className="mbar" aria-label="Quick booking">
        <a className="book" href={bookHref}>
          <Icon name="calendar" />
          Check My Date
        </a>
      </nav>
    </>
  );
}
