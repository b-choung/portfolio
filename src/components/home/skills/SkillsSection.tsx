import { SkillCategory } from "@/types/skill";
import SectionWrapper from "@/components/common/SectionWrapper";
import SkillGroup from "./SkillGroup";

export default function SkillsSection({
  skillCategories,
}: {
  skillCategories: SkillCategory[];
}) {
  return (
    <SectionWrapper accent="lime" spacing="tight">
      {/* Plain heading — typography only */}
      <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight text-foreground mb-10">
        기술 스택
      </h2>
      <div className="max-w-2xl">
        {skillCategories.map((category) => (
          <SkillGroup key={category.id} category={category} />
        ))}
      </div>
    </SectionWrapper>
  );
}
