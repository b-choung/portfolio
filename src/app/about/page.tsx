import type { Metadata } from "next";
import SectionWrapper from "@/components/common/SectionWrapper";
import ExperienceSection from "@/components/home/experience/ExperienceSection";
import SkillsSection from "@/components/home/skills/SkillsSection";
import EducationSection from "@/components/home/education/EducationSection";
import Reveal from "@/components/common/Reveal";
import { personal } from "@/data/personal";
import { experiences } from "@/data/experience";
import { skillCategories } from "@/data/skills";
import { educations } from "@/data/education";

export const metadata: Metadata = {
  title: `A little about me. | ${personal.name}`,
  description: "실무 경력, 기술적 관심사, 협업 방식을 소개합니다.",
};

export default function AboutPage() {
  return (
    <main className="flex-1 pt-16">
      <SectionWrapper accent="butter" spacing="tight">
        {/* Plain heading */}
        <h1 className="font-display font-semibold text-5xl md:text-6xl tracking-tight text-foreground mb-8">
          A little about me.
        </h1>
        <p className="text-foreground text-lg md:text-xl leading-relaxed max-w-2xl">
          {personal.bio.split("\n").join(" ")} 메타버스 서비스 초기 설계부터
          출시·운영까지 경험하며 공통 컴포넌트와 프론트엔드 구조를 설계해왔고,
          기획·디자인 직군과의 협업 속에서 문제를 구체적인 화면으로
          풀어내는 과정을 즐깁니다.
        </p>
      </SectionWrapper>

      <Reveal>
        <ExperienceSection experiences={experiences} />
      </Reveal>

      <Reveal>
        <SkillsSection skillCategories={skillCategories} />
      </Reveal>

      <Reveal>
        <EducationSection educations={educations} />
      </Reveal>
    </main>
  );
}
