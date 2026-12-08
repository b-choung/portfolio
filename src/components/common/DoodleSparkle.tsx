interface DoodleSparkleProps {
  className?: string;
  color?: string;
  size?: number;
}

/** Small four-point sparkle — a twinkle accent, not a full star sticker. */
export default function DoodleSparkle({
  className = "",
  color = "var(--butter)",
  size = 24,
}: DoodleSparkleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      style={{ pointerEvents: "none" }}
    >
      <path
        d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z"
        fill={color}
        stroke="var(--ink)"
        strokeWidth={1}
        strokeLinejoin="round"
      />
    </svg>
  );
}
