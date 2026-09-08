import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og";
import { artist } from "@/lib/site";

export const alt = "About Shaarmika's Bridal Studio, Kundrathur, Chennai";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "Meet the Artist",
    title: `${artist.name} — ${artist.credential}`,
    subtitle: `${artist.experience} behind the chair, and the person who actually does your face on the wedding morning.`,
    image: "/img/saree-draping-kanjivaram.jpg",
  });
}
