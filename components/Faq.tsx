import Icon from "./Icon";
import Reveal from "./Reveal";
import { faqs } from "@/lib/site";

export default function Faq() {
  return (
    <section className="sec" id="faq">
      <div className="wrap">
        <Reveal className="sec-head sec-head--center">
          <p className="eyebrow eyebrow--center">FAQ</p>
          <h2 className="h-sec">
            Frequently Asked <em>Questions</em>
          </h2>
        </Reveal>

        <Reveal className="faq">
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary>
                <span>{f.q}</span>
                <Icon name="chevron" className="faq-chev" />
              </summary>
              <div className="a">{f.a}</div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
