import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import ThingsAboutMeSection from "@/components/about/ThingsAboutMeSection";
import NoteToMyselfSection from "@/components/about/NoteToMyselfSection";
import CurrentlyExploringSection from "@/components/about/CurrentlyExploringSection";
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
    <main className="flex-1">
      <AboutHero />

      <Reveal>
        <ThingsAboutMeSection />
      </Reveal>

      <NoteToMyselfSection />

      <Reveal>
        <ExperienceSection experiences={experiences} />
      </Reveal>

      <Reveal>
        <SkillsSection skillCategories={skillCategories} />
      </Reveal>

      <Reveal>
        <CurrentlyExploringSection />
      </Reveal>

      <Reveal>
        <EducationSection educations={educations} />
      </Reveal>
    </main>
  );
}
