interface DoodleCurvedArrowProps {
  className?: string;
  color?: string;
  width?: number;
}

/**
 * Hand-drawn curved arrow pointing into a CTA — path matches the approved
 * doodle-arrow.svg asset (public/doodles/) exactly. Kept separate from the
 * shared `Doodle` component's "arrow" variant, which is also used on the
 * About page and must not change here.
 */
export default function DoodleCurvedArrow({
  className = "",
  color = "var(--ink)",
  width = 60,
}: DoodleCurvedArrowProps) {
  const height = width * (55 / 90);
  return (
    <svg
      viewBox="0 0 90 55"
      width={width}
      height={height}
      className={className}
      aria-hidden="true"
      style={{ pointerEvents: "none" }}
    >
      <path
        d="M5 15 C38 3 55 32 37 32 C23 30 48 7 78 43 L65 39 M78 43 L80 29"
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
