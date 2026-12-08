import { Project } from "@/types/project";
import ProjectBackLink from "../ProjectBackLink";
import ProjectHeader from "../ProjectHeader";
import ProjectMetadata from "../ProjectMetadata";
import ProjectLinks from "../ProjectLinks";
import ProjectFigure from "../ProjectFigure";
import ProjectSection from "../ProjectSection";
import ProjectGallery from "../ProjectGallery";
import ProjectDiagram from "../ProjectDiagram";
import ProjectTakeaway from "../ProjectTakeaway";
import ProjectNavigation from "../ProjectNavigation";
import ProjectClosing from "../ProjectClosing";

const ACCENT = "butter";

const APPS = [
  { name: "Task Board", description: "칸반 보드로 할 일을 관리합니다.", accent: "lavender" },
  { name: "Timer", description: "집중하는 시간을 측정합니다.", accent: "lime" },
  { name: "Goal Tracker", description: "목표 진행 상황을 기록합니다.", accent: "peach" },
  { name: "Mood Tracker", description: "오늘의 기분을 기록합니다.", accent: "butter" },
  { name: "Flower Picks", description: "기분에 어울리는 꽃을 추천합니다.", accent: "lavender" },
  { name: "Memo", description: "짧은 메모를 남깁니다.", accent: "lime" },
  { name: "Random Plan", description: "오늘 할 일을 무작위로 제안합니다.", accent: "peach" },
] as const;

/** Matches docs/references/projects/05-minihub.png. */
export default function MinihubCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="05 / THE LITTLE LAB"
            title="MiniHub."
            subtitle="Small ideas. Big curiosity."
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
            width={1241}
            height={668}
            className="mb-16 md:mb-20"
          />

          <ProjectSection eyebrow="The Little Idea" heading="An idea is worth making.">
            <p className="text-ink leading-relaxed max-w-prose">
              바이브 코딩을 경험해보고 싶어서 시작한 모음집입니다. 거창한 하나의 서비스보다, 작은 아이디어를
              바로 만들어보는 쪽을 택했습니다.
            </p>
          </ProjectSection>

          <ProjectSection eyebrow="The Collection" heading="A bunch of little things.">
            <ProjectGallery items={[...APPS]} />
          </ProjectSection>

          <ProjectSection eyebrow="Under the Hood" heading="Built to keep growing.">
            <p className="text-ink leading-relaxed max-w-prose mb-8">
              Next.js 위에 미니앱을 하나씩 등록해 공통 레이아웃을 공유하도록 구성해서, 새 아이디어가
              떠오르면 앱 하나를 더 추가하는 식으로 계속 늘려갈 수 있게 만들었습니다.
            </p>
            <ProjectDiagram accent={ACCENT} steps={["App Registry", "App A", "App B", "App C"]} />
          </ProjectSection>

          <ProjectTakeaway eyebrow="Experiment Notes" statement="Make. Break. Doodle." accent={ACCENT} />
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectNavigation nextLabel="AUTO FILL." nextHref="/projects/googleform-autofill" />
        <ProjectClosing />
      </div>
    </main>
  );
}
