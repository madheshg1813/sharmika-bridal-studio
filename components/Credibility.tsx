import Icon from "./Icon";
import Reveal from "./Reveal";
import { GoogleLogo, JustdialLogo } from "./PlatformLogos";
import { contact } from "@/lib/site";

const platforms = [
  {
    key: "google",
    logo: <GoogleLogo />,
    name: "Google Business Profile",
    label: "Verified listing",
    text: "Read reviews left by Chennai brides, see the studio location and get directions.",
    cta: "View our Google profile",
    href: contact.social.google,
  },
  {
    key: "justdial",
    logo: <JustdialLogo />,
    name: "Justdial",
    label: "Listed since 2025",
    text: "Our full service listing, contact details and enquiry history on Justdial.",
    cta: "View our Justdial listing",
    href: contact.social.justdial,
  },
];

export default function Credibility() {
  return (
    <section className="sec" id="credibility">
      <div className="wrap">
        <Reveal className="sec-head sec-head--center">
          <p className="eyebrow eyebrow--center">Find Us Online</p>
          <h2 className="h-sec">
            Listed, Reviewed and <em>Reachable</em>
          </h2>
          <p className="lede">
            We are a real, verifiable studio in Kundrathur — check us on the
            platforms you already trust before you book.
          </p>
        </Reveal>

        <div className="cred-grid">
          {platforms.map((p, i) => (
            <Reveal key={p.key} className="cred" delay={i * 80}>
              <div className="cred-top">
                <span className="cred-logo">{p.logo}</span>
                <span className="cred-label">{p.label}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <a
                className="cred-link"
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {p.cta}
                <Icon name="arrow" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
