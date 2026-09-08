import BrandMark from "./BrandMark";
import { WaMark } from "./PlatformLogos";
import Icon from "./Icon";
import { navTree } from "@/lib/pages";
import { areas, artist, contact, site } from "@/lib/site";

const menu = navTree();

export default function Footer() {
  const { address } = contact;

  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-top">
          <div>
            <div className="brand">
              <BrandMark />
              <span className="brand-txt">
                <span className="brand-name">Shaarmika's</span>
                <span className="brand-sub">Bridal Studio</span>
              </span>
            </div>
            <p className="ft-about">
              On-location bridal makeup, hairstyling and saree draping across Chennai
              — run out of {address.locality}, and trusted with the morning nobody
              gets to redo.
            </p>

            <p className="ft-artist">
              <span className="ft-artist-av" aria-hidden="true">
                {artist.initials}
              </span>
              <span>
                <b>{artist.name}</b>
                <small>
                  {artist.credential} · {artist.experience} experience
                </small>
              </span>
            </p>
            <div className="ft-social">
              <a href={contact.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Icon name="instagram" />
              </a>
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <WaMark mono />
              </a>
              <a href={contact.social.google} target="_blank" rel="noopener noreferrer" aria-label="Google Business Profile">
                <Icon name="google" />
              </a>
              <a href={`tel:${contact.phones[0].tel}`} aria-label="Call the studio">
                <Icon name="phone" />
              </a>
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <a href="/chennai">All bridal services</a>
              </li>
              {menu.map((m) => (
                <li key={m.href}>
                  <a href={m.href}>{m.label}</a>
                </li>
              ))}
              <li>
                <a href="/about">About Thulasi</a>
              </li>
              <li>
                <a href={contact.social.justdial} target="_blank" rel="noopener noreferrer">
                  Justdial listing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Visit &amp; Contact</h4>
            <address>
              {address.street}
              <br />
              {address.locality}, {address.city}
              <br />
              {address.region} {address.postalCode}
            </address>
            <ul style={{ marginTop: "16px" }}>
              {contact.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`}>{p.display}</a>
                </li>
              ))}
              <li>{contact.hours}</li>
            </ul>
          </div>
        </div>

        <div className="ft-silo">
          {menu
            .filter((m) => m.children && m.children.length > 0)
            .map((m) => (
              <div key={m.href}>
                <h4>
                  <a href={m.href}>{m.label}</a>
                </h4>
                <ul>
                  {m.children!.map((c) => (
                    <li key={c.href}>
                      <a href={c.href}>{c.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>

        <p style={{ marginTop: "36px", fontSize: ".84rem", lineHeight: 1.7, opacity: 0.72 }}>
          <strong style={{ color: "#fff", fontWeight: 700 }}>Areas we serve:</strong>{" "}
          {areas.join(" · ")} — and outstation weddings on request.
        </p>

        <div className="ft-bot">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>Bridal studio in {address.locality}, Chennai.</p>
        </div>
      </div>
    </footer>
  );
}
