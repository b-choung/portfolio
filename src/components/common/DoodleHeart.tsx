interface DoodleHeartProps {
  className?: string;
  color?: string;
  size?: number;
}

/** Small hand-drawn heart — a one-off annotation, not a repeating icon. */
export default function DoodleHeart({
  className = "",
  color = "var(--peach)",
  size = 20,
}: DoodleHeartProps) {
  return (
    <svg
      viewBox="0 0 24 20"
      width={size}
      height={(size * 20) / 24}
      className={className}
      aria-hidden="true"
      style={{ pointerEvents: "none" }}
    >
      <path
        d="M12 19C12 19 2 12.5 2 6.8C2 3 5 1 8 1.5C10 1.9 11.5 3.5 12 5C12.5 3.5 14 1.9 16 1.5C19 1 22 3 22 6.8C22 12.5 12 19 12 19Z"
        fill={color}
        stroke="var(--ink)"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
    </svg>
  );
}
