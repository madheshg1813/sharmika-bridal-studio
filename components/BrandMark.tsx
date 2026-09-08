import Image from "next/image";

/**
 * Studio logo — the crowned "S" emblem, cut from the client's gold lockup
 * (Assets/logo.png) by scripts/prepare-logo.py.
 *
 * It sits on a plum disc rather than bare on the page: the artwork is gold, and
 * gold on a white header is washed out and barely legible at 50px. The disc
 * keeps the metal reading as metal at every size, and matches the plum used on
 * the dark panels.
 */
export default function BrandMark({ className = "brand-mark" }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <Image
        src="/img/logo-mark.png"
        alt=""
        width={732}
        height={732}
        priority
        sizes="50px"
        quality={92}
      />
    </span>
  );
}
