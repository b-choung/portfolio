import SectionWrapper from "@/components/common/SectionWrapper";
import { personal } from "@/data/personal";

/** Reproduces docs/references/closing-doodle.svg exactly — a lavender wavy
 * line with a lime star at its end. Purely decorative. */
function ClosingDoodle() {
  return (
    <svg viewBox="0 0 100 40" width={110} height={44} className="mx-auto" aria-hidden="true">
      <path
        d="M5 20 Q15 5 25 20 T45 20 T65 20 T85 20"
        stroke="var(--lavender-stroke)"
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M89 5 L92 12 L99 15 L92 18 L89 25 L86 18 L79 15 L86 12Z"
        fill="var(--lime)"
        stroke="var(--ink)"
        strokeWidth={1}
      />
    </svg>
  );
}

/** The page's closing beat — centered, quiet, no CTA card or pastel block. */
export default function AboutClosing() {
  return (
    <SectionWrapper spacing="loose" className="text-center">
      <ClosingDoodle />

      <h2 className="font-display font-bold text-[28px] md:text-[40px] tracking-tight text-ink mt-6 mb-6">
        Let&apos;s make something.
      </h2>

      <p className="text-sm md:text-base">
        <a href={personal.githubUrl} target="_blank" rel="noopener noreferrer" className="nav-link">
          GitHub{" "}
          <span aria-hidden="true" className="text-[0.8em]">
            ↗
          </span>
        </a>
        <span className="mx-3 text-muted-foreground" aria-hidden="true">
          ·
        </span>
        <a href={`mailto:${personal.email}`} className="nav-link">
          Email{" "}
          <span aria-hidden="true" className="text-[0.8em]">
            ↗
          </span>
        </a>
        <span className="mx-3 text-muted-foreground" aria-hidden="true">
          ·
        </span>
        <a href={personal.wobbleDoodleUrl} target="_blank" rel="noopener noreferrer" className="nav-link">
          Notes{" "}
          <span aria-hidden="true" className="text-[0.8em]">
            ↗
          </span>
        </a>
      </p>

      <p className="italic text-sm text-muted-foreground mt-10">{personal.signature}</p>
    </SectionWrapper>
  );
}
