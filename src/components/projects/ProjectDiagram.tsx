import { Accent } from "@/types/accent";

const ROTATION: Accent[] = ["butter", "lime", "peach"];

/** Box color cycles starting at the project's own accent, then through the
 * remaining three pastels in a fixed order — same rule for every diagram on
 * every project, so the cycle is predictable rather than hand-picked. */
function colorFor(accent: Accent, index: number) {
  const sequence = [accent, ...ROTATION.filter((c) => c !== accent)];
  return sequence[index % sequence.length];
}

interface ProjectDiagramProps {
  steps: string[];
  accent: Accent;
  className?: string;
}

/**
 * A simple labeled-box sequence connected by arrows — used both for process
 * diagrams (Upload → Map → Generate) and for plain metrics (1 → 4, 90+).
 * Pastel fill + ink stroke, same visual language as Hero/About's doodles;
 * plain HTML/CSS, no diagram library.
 */
export default function ProjectDiagram({ steps, accent, className = "" }: ProjectDiagramProps) {
  return (
    <div className={`flex flex-wrap items-center gap-x-2 gap-y-3 ${className}`} role="list">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-x-2" role="listitem">
          {i > 0 && (
            <span className="text-muted-foreground" aria-hidden="true">
              →
            </span>
          )}
          <span
            className={`accent-${colorFor(accent, i)} bg-(--accent-bg) border border-ink rounded-[4px] px-4 py-2.5 font-display font-semibold text-sm md:text-base text-ink`}
          >
            {step}
          </span>
        </div>
      ))}
    </div>
  );
}
