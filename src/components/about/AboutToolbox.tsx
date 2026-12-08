import { SkillCategory } from "@/types/skill";
import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";
import IrregularHighlight from "@/components/common/IrregularHighlight";

const ACCENTS = ["lavender", "peach", "lime", "butter"] as const;

/** A small, static version of Hero's lavender code sticker — same path
 * data, shape, and stroke weight, just recolored and unrotated down. */
function ToolboxMark() {
  return (
    <svg viewBox="-42 -46 82 90" width={34} height={37} className="shrink-0 hidden sm:block" aria-hidden="true">
      <g transform="rotate(9)">
        <path
          d="M-39 -32 Q0 -44 37 -28 L40 29 Q5 42 -39 29Z"
          fill="var(--butter)"
          stroke="var(--ink)"
          strokeWidth={1.5}
        />
        <path
          d="M-17 -9 L-28 0 L-17 9 M17 -9 L28 0 L17 9 M6 -17 L-6 17"
          fill="none"
          stroke="var(--ink)"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/** Typography-first — categories read like a list, not a grid of chips. */
export default function AboutToolbox({ skillCategories }: { skillCategories: SkillCategory[] }) {
  return (
    <SectionWrapper spacing="loose">
      <header className="mb-10 md:mb-14 max-w-xl">
        <Eyebrow className="mb-4">TECH STACK</Eyebrow>
        <div className="flex items-center gap-3 mb-3">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
            <IrregularHighlight color="var(--lavender)" className="px-1">
              My little toolbox.
            </IrregularHighlight>
          </h2>
          <ToolboxMark />
        </div>
        <p className="text-muted-foreground">The tools I reach for when making things.</p>
      </header>

      <div className="max-w-2xl">
        {skillCategories.map((category, i) => (
          <div
            key={category.id}
            className="flex items-start gap-4 py-5 border-b border-border last:border-0"
          >
            <span
              className={`accent-${ACCENTS[i % ACCENTS.length]} mt-1.5 w-3 h-3 shrink-0 bg-(--accent-bg)`}
              aria-hidden="true"
            />
            <div>
              <p className="font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                {category.label}
              </p>
              <p className="text-ink leading-relaxed">{category.skills.join(" · ")}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
