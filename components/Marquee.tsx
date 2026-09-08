import { marqueeItems } from "@/lib/site";

export default function Marquee() {
  // Rendered twice so the -50% keyframe loops seamlessly.
  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
