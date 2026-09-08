import Reveal from "./Reveal";
import { steps } from "@/lib/site";

export default function Process() {
  return (
    <section className="sec sec--cream" id="process">
      <div className="wrap">
        <Reveal className="sec-head sec-head--center">
          <p className="eyebrow eyebrow--center">Our Process</p>
          <h2 className="h-sec">
            How It <em>Works</em>
          </h2>
          <p className="lede">
            Four simple steps from your first message to the last touch-up.
          </p>
        </Reveal>

        <div className="steps">
          {steps.map((s, i) => (
            <Reveal key={s.title} className="step" delay={i * 90}>
              <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
