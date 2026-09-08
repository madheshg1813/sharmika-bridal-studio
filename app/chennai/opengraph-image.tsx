import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og";

export const alt = "All bridal services in Chennai — Shaarmika's Bridal Studio";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "All Services",
    title: "Bridal Services in Chennai",
    subtitle:
      "Five areas of work — bridal makeup, wedding makeup, hair, styling and pricing — each with its own guide.",
    image: "/img/muhurtham-bridal-look.jpg",
  });
}
