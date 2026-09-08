import {
  ArrowRight,
  Aperture,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Droplets,
  IndianRupee,
  MapPin,
  Menu,
  MessageCircle,
  Palette,
  Phone,
  Sparkles,
  Star,
  Truck,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";

import type { IconName } from "@/lib/site";

/**
 * Every icon on the site comes from lucide-react.
 *
 * lucide 1.x removed all brand glyphs, so there is no WhatsApp, Instagram or
 * Google mark available. The closest neutral equivalents are used instead:
 *   whatsapp  -> MessageCircle
 *   instagram -> Aperture
 *   google    -> MapPin (the Business Profile is a map listing)
 */
const icons: Record<IconName, LucideIcon> = {
  star: Star,
  check: Check,
  phone: Phone,
  whatsapp: MessageCircle,
  instagram: Aperture,
  arrow: ArrowRight,
  pin: MapPin,
  clock: Clock,
  sparkle: Sparkles,
  user: UserRound,
  van: Truck,
  drop: Droplets,
  palette: Palette,
  rupee: IndianRupee,
  google: MapPin,
  calendar: CalendarDays,
  menu: Menu,
  close: X,
  chevron: ChevronDown,
};

export default function Icon({
  name,
  className,
  fill = false,
}: {
  name: IconName;
  className?: string;
  /** Solid variant — used for rating stars. */
  fill?: boolean;
}) {
  const Glyph = icons[name];
  return (
    <Glyph
      className={className}
      aria-hidden="true"
      focusable="false"
      strokeWidth={2.1}
      absoluteStrokeWidth
      fill={fill ? "currentColor" : "none"}
    />
  );
}

export function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="stars" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <Icon key={i} name="star" fill />
      ))}
    </span>
  );
}
