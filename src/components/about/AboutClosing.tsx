import SectionWrapper from "@/components/common/SectionWrapper";
import WavyStarDoodle from "@/components/common/WavyStarDoodle";
import { personal } from "@/data/personal";

/** The page's closing beat — centered, quiet, no CTA card or pastel block. */
export default function AboutClosing() {
  return (
    <SectionWrapper spacing="loose" className="text-center">
      <WavyStarDoodle />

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
