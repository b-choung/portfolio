import { ReactNode } from "react";
import { Accent } from "@/types/accent";
import ScribbleStarDoodle from "@/components/common/ScribbleStarDoodle";

interface ProjectTakeawayProps {
  accent: Accent;
  children?: ReactNode;
}

// Fixed across every project — curated or generic, existing or future — so
// the Takeaway block reads as one consistent closing ritual, not a per-
// project headline. See ProjectTakeaway's eyebrow/statement discussion.
const EYEBROW = "A LITTLE TAKEAWAY";
const STATEMENT = "What I Learned";

/** Same typography-poster style as About's "A Note to Myself" — a flat
 * pastel block, left-aligned, no border/shadow, one line + a small doodle. */
export default function ProjectTakeaway({
  accent,
  children,
}: ProjectTakeawayProps) {
  return (
    <div
      className={`accent-${accent} bg-(--accent-bg) text-ink rounded-[4px] p-6 md:p-10 lg:p-12 mb-16 md:mb-20`}
    >
      <p className="font-mono text-[11px] md:text-xs tracking-[0.1em] uppercase text-muted-foreground mb-4">
        {EYEBROW}
      </p>
      <p className="font-display font-bold text-[26px] sm:text-[30px] md:text-[36px] leading-[1.25] tracking-tight text-ink">
        {STATEMENT}
      </p>
      {children && (
        <div className="text-ink/80 mt-4 max-w-xl leading-relaxed space-y-3">
          {children}
        </div>
      )}
      <ScribbleStarDoodle className="mt-8" />
    </div>
  );
}
