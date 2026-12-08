interface DoodleUnderlineProps {
  className?: string;
  color?: string;
}

/**
 * Stretchy wavy underline — path/stroke-width match the approved
 * doodle-wave.svg asset exactly (public/doodles/). `preserveAspectRatio="none"`
 * lets it fill whatever box its className gives it (width AND height), so
 * the wave scales to match each heading's rendered width instead of needing
 * per-breakpoint tuning. Caller supplies positioning (e.g. `absolute left-0
 * -bottom-2 w-full h-3`), same convention as Doodle's underline variant.
 */
export default function DoodleUnderline({
  className = "",
  color = "var(--lavender-stroke)",
}: DoodleUnderlineProps) {
  return (
    <svg
      viewBox="0 0 260 25"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      style={{ pointerEvents: "none" }}
    >
      <path
        d="M5 12 Q30 2 55 12 T105 12 T155 12 T205 12 T255 12"
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
