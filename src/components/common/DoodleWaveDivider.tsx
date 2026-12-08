interface DoodleWaveDividerProps {
  className?: string;
  color?: string;
}

/**
 * Full-width, low-amplitude hand-drawn divider — replaces a plain straight
 * rule where a touch of whimsy earns its place (e.g. the footer). Stretches
 * to its container via `preserveAspectRatio="none"`, same technique as
 * DoodleUnderline.
 */
export default function DoodleWaveDivider({
  className = "w-full h-3",
  color = "var(--line)",
}: DoodleWaveDividerProps) {
  return (
    <svg
      viewBox="0 0 400 16"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      style={{ pointerEvents: "none" }}
    >
      <path
        d="M2 8 Q50 1 100 8 T200 8 T300 8 T398 8"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
