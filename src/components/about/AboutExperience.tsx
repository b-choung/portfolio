import { Experience } from "@/types/experience";
import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";
import Doodle from "@/components/common/Doodle";
import ExperienceRow from "./ExperienceRow";

/** Structured, professional — the most "resume-like" of the four, kept
 * readable with an editorial two-column layout instead of a table. */
export default function AboutExperience({ experiences }: { experiences: Experience[] }) {
  return (
    <SectionWrapper spacing="loose">
      <header className="mb-12 md:mb-16 max-w-xl">
        <Eyebrow className="mb-4">EXPERIENCE</Eyebrow>
        <div className="flex items-center gap-3 mb-3">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-ink">
            Where I&apos;ve been.
          </h2>
          <Doodle variant="arrow" width={44} className="hidden sm:block text-muted-foreground" />
        </div>
        <p className="text-muted-foreground">A few chapters of building, learning, and growing.</p>
      </header>

      <div>
        {experiences.map((item, i) => (
          <ExperienceRow key={item.id} item={item} isLast={i === experiences.length - 1} />
        ))}
      </div>
    </SectionWrapper>
  );
}
