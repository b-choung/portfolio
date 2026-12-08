import { Project } from "@/types/project";
import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";
import ProjectRow from "@/components/projects/ProjectRow";

export default function SelectedWorkSection({
  projects,
}: {
  projects: Project[];
}) {
  return (
    <SectionWrapper accent="lavender">
      {/* Editorial split heading — title left, description right */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
        <div>
          <Eyebrow className="mb-3">Selected Work</Eyebrow>
          <h2 className="font-display font-semibold text-4xl md:text-5xl tracking-tight text-foreground">
            Things I&apos;ve built.
          </h2>
        </div>
        <p className="text-muted-foreground text-base max-w-sm md:text-right">
          A collection of products I&apos;ve helped bring to life.
        </p>
      </div>

      <div>
        {projects.map((project, i) => (
          <ProjectRow
            key={project.id}
            project={project}
            isLast={i === projects.length - 1}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
