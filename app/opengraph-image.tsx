import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og";

export const alt = "Bridal services in Chennai — Shaarmika's Bridal Studio";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "Kundrathur, Chennai",
    title: "Bridal Services in Chennai",
    subtitle:
      "Makeup, hairstyling, jadai alangaram and saree draping — at your home or venue. Packages from ₹7,999.",
    image: "/img/hero-bridal-makeup-artist-chennai.jpg",
  });
}
