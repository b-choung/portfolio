/**
 * Reproduces docs/references/about-note-decoration.svg exactly — an ink
 * scribble line with a small lavender four-point star at its end. Shared by
 * every "typography poster" block (About's Note to Myself, each project's
 * Takeaway) so they read as the same brand voice.
 */
export default function ScribbleStarDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 25" className={`w-full max-w-72 h-auto ${className}`} aria-hidden="true">
      <path
        d="M3 6 Q65 18 127 8 T242 10"
        stroke="var(--ink)"
        strokeWidth={1.5}
        strokeLinecap="round"
        fill="none"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M280 1 L284 8 L294 12 L284 16 L280 24 L276 16 L266 12 L276 8Z"
        fill="var(--lavender)"
        stroke="var(--ink)"
        strokeWidth={1.2}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
