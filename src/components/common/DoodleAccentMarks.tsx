interface DoodleAccentMarksProps {
  className?: string;
  color?: string;
  rotate?: number;
}

/**
 * Three short hand-drawn tick marks of varying length/angle — path/stroke-
 * width match the approved doodle-accent.svg asset (public/doodles/).
 * `rotate` lets one shape serve every corner/orientation instead of needing
 * a mirrored path per placement.
 */
export default function DoodleAccentMarks({
  className = "",
  color = "var(--ink)",
  rotate = 0,
}: DoodleAccentMarksProps) {
  return (
    <svg
      viewBox="0 0 90 55"
      className={className}
      aria-hidden="true"
      style={{ pointerEvents: "none", rotate: `${rotate}deg` }}
    >
      <path
        d="M12 30 L18 12 M30 35 L42 20 M43 45 L60 39"
        fill="none"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
      />
    </svg>
  );
}
