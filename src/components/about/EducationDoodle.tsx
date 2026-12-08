type EducationDoodleVariant = "university" | "training";

/**
 * Reproduces docs/references/university-doodle.svg and training-doodle.svg
 * exactly (path, viewBox, transform, rotation) — only literal hex swapped
 * for design tokens. Purely decorative, placed beside each education row.
 */
export default function EducationDoodle({ variant }: { variant: EducationDoodleVariant }) {
  if (variant === "university") {
    return (
      <svg viewBox="0 0 50 55" className="w-11 md:w-14 h-auto shrink-0" aria-hidden="true">
        <g transform="translate(25 27) rotate(-7)">
          <path d="M-17 -22 L17 -22 L17 22 L-17 22Z" fill="var(--lavender)" stroke="var(--ink)" strokeWidth={1.2} />
          <path
            d="M-10 -22 L-10 22 M-4 -12 L10 -12 M-4 -6 L10 -6 M-4 0 L6 0"
            stroke="var(--ink)"
            strokeWidth={1.2}
            strokeLinecap="round"
          />
          <path d="M5 -22 L12 -22 L12 -5 L8.5 -9 L5 -5Z" fill="var(--butter)" stroke="var(--ink)" strokeWidth={0.8} />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 50 55" className="w-11 md:w-14 h-auto shrink-0" aria-hidden="true">
      <g transform="translate(25 27) rotate(5)">
        <rect x="-18" y="-21" width={36} height={42} rx={1} fill="var(--lime)" stroke="var(--ink)" strokeWidth={1.2} />
        <path
          d="M-10 -10 L10 -10 M-10 -3 L10 -3 M-10 4 L4 4"
          stroke="var(--ink)"
          strokeWidth={1.2}
          strokeLinecap="round"
        />
        <circle cx={9} cy={13} r={6} fill="var(--butter)" stroke="var(--ink)" />
      </g>
    </svg>
  );
}
