import { Education } from "@/types/education";
import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";
import EducationDoodle from "./EducationDoodle";

const TYPE_LABEL: Record<Education["category"], string> = {
  degree: "University",
  course: "Professional Training",
  certificate: "Professional Training",
};

const TYPE_ICON: Record<Education["category"], "university" | "training"> = {
  degree: "university",
  course: "training",
  certificate: "training",
};

/** Document-style list — a recognizable name leads (school for a degree,
 * the course itself for training), everything else follows underneath. */
export default function AboutEducation({
  educations,
}: {
  educations: Education[];
}) {
  return (
    <SectionWrapper spacing="loose">
      <header className="mb-10 md:mb-14 max-w-xl">
        <Eyebrow className="mb-4">EDUCATION</Eyebrow>
        <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-ink mb-3">
          Always a student.
        </h2>
        <p className="text-muted-foreground">
          Learning didn&apos;t stop at graduation.
        </p>
      </header>

      <div className="max-w-2xl">
        {educations.map((item) => {
          const isDegree = item.category === "degree";
          const heading = isDegree ? item.institution : item.title;
          const subtext = isDegree ? item.title : item.institution;

          return (
            <div
              key={item.id}
              className="flex items-start gap-4 md:gap-6 py-6 md:py-8 border-b border-border last:border-0"
            >
              <EducationDoodle variant={TYPE_ICON[item.category]} />
              <div>
                <p className="font-mono text-[11px] md:text-xs tracking-widest uppercase text-muted-foreground mb-1.5">
                  {TYPE_LABEL[item.category]}
                </p>
                <h3 className="font-display font-semibold text-[22px] md:text-2xl text-ink mb-1">
                  {heading}
                </h3>
                <p className="text-ink text-[15px] md:text-base">{subtext}</p>
                {item.description && (
                  <p className="text-sm text-muted-foreground mt-1.5 max-w-full leading-relaxed">
                    {item.description}
                  </p>
                )}
                <p className="font-mono text-xs text-muted-foreground mt-2">
                  {item.period}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
