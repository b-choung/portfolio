/**
 * Reproduces docs/references/closing-doodle.svg exactly — a lavender wavy
 * line with a lime star at its end. Shared by every closing beat (About,
 * each project detail page) so they end on the same visual note.
 */
export default function WavyStarDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 40" width={110} height={44} className={`mx-auto ${className}`} aria-hidden="true">
      <path
        d="M5 20 Q15 5 25 20 T45 20 T65 20 T85 20"
        stroke="var(--lavender-stroke)"
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M89 5 L92 12 L99 15 L92 18 L89 25 L86 18 L79 15 L86 12Z"
        fill="var(--lime)"
        stroke="var(--ink)"
        strokeWidth={1}
      />
    </svg>
  );
}
