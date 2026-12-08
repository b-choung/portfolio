import { Project } from "@/types/project";
import { Accent } from "@/types/accent";
import ProjectBackLink from "./ProjectBackLink";
import ProjectHeader from "./ProjectHeader";
import ProjectMetadata from "./ProjectMetadata";
import ProjectLinks from "./ProjectLinks";
import ProjectFigure from "./ProjectFigure";
import ProjectSection from "./ProjectSection";
import ProjectNavigation from "./ProjectNavigation";
import ProjectClosing from "./ProjectClosing";

const IMAGE_SIZE: Record<string, { width: number; height: number }> = {
  "/images/projects/22percent.png": { width: 788, height: 669 },
  "/images/projects/mango.png": { width: 908, height: 520 },
};

/**
 * The shared editorial layout for projects outside the six curated case
 * studies (no bespoke sections/diagrams/takeaway — those would need a real
 * retrospective quote this phase doesn't have for these projects).
 */
export default function GenericProjectDetail({
  project,
  accent,
}: {
  project: Project;
  accent: Accent;
}) {
  const typeLabel =
    project.category === "company" ? "PROFESSIONAL PROJECT" : "THE LITTLE LAB";
  const image = project.images?.[0];
  const imageSize = image ? IMAGE_SIZE[image] : undefined;

  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow={typeLabel}
            title={project.title}
            intro={project.longDescription ?? project.description}
          />

          <ProjectMetadata
            items={[
              {
                label: "Role / Type",
                value: `Frontend / ${project.category === "company" ? "Professional" : "Personal"}`,
              },
              { label: "Period", value: project.period },
              { label: "Stack", value: project.techStack.join(" · ") },
            ]}
          />

          <ProjectLinks
            deployUrl={project.deployUrl}
            githubUrl={project.githubUrl}
          />

          <ProjectFigure
            accent={accent}
            caption={
              image
                ? "Fig. 01"
                : "Fig. 01 — 공개된 스크린샷이 없어 포인트 컬러로 대체했습니다."
            }
            src={image}
            alt={image ? project.title : undefined}
            width={imageSize?.width}
            height={imageSize?.height}
            className="mb-16 md:mb-20"
          />

          {project.highlights && project.highlights.length > 0 && (
            <ProjectSection eyebrow="Highlights" heading="What it does.">
              <ul className="space-y-3">
                {project.highlights.map((item, i) => (
                  <li key={i} className="flex gap-3 text-ink leading-relaxed">
                    <span className="text-muted-foreground shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </ProjectSection>
          )}
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectNavigation nextLabel="All projects" nextHref="/#work" />
        <ProjectClosing />
      </div>
    </main>
  );
}
