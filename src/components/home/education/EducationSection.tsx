import { Education } from "@/types/education";
import SectionWrapper from "@/components/common/SectionWrapper";
import EducationItem from "./EducationItem";

export default function EducationSection({
  educations,
}: {
  educations: Education[];
}) {
  return (
    <SectionWrapper accent="lavender" spacing="tight">
      {/* Plain heading */}
      <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight text-foreground mb-8">
        학력 및 교육
      </h2>
      <div className="max-w-2xl">
        {educations.map((item) => (
          <EducationItem key={item.id} item={item} />
        ))}
      </div>
    </SectionWrapper>
  );
}
