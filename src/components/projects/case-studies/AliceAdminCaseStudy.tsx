import { Project } from "@/types/project";
import ProjectBackLink from "../ProjectBackLink";
import ProjectHeader from "../ProjectHeader";
import ProjectMetadata from "../ProjectMetadata";
import ProjectFigure from "../ProjectFigure";
import ProjectSection from "../ProjectSection";
import ProjectDiagram from "../ProjectDiagram";
import ProjectTakeaway from "../ProjectTakeaway";
import ProjectNavigation from "../ProjectNavigation";
import ProjectClosing from "../ProjectClosing";

const ACCENT = "lime";

/** Matches docs/references/projects/02-ar-navigation.png. */
export default function AliceAdminCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="02 / PROFESSIONAL PROJECT"
            title="AR Navigation Admin."
            subtitle="Making complex data manageable."
            intro={project.longDescription ?? project.description}
          />

          <ProjectMetadata
            items={[
              { label: "Role / Type", value: "Frontend / Professional" },
              { label: "Period", value: project.period },
              { label: "Stack", value: project.techStack.join(" · ") },
            ]}
          />

          <ProjectFigure
            accent={ACCENT}
            caption="Fig. 01"
            src={project.images?.[0]}
            alt={project.title}
            width={1672}
            height={941}
            className="mb-16 md:mb-20"
          />

          <ProjectSection eyebrow="The Challenge" heading="A better way to navigate.">
            <p className="text-ink leading-relaxed max-w-prose">
              자바 기반으로 만들어진 기존 어드민은 코드베이스가 복잡하고 생산성이 낮아, 텍스트와 테이블
              중심의 관리 화면으로는 지도 위의 AR 경로·POI 데이터를 다루기 어려웠습니다.
            </p>
          </ProjectSection>

          <ProjectSection eyebrow="The Rebuild" heading="Out with the old.">
            <p className="text-ink leading-relaxed max-w-prose mb-8">
              어드민 페이지 리뉴얼을 단독으로 맡아, React와 Recoil로 프론트엔드 구조를 처음부터 다시
              설계했습니다.
            </p>
            <ProjectDiagram accent={ACCENT} steps={["Legacy", "React"]} />
          </ProjectSection>

          <ProjectSection eyebrow="Key Features" heading="Connecting the dots.">
            <p className="text-ink leading-relaxed max-w-prose mb-8">
              Canvas API로 지도 위에 AR 경로와 POI를 시각화해 직관적인 관리 환경으로 바꾸고, 필터·정렬·
              검색 기능으로 대량 데이터도 빠르게 다룰 수 있도록 했습니다. 공통 UI 컴포넌트로 페이지 간
              일관성을 확보했습니다.
            </p>
            <ProjectDiagram
              accent={ACCENT}
              steps={["Map visualization", "POI & route management", "Data management"]}
            />
          </ProjectSection>

          <ProjectTakeaway eyebrow="A Little Takeaway" statement="Clarity is a feature." accent={ACCENT} />
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectNavigation nextLabel="Landing & Recruitment." nextHref="/projects/stockfolio" />
        <ProjectClosing />
      </div>
    </main>
  );
}
