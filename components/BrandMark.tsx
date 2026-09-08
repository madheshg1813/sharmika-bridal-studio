/**
 * Studio logo, supplied by the client (Assets/gemini-svg.svg).
 * Inlined rather than loaded from /logo.svg so the header paints with no extra
 * request. The gradient ids are namespaced; when the mark appears twice on a
 * page (header + footer) both references resolve to the same definition.
 */
export default function BrandMark({ className = "brand-mark" }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <linearGradient id="sbsWarm" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E25822" />
            <stop offset="100%" stopColor="#C2410C" />
          </linearGradient>
          <linearGradient id="sbsSoft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFBF7" />
            <stop offset="100%" stopColor="#FFF1E8" />
          </linearGradient>
        </defs>

        <circle cx="60" cy="60" r="58" fill="#FFFFFF" />
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="#FDBA74"
          strokeWidth="1.5"
          strokeDasharray="2 3"
          opacity="0.6"
        />
        <circle cx="60" cy="60" r="49" fill="url(#sbsSoft)" stroke="#FFEDD5" strokeWidth="1.5" />

        {/* Flowing S monogram */}
        <path
          d="M 72 41 C 56 36 47 44 49 53 C 51 61 70 61 72 71 C 74 82 58 89 44 82"
          fill="none"
          stroke="url(#sbsWarm)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Bindi accent */}
        <circle cx="72" cy="41" r="3.8" fill="#991B1B" />

        {/* Sparkle accent */}
        <path d="M 44 33 L 46 38 L 51 40 L 46 42 L 44 47 L 42 42 L 37 40 L 42 38 Z" fill="#D97706" />
      </svg>
    </span>
  );
}
