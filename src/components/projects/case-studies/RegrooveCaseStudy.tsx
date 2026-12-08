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

const ACCENT = "lavender";

/** Matches docs/references/projects/04-regroove.png. */
export default function RegrooveCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="04 / THE LITTLE LAB"
            title="REGROOVE."
            subtitle="Finding a rhythm in job hunting."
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
            width={1536}
            height={1024}
            className="mb-16 md:mb-20"
          />

          <ProjectSection eyebrow="The Little Idea" heading="What if job hunting felt less chaotic?">
            <p className="text-ink leading-relaxed max-w-prose">
              여러 채용 사이트에 흩어진 공고를 한곳에 모아 칸반 보드로 추적할 수 있다면 어떨까 하는
              질문에서 시작했습니다. 다시 리듬을 탄다는 의미를 담아 REGROOVE라는 이름을 붙였습니다.
            </p>
          </ProjectSection>

          <ProjectSection eyebrow="Under the Hood" heading="One URL. A little magic.">
            <p className="text-ink leading-relaxed max-w-prose mb-8">
              공고 URL 하나만 붙여 넣으면 정보를 자동으로 추출하도록, Cheerio로 페이지를 파싱해 구조화된
              데이터부터 순서대로 시도하고 실패하면 다음 방법으로 넘어가는 폴백 체인을 구성했습니다.
            </p>
            <ProjectDiagram
              accent={ACCENT}
              steps={["URL", "JSON-LD", "Open Graph", "LLM", "Manual input"]}
            />
          </ProjectSection>

          <ProjectSection eyebrow="The Interaction" heading="Making it feel instant.">
            <p className="text-ink leading-relaxed max-w-prose">
              Supabase로 데이터베이스와 인증·권한 관리를 구축하고, Tailwind CSS와 shadcn/ui로 디자인
              시스템을 구성해 카드를 드래그해 상태를 옮기는 칸반 보드 조작이 가볍게 느껴지도록 했습니다.
            </p>
          </ProjectSection>

          <ProjectTakeaway
            eyebrow="Experiment Notes"
            statement="AI is a tool, not the whole answer."
            accent="butter"
            description="Claude AI와 함께 콘텐츠 작성과 코드 리뷰를 진행했지만, 폴백 체인을 설계하고 다듬는 건 결국 직접 판단해야 하는 부분이었습니다."
          />
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectNavigation nextLabel="MiniHub." nextHref="/projects/minihub" />
        <ProjectClosing />
      </div>
    </main>
  );
}
