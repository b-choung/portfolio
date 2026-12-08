import { Experience } from "@/types/experience";
import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";
import ExperienceItem from "./ExperienceItem";

export default function ExperienceSection({
  experiences,
}: {
  experiences: Experience[];
}) {
  return (
    <SectionWrapper accent="peach" spacing="tight">
      {/* Editorial split heading */}
      <div className="flex items-end justify-between gap-6 mb-12">
        <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight text-foreground">
          경력
        </h2>
        <Eyebrow>Experience</Eyebrow>
      </div>
      <div className="max-w-3xl">
        {experiences.map((item, i) => (
          <ExperienceItem
            key={item.id}
            item={item}
            isLast={i === experiences.length - 1}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
