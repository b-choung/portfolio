import { Project } from "@/types/project";
import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";
import HighlightText from "@/components/common/HighlightText";
import ProjectCard from "@/components/projects/ProjectCard";

export default function PlaygroundSection({
  projects,
}: {
  projects: Project[];
}) {
  return (
    <SectionWrapper accent="lime">
      {/* Highlight heading — one phrase carries the whimsy, not a decorative badge */}
      <div className="mb-16">
        <Eyebrow className="mb-3">The Little Lab</Eyebrow>
        <h2 className="font-display font-semibold text-4xl md:text-5xl tracking-tight text-foreground max-w-xl">
          Small ideas. <HighlightText>Big curiosity.</HighlightText>
        </h2>
        <p className="text-muted-foreground text-base mt-4 max-w-md">
          A collection of side projects, playful experiments, and what-ifs
          turned into reality.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i + 1} />
        ))}
      </div>
    </SectionWrapper>
  );
}
