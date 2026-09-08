import Reveal from "./Reveal";
import { areas, contact } from "@/lib/site";

export default function Areas() {
  return (
    <section className="sec sec--cream" id="areas">
      <div className="wrap">
        <Reveal className="sec-head sec-head--center">
          <p className="eyebrow eyebrow--center">Where We Travel</p>
          <h2 className="h-sec">
            Areas We Serve <em>in Chennai</em>
          </h2>
          <p className="lede">
            Based in {contact.address.locality} and booked regularly across the city
            and the outskirts. If your venue is not on this list, ask anyway — we
            travel outstation for weddings too.
          </p>
        </Reveal>

        <Reveal as="ul" className="areas">
          {areas.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
