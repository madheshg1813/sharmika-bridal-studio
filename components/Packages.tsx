import Icon from "./Icon";
import Reveal from "./Reveal";
import { bookHref, packages } from "@/lib/site";

export default function Packages() {
  return (
    <section className="sec sec--cream" id="packages">
      <div className="wrap">
        <Reveal className="sec-head sec-head--center">
          <p className="eyebrow eyebrow--center">Pricing</p>
          <h2 className="h-sec">
            Our Bridal <em>Packages</em>
          </h2>
          <p className="lede">
            Makeup, hairstyling and draping in one price, agreed before the wedding
            day. No add-ons discovered later.
          </p>
        </Reveal>

        <div className="pk-grid">
          {packages.map((p, i) => (
            <Reveal
              key={p.tier}
              className={`pk${p.featured ? " pk--hot" : ""}`}
              delay={i * 80}
            >
              {p.featured && <span className="pk-flag">Most Booked</span>}
              <p className="pk-tier">{p.tier} Package</p>
              <h3>{p.name}</h3>
              <p className="pk-price">
                {p.price}
                <small>{p.note}</small>
              </p>
              <ul className="pk-list">
                {p.items.map((it) => (
                  <li key={it}>
                    <Icon name="check" />
                    {it}
                  </li>
                ))}
              </ul>
              {/* data-package preselects this tier in the enquiry form */}
              <a
                className={`btn${p.featured ? "" : " btn--light"}`}
                href={bookHref}
                data-package={p.tier}
              >
                Book {p.tier}
              </a>
            </Reveal>
          ))}
        </div>

        <p className="pk-note">
          Prices are for the bride. Family and bridesmaid makeup, extra ceremony
          looks and outstation travel are quoted separately — <b>always before you
          confirm</b>, never on the day.
        </p>
      </div>
    </section>
  );
}
