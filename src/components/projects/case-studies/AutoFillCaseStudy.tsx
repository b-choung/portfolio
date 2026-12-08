import { Project } from "@/types/project";
import ProjectBackLink from "../ProjectBackLink";
import ProjectHeader from "../ProjectHeader";
import ProjectMetadata from "../ProjectMetadata";
import ProjectLinks from "../ProjectLinks";
import ProjectFigure from "../ProjectFigure";
import ProjectSection from "../ProjectSection";
import ProjectDiagram from "../ProjectDiagram";
import ProjectTakeaway from "../ProjectTakeaway";
import ProjectNavigation from "../ProjectNavigation";
import ProjectClosing from "../ProjectClosing";

const ACCENT = "lime";

/** Matches docs/references/projects/06-auto-fill.png — last in the curated
 * six, so "Up Next" points back to the full project list. */
export default function AutoFillCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="06 / THE LITTLE LAB"
            title="AUTO FILL."
            subtitle="Less repetition, more time."
            intro={project.longDescription ?? project.description}
          />

          <ProjectMetadata
            items={[
              { label: "Role / Type", value: "Frontend / Personal" },
              { label: "Period", value: project.period },
              { label: "Stack", value: project.techStack.join(" · ") },
            ]}
          />

          <ProjectLinks deployUrl={project.deployUrl} githubUrl={project.githubUrl} />

          <ProjectFigure
            accent={ACCENT}
            caption="Fig. 01"
            src={project.images?.[0]}
            alt={project.title}
            width={1672}
            height={941}
            className="mb-16 md:mb-20"
          />

          <ProjectSection eyebrow="The Little Problem" heading="Why do the same thing twice?">
            <p className="text-ink leading-relaxed max-w-prose">
              엑셀로 정리한 데이터를 Google Form에 한 줄씩 옮겨 적는 반복 작업을 줄이고 싶어서 만든
              작은 자동화 도구입니다.
            </p>
          </ProjectSection>

          <ProjectSection eyebrow="How It Works" heading="Three little steps.">
            <p className="text-ink leading-relaxed max-w-prose mb-8">
              엑셀 파일을 업로드하면 Google Form의 구조를 분석해 각 필드에 맞는 데이터를 매칭하고,
              자동으로 입력을 생성합니다.
            </p>
            <ProjectDiagram accent={ACCENT} steps={["Upload", "Map", "Generate"]} />
          </ProjectSection>

          <ProjectTakeaway eyebrow="Experiment Notes" statement="Automate the boring bits." accent={ACCENT} />
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectNavigation nextLabel="All projects" nextHref="/#work" />
        <ProjectClosing />
      </div>
    </main>
  );
}
