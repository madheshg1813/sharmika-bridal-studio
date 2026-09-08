/**
 * Cloudinary loader.
 *
 * Only wired up when NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is set — see the
 * conditional in next.config.ts. A custom loader disables Next's own
 * /_next/image route entirely, so this file must never be the active loader
 * while images are still being served locally.
 */

import { snapQuality } from "./image-config";

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const FOLDER = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER || "shaarmika";

type LoaderArgs = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width, quality }: LoaderArgs): string {
  // Already absolute, or misconfigured: hand back the original so the image
  // still renders (unoptimised) rather than 404ing.
  if (!CLOUD || /^https?:\/\//.test(src)) return src;

  // /img/bridal-hd-makeup.jpg  ->  shaarmika/bridal-hd-makeup
  const publicId = src
    .replace(/^\/+/, "")
    .replace(/^img\//, "")
    .replace(/\.(jpe?g|png|webp|avif)$/i, "");

  // The separator MUST be a percent-encoded comma. `srcset` is itself a
  // comma-separated list, so a raw comma inside the URL makes the browser
  // split one candidate into several broken ones — it silently picks the
  // wrong width, and some candidates resolve to garbage like `/upload/f_auto`.
  // Cloudinary treats %2C and , identically, so this costs nothing.
  const transforms = [
    "f_auto", // AVIF / WebP negotiated at the edge
    `q_${snapQuality(quality)}`,
    `w_${width}`,
    "c_limit", // never upscale past the source
    "dpr_auto",
  ].join("%2C");

  return `https://res.cloudinary.com/${CLOUD}/image/upload/${transforms}/${FOLDER}/${publicId}`;
}
