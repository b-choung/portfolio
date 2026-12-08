import { Accent } from "@/types/accent";
import ScribbleStarDoodle from "@/components/common/ScribbleStarDoodle";

interface ProjectTakeawayProps {
  eyebrow: string;
  statement: string;
  accent: Accent;
  description?: string;
}

/** Same typography-poster style as About's "A Note to Myself" — a flat
 * pastel block, left-aligned, no border/shadow, one line + a small doodle. */
export default function ProjectTakeaway({ eyebrow, statement, accent, description }: ProjectTakeawayProps) {
  return (
    <div className={`accent-${accent} bg-(--accent-bg) text-ink rounded-[4px] p-6 md:p-10 lg:p-12 mb-16 md:mb-20`}>
      <p className="font-mono text-[11px] md:text-xs tracking-[0.1em] uppercase text-muted-foreground mb-4">
        {eyebrow}
      </p>
      <p className="font-display font-bold text-[26px] sm:text-[30px] md:text-[36px] leading-[1.25] tracking-tight text-ink">
        {statement}
      </p>
      {description && <p className="text-ink/80 mt-4 max-w-xl leading-relaxed">{description}</p>}
      <ScribbleStarDoodle className="mt-8" />
    </div>
  );
}
