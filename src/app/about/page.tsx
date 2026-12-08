import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import ThingsAboutMeSection from "@/components/about/ThingsAboutMeSection";
import HowIWorkSection from "@/components/about/HowIWorkSection";
import NoteToMyselfSection from "@/components/about/NoteToMyselfSection";
import AboutExperience from "@/components/about/AboutExperience";
import AboutToolbox from "@/components/about/AboutToolbox";
import AboutExploring from "@/components/about/AboutExploring";
import AboutEducation from "@/components/about/AboutEducation";
import AboutClosing from "@/components/about/AboutClosing";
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

      <Reveal>
        <HowIWorkSection />
      </Reveal>

      <NoteToMyselfSection />

      <Reveal>
        <AboutExperience experiences={experiences} />
      </Reveal>

      <Reveal>
        <AboutToolbox skillCategories={skillCategories} />
      </Reveal>

      <Reveal>
        <AboutExploring />
      </Reveal>

      <Reveal>
        <AboutEducation educations={educations} />
      </Reveal>

      <Reveal>
        <AboutClosing />
      </Reveal>
    </main>
  );
}
