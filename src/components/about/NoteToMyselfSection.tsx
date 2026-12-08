import SectionWrapper from "@/components/common/SectionWrapper";

/**
 * "A Note to Myself" — a small typography poster, not an info card. The
 * page's one deliberate visual pause: a flat Butter block with the brand
 * manifesto left-aligned and a single hand-drawn line + star underneath.
 * Reproduces docs/references/about-note-decoration.svg exactly (path,
 * relative position, non-scaling stroke), only swapping literal hex for
 * design tokens.
 */
export default function NoteToMyselfSection() {
  return (
    <SectionWrapper spacing="tight">
      <div className="bg-butter text-ink rounded-[4px] p-6 md:p-10 lg:p-16">
        <p className="font-mono text-[11px] md:text-xs tracking-[0.1em] text-muted-foreground mb-5 md:mb-6">
          A NOTE TO MYSELF
        </p>

        <p className="font-display font-bold text-[28px] md:text-[40px] lg:text-[52px] leading-[1.25] tracking-[-0.04em] text-ink text-left">
          <span className="block">Stay curious.</span>
          <span className="block">Make things.</span>
          <span className="block">Leave room for whimsy.</span>
        </p>

        <svg viewBox="0 0 300 25" className="w-full max-w-72 h-auto mt-8" aria-hidden="true">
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
      </div>
    </SectionWrapper>
  );
}
